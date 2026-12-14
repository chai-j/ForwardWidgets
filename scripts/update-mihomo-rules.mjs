import fs from 'node:fs/promises';
import path from 'node:path';
import vm from 'node:vm';

const REPO_ROOT = path.resolve(new URL('..', import.meta.url).pathname);
const PUBLISH_URL = 'https://huangguo88.pages.dev';
const OUT_CLASSICAL = path.join(REPO_ROOT, 'rules', 'forward-direct.yaml');
const OUT_DOMAIN = path.join(REPO_ROOT, 'rules', 'forward-direct-domain.yaml');

const SHARED_SAAS_ROOTS = new Set([
  'cloudfront.net',
  'pages.dev',
  'workers.dev',
  'b-cdn.net',
  'github.com',
  'githubusercontent.com',
  'jsdelivr.net'
]);

const TWO_PART_TLDS = new Set([
  'com.cn', 'net.cn', 'org.cn', 'gov.cn', 'edu.cn',
  'co.uk', 'co.jp', 'com.tw', 'com.hk', 'com.au'
]);

const CHINA_CDN_CNAME_RE = /\.(bplslb\.com|eo\.dnse\d*\.com|cdnhwc[a-z0-9]*\.cn|cdnhwc\d+\.com|alicdn\.com|kunlun[a-z]*\.com|myqcloud\.com|dnspod\.net|wsdvs\.com|bdydns\.com|volccdn\.com|qiniudns\.com)$/i;

function ipToLong(ip) {
  const p = String(ip || '').split('.').map(Number);
  if (p.length !== 4 || p.some(n => !Number.isInteger(n) || n < 0 || n > 255)) return -1;
  return (((p[0] << 24) >>> 0) + (p[1] << 16) + (p[2] << 8) + p[3]) >>> 0;
}

function inCidr(ip, net, maskBits) {
  const val = ipToLong(ip);
  const base = ipToLong(net);
  if (val < 0 || base < 0) return false;
  const mask = maskBits === 0 ? 0 : (~0 << (32 - maskBits)) >>> 0;
  return (val & mask) === (base & mask);
}

// Known GFW DNS-poisoning decoy IP ranges (Meta/Twitter/Dropbox/etc.)
function isPoisonedIp(ip) {
  const decoys = [
    ['31.13.0.0', 16],
    ['69.63.176.0', 20],
    ['69.171.224.0', 19],
    ['157.240.0.0', 16],
    ['104.244.40.0', 21],
    ['199.16.156.0', 22],
    ['199.59.148.0', 22],
    ['199.96.56.0', 21],
    ['108.160.160.0', 20],
    ['162.125.0.0', 16],
    ['128.242.0.0', 16],
    ['192.133.77.0', 24],
    ['69.30.0.0', 16],
    ['65.49.0.0', 16],
    ['74.86.0.0', 16],
    ['78.16.0.0', 16],
    ['46.82.174.0', 24],
    ['59.24.3.0', 24],
    ['93.46.8.0', 24],
    ['203.98.7.0', 24],
    ['8.7.198.0', 24],
    ['37.61.54.0', 24],
    ['159.106.121.0', 24],
    ['243.185.187.0', 24]
  ];
  return decoys.some(([net, bits]) => inCidr(ip, net, bits));
}

function isCloudflareIp(ip) {
  return [
    ['104.16.0.0', 12],
    ['172.64.0.0', 13],
    ['162.158.0.0', 15],
    ['188.114.96.0', 20],
    ['190.93.240.0', 20],
    ['197.234.240.0', 22],
    ['198.41.128.0', 17],
    ['103.21.244.0', 22],
    ['103.22.200.0', 22],
    ['103.31.4.0', 22],
    ['108.162.192.0', 18],
    ['131.0.72.0', 22],
    ['141.101.64.0', 18],
    ['173.245.48.0', 20]
  ].some(([net, bits]) => inCidr(ip, net, bits));
}

function isCloudFrontIp(ip) {
  return [
    ['3.160.0.0', 12],
    ['3.172.0.0', 14],
    ['13.32.0.0', 15],
    ['13.35.0.0', 16],
    ['13.224.0.0', 14],
    ['13.249.0.0', 16],
    ['18.64.0.0', 14],
    ['18.154.0.0', 15],
    ['18.160.0.0', 12],
    ['52.84.0.0', 15],
    ['54.192.0.0', 16],
    ['99.84.0.0', 14],
    ['108.138.0.0', 15],
    ['108.156.0.0', 14],
    ['143.204.0.0', 16],
    ['205.251.192.0', 19]
  ].some(([net, bits]) => inCidr(ip, net, bits));
}

function slash16(ip) {
  const parts = String(ip || '').split('.');
  return parts.length === 4 ? `${parts[0]}.${parts[1]}` : '';
}

function slash8(ip) {
  const parts = String(ip || '').split('.');
  return parts.length === 4 ? parts[0] : '';
}

function hostFromUrl(raw) {
  try {
    return new URL(raw).hostname.toLowerCase();
  } catch {
    return '';
  }
}

function rootDomain(host) {
  const parts = String(host || '').toLowerCase().replace(/\.$/, '').split('.').filter(Boolean);
  if (parts.length <= 2) return parts.join('.');
  const tail2 = parts.slice(-2).join('.');
  if (TWO_PART_TLDS.has(tail2) && parts.length >= 3) return parts.slice(-3).join('.');
  return tail2;
}

async function fetchText(url, opts = {}) {
  const res = await fetch(url, {
    method: opts.method || 'GET',
    headers: { 'User-Agent': 'Mozilla/5.0 (compatible; MihomoRulesUpdater/1.0)', ...(opts.headers || {}) },
    body: opts.body,
    signal: AbortSignal.timeout(opts.timeoutMs || 10000)
  });
  if (!res.ok) throw new Error(`HTTP ${res.status} for ${url}`);
  return await res.text();
}

async function fetchJson(url, opts = {}) {
  const text = await fetchText(url, opts);
  return JSON.parse(text);
}

async function dohResolve(base, host) {
  try {
    const res = await fetchJson(`${base}?name=${encodeURIComponent(host)}&type=A`, {
      headers: { Accept: 'application/dns-json' },
      timeoutMs: 6000
    });
    const answers = Array.isArray(res?.Answer) ? res.Answer : [];
    return {
      ips: answers.filter(a => a.type === 1).map(a => String(a.data || '')),
      cnames: answers.filter(a => a.type === 5).map(a => String(a.data || '').replace(/\.$/, '').toLowerCase())
    };
  } catch {
    return { ips: [], cnames: [] };
  }
}

const dnsCache = new Map();
async function checkDualDns(host) {
  const key = String(host || '').toLowerCase();
  if (dnsCache.has(key)) return dnsCache.get(key);

  const [ali, cf] = await Promise.all([
    dohResolve('https://dns.alidns.com/resolve', key),
    dohResolve('https://cloudflare-dns.com/dns-query', key)
  ]);

  const hasPoisoned = ali.ips.some(isPoisonedIp);
  const isChinaCdn = ali.cnames.some(c => CHINA_CDN_CNAME_RE.test(c));
  const cloudflare = ali.ips.some(isCloudflareIp) || cf.ips.some(isCloudflareIp);
  const bothCf = ali.ips.some(isCloudFrontIp) && cf.ips.some(isCloudFrontIp);

  const cf16 = new Set(cf.ips.map(slash16));
  const cf8 = new Set(cf.ips.map(slash8));
  const shared16 = ali.ips.some(ip => cf16.has(slash16(ip)));
  const sharedAnycast = ali.cnames.length > 0 && cf.cnames.length > 0 && ali.cnames.some(c => cf.cnames.includes(c));
  const bothSameCdn = bothCf || (ali.ips.some(ip => cf8.has(slash8(ip))) && sharedAnycast);

  const clean = ali.ips.length > 0 && !hasPoisoned && (isChinaCdn || shared16 || bothSameCdn || cloudflare);
  const info = { ok: clean, poisoned: hasPoisoned, chinaCdn: isChinaCdn, cloudflare, aliIps: ali.ips, cfIps: cf.ips };
  dnsCache.set(key, info);
  return info;
}

async function mapPool(items, limit, fn) {
  const out = new Array(items.length);
  let cursor = 0;
  async function worker() {
    while (cursor < items.length) {
      const idx = cursor++;
      out[idx] = await fn(items[idx], idx);
    }
  }
  await Promise.all(Array.from({ length: Math.max(1, Math.min(limit, items.length)) }, worker));
  return out;
}

async function discoverHuangguo() {
  const origins = [];
  const candidateProbes = new Map(); // rootDomain -> sample host to probe
  candidateProbes.set('hfdqcn.cn', 'pic.hfdqcn.cn');
  candidateProbes.set('tjyyjk.cn', 'yd-lphu-hls.tjyyjk.cn');
  candidateProbes.set('gykun.com', 'nfoiufjahnchaf7ajfv.gykun.com');

  const exactHosts = new Set();

  // 1. Parse huangguo88.pages.dev/publish.js
  try {
    const html = await fetchText(PUBLISH_URL + '/');
    const m = /<script[^>]+src=["']([^"']*publish\.js[^"']*)["']/i.exec(html);
    const scriptUrl = new URL(m ? m[1] : 'publish.js', PUBLISH_URL + '/').href;
    const js = await fetchText(scriptUrl);

    const grabArr = name => {
      const am = new RegExp(`var\\s+${name}\\s*=\\s*\\[([\\s\\S]*?)\\]`, 'm').exec(js);
      if (!am) return [];
      return [...am[1].matchAll(/['"]([^'"\r\n]+)['"]/g)].map(x => x[1].trim()).filter(Boolean);
    };

    const highSpeed = grabArr('highSpeedUrls');
    const forever = grabArr('foreverUrls');
    const subs = grabArr('subdomains');
    const urls = grabArr('urls').map(u => u.replace(/^https?:\/\//i, '').replace(/\/.*$/, '').trim()).filter(Boolean);

    for (const u of [...highSpeed, ...forever]) {
      const h = hostFromUrl(u);
      if (h) origins.push('https://' + h);
    }
    for (let i = 0; i < Math.min(subs.length, 3); i++) {
      for (const u of urls) {
        const subHost = `${subs[i]}.${u}`;
        origins.push(`https://${subHost}`);
        if (!candidateProbes.has(rootDomain(u))) candidateProbes.set(rootDomain(u), subHost);
      }
    }
  } catch (e) {
    console.warn('publish.js fetch failed:', e.message);
  }

  for (const fallback of ['https://d2f1636icqru0f.cloudfront.net', 'https://d2prlw64zv3q3a.cloudfront.net', 'https://huangguoai.com']) {
    if (!origins.includes(fallback)) origins.push(fallback);
  }

  // 2. Find first live API origin (prioritizing highSpeed / non-404 origins)
  let activeOrigin = '';
  const liveOriginHosts = [];
  for (const orig of origins) {
    try {
      const cat = await fetchJson(orig + '/api/site/categories/video', { timeoutMs: 6000 });
      if (cat?.status === 1 && Array.isArray(cat?.data?.items)) {
        if (!activeOrigin) activeOrigin = orig;
        liveOriginHosts.push(hostFromUrl(orig));
      }
    } catch { /* skip broken/404 mirror like huangguoai.ai */ }
  }

  if (activeOrigin) {
    try {
      const cdnJs = await fetchText(activeOrigin + '/cdn-config.js', { timeoutMs: 6000 });
      for (const hm of cdnJs.matchAll(/https?:\/\/([a-z0-9.-]+)/gi)) {
        const h = hm[1].toLowerCase();
        const rd = rootDomain(h);
        if (rd && !SHARED_SAAS_ROOTS.has(rd) && rd !== 'huangguoai.com' && !candidateProbes.has(rd)) {
          candidateProbes.set(rd, h);
        }
      }
    } catch { /* optional */ }

    try {
      const list = await fetchJson(activeOrigin + '/api/videos/sort/popular?page=1', { timeoutMs: 8000 });
      const items = list?.data?.items || [];
      for (const it of items) {
        const ch = hostFromUrl(it.cover);
        if (ch && !SHARED_SAAS_ROOTS.has(rootDomain(ch))) candidateProbes.set(rootDomain(ch), ch);
      }
      for (const it of items.slice(0, 3)) {
        try {
          const pb = await fetchJson(`${activeOrigin}/api/videos/${it.id}/playback`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', Referer: `${activeOrigin}/video/${it.id}/` },
            body: '{}'
          });
          const streams = pb?.data?.streams || {};
          for (const su of [streams.main, streams.hevc].filter(Boolean)) {
            const sh = hostFromUrl(su);
            if (sh && !SHARED_SAAS_ROOTS.has(rootDomain(sh))) candidateProbes.set(rootDomain(sh), sh);
            try {
              const m3u8 = await fetchText(su, { headers: { Referer: activeOrigin + '/' }, timeoutMs: 6000 });
              for (const mm of m3u8.matchAll(/https?:\/\/([a-z0-9.-]+)/gi)) {
                const mh = mm[1].toLowerCase();
                const rd = rootDomain(mh);
                if (rd && !SHARED_SAAS_ROOTS.has(rd)) candidateProbes.set(rd, mh);
              }
            } catch { /* optional */ }
          }
        } catch { /* sample next */ }
      }
    } catch (e) {
      console.warn('huangguo sample failed:', e.message);
    }
  }

  // 3. Verify live origin hosts + discovered CDNs via dual DNS check
  for (const h of liveOriginHosts) {
    const dns = await checkDualDns(h);
    if (!dns.ok) continue;
    const rd = rootDomain(h);
    if (SHARED_SAAS_ROOTS.has(rd)) exactHosts.add(h);
    else candidateProbes.set(rd, h);
  }

  const verifiedSuffixes = [];
  for (const [rd, probeHost] of [...candidateProbes.entries()].sort((a, b) => a[0].localeCompare(b[0]))) {
    if (SHARED_SAAS_ROOTS.has(rd) || rd === 'huangguoai.com') continue;
    const dns = await checkDualDns(probeHost);
    if (dns.ok) verifiedSuffixes.push(rd);
  }

  return { suffixes: verifiedSuffixes, exacts: [...exactHosts].sort() };
}

function loadBuiltinSites(filePath) {
  return fs.readFile(filePath, 'utf8').then(code => {
    const ctx = {};
    vm.runInNewContext(code, ctx);
    return Object.values(ctx.BUILTIN_SITES || {});
  });
}

async function discoverTvboxGroup(sites) {
  const m3u8Hosts = new Set();
  const liveApiHosts = new Set();

  await mapPool(sites, 6, async site => {
    const sep = site.api.includes('?') ? '&' : '?';
    try {
      const data = await fetchJson(`${site.api}${sep}ac=detail&pg=1`, { timeoutMs: 8000 });
      const list = Array.isArray(data?.list) ? data.list : [];
      if (list.length) {
        const ah = hostFromUrl(site.api);
        if (ah) liveApiHosts.add(ah);
      }
      for (const vod of list.slice(0, 3)) {
        const m = /https?:\/\/([a-z0-9.-]+)\/[^\s#$]+\.m3u8/i.exec(String(vod.vod_play_url || ''));
        if (m) m3u8Hosts.add(m[1].toLowerCase());
      }
    } catch { /* skip slow/down site */ }
  });

  const cdnSuffixes = new Set();
  const cdnExacts = new Set();
  await mapPool([...m3u8Hosts], 8, async h => {
    const dns = await checkDualDns(h);
    if (!dns.ok) return;
    const rd = rootDomain(h);
    if (SHARED_SAAS_ROOTS.has(rd)) cdnExacts.add(h);
    else cdnSuffixes.add(rd);
  });

  const directApis = new Set();
  await mapPool([...liveApiHosts], 8, async h => {
    const dns = await checkDualDns(h);
    if (dns.ok && !dns.cloudflare) directApis.add(h);
  });

  return {
    cdnSuffixes: [...cdnSuffixes].sort(),
    cdnExacts: [...cdnExacts].sort(),
    directApis: [...directApis].sort()
  };
}

function buildRules({ huangguo, regular, nsfw }) {
  const now = new Date().toISOString().slice(0, 10);
  const classical = [
    `# Mihomo (Clash.Meta) 直连规则集 - ForwardWidgets 自动生成 (${now})`,
    '# 规则来源：每日自动爬取黄果短剧发布页 (huangguo88.pages.dev) 与 TVBox 采集站流媒体 CDN，',
    '# 经阿里 DoH + Cloudflare DoH 双端校验剔除 DNS 污染/失效域名，仅保留未污染高流量直连域名。',
    '',
    'payload:'
  ];
  const domainOnly = [
    `# Mihomo domain behavior 直连规则集 - ForwardWidgets 自动生成 (${now})`,
    'payload:'
  ];
  const seen = new Set();

  function addSection(title, { suffixes = [], exacts = [] }) {
    const added = [];
    for (const s of suffixes) {
      const rule = `DOMAIN-SUFFIX,${s}`;
      if (!seen.has(rule)) {
        seen.add(rule);
        added.push({ c: `  - ${rule}`, d: `  - '+.${s}'` });
      }
    }
    for (const e of exacts) {
      const rule = `DOMAIN,${e}`;
      if (!seen.has(rule) && !seen.has(`DOMAIN-SUFFIX,${rootDomain(e)}`)) {
        seen.add(rule);
        added.push({ c: `  - ${rule}`, d: `  - '${e}'` });
      }
    }
    if (added.length) {
      classical.push(`  # ${title}`);
      domainOnly.push(`  # ${title}`);
      for (const a of added) {
        classical.push(a.c);
        domainOnly.push(a.d);
      }
    }
  }

  addSection('1. 黄果短剧：图床 / 视频流 CDN 与未污染入口', huangguo);
  addSection('2. TVBox 常规影视站：未遭 DNS 污染的视频切片 CDN', { suffixes: regular.cdnSuffixes, exacts: regular.cdnExacts });
  addSection('3. TVBox 福利站：未遭 DNS 污染的视频切片 CDN', { suffixes: nsfw.cdnSuffixes, exacts: nsfw.cdnExacts });
  addSection('4. 非污染且非 Cloudflare 的直连采集站 API', { exacts: [...regular.directApis, ...nsfw.directApis].sort() });

  return {
    classicalYaml: classical.join('\n') + '\n',
    domainYaml: domainOnly.join('\n') + '\n',
    count: seen.size
  };
}

async function main() {
  const [huangguo, regSites, nsfwSites] = await Promise.all([
    discoverHuangguo(),
    loadBuiltinSites(path.join(REPO_ROOT, 'widgets', 'tvbox.js')),
    loadBuiltinSites(path.join(REPO_ROOT, 'widgets', 'tvbox-nsfw.js'))
  ]);

  const [regular, nsfw] = await Promise.all([
    discoverTvboxGroup(regSites),
    discoverTvboxGroup(nsfwSites)
  ]);

  if (!huangguo.suffixes.length && !regular.cdnSuffixes.length && !nsfw.cdnSuffixes.length) {
    throw new Error('Aborted: all upstream probes failed, keeping existing rules intact.');
  }

  const { classicalYaml, domainYaml, count } = buildRules({ huangguo, regular, nsfw });
  await fs.mkdir(path.dirname(OUT_CLASSICAL), { recursive: true });
  await fs.writeFile(OUT_CLASSICAL, classicalYaml, 'utf8');
  await fs.writeFile(OUT_DOMAIN, domainYaml, 'utf8');
  console.log(`Updated ${count} Mihomo direct rules -> ${OUT_CLASSICAL} & ${OUT_DOMAIN}`);
}

main().catch(err => {
  console.error(err);
  process.exit(1);
});
