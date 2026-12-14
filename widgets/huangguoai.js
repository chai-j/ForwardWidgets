var WidgetMetadata = {
  id: "chai.huangguoai",
  title: "黄果短剧",
  version: "1.2.0",
  requiredVersion: "0.0.6",
  description: "黄果短剧（huangguoai.com）AI短剧、漫剧、榜单、专题、热门题材、搜索与播放；支持从 huangguo88.pages.dev 自动抓线及自定义域名。",
  author: "chai-j",
  site: "https://huangguoai.com",
  detailCacheDuration: 300,
  globalParams: [
    {
      name: "baseUrl",
      title: "线路选择",
      type: "enumeration",
      value: "auto",
      description: "自动模式从 huangguo88.pages.dev 依次探测 CloudFront 高速线、永久主站及动态子域名，选用首个可用地址；填了自定义线路则优先走自定义。",
      enumOptions: [
        { title: "🔄 自动从发布页获取（默认）", value: "auto" },
        { title: "高速线路 1（d2f1636icqru0f.cloudfront.net）", value: "https://d2f1636icqru0f.cloudfront.net" },
        { title: "高速线路 2（d2prlw64zv3q3a.cloudfront.net）", value: "https://d2prlw64zv3q3a.cloudfront.net" },
        { title: "海外主站（huangguoai.com）", value: "https://huangguoai.com" }
      ]
    },
    {
      name: "customBaseUrl",
      title: "自定义线路地址",
      type: "input",
      description: "可选，填写后优先级高于上方线路选择（例：https://thu.yvpasnlo.cc）。",
      placeholders: [{ title: "留空则按上方选择；例：https://huangguoai.com", value: "" }]
    },
    {
      name: "coverProxyUrl",
      title: "封面解密代理（可选）",
      type: "input",
      description: "黄果图床原生为 AES 加密二进制流，Rex 仅支持标准 HTTP(S) 图片。留空则快速直返原地址（客户端无法显示加密封面）；若自建了 HTTP 解密代理可填前缀（如 https://your-worker.workers.dev/?url=）。",
      placeholders: [{ title: "留空跳过代理；例：https://your-worker.workers.dev/?url=", value: "" }]
    }
  ],
  modules: [
    {
      id: "discover",
      title: "短剧浏览",
      subtitle: "支持 AI 短剧、漫剧、长视频与热门/最新排序切换",
      functionName: "loadDiscover",
      cacheDuration: 120,
      params: [
        {
          name: "category",
          title: "分类",
          type: "enumeration",
          value: "",
          enumOptions: [
            { title: "🔥 全部综合", value: "" },
            { title: "🎬 AI 短剧", value: "ai-duanju" },
            { title: "🎨 漫剧", value: "ai-manju" },
            { title: "🎞️ 长视频", value: "long" }
          ]
        },
        {
          name: "sort_by",
          title: "排序",
          type: "enumeration",
          value: "popular",
          enumOptions: [
            { title: "🔥 当前最热", value: "popular" },
            { title: "🆕 最近更新", value: "new" },
            { title: "👀 正在播放", value: "watchings" },
            { title: "💎 小蓝原创", value: "xiaolan" }
          ]
        },
        { name: "page", title: "页码", type: "page" }
      ]
    },
    {
      id: "ranks",
      title: "排行榜",
      subtitle: "热门榜、潜力榜与推荐榜（Top 20）",
      functionName: "loadRanks",
      cacheDuration: 300,
      params: [
        {
          name: "rankType",
          title: "榜单",
          type: "enumeration",
          value: "hot",
          enumOptions: [
            { title: "🔥 热门榜", value: "hot" },
            { title: "🚀 潜力榜", value: "potential" },
            { title: "⭐ 推荐榜", value: "recommend" }
          ]
        },
        { name: "page", title: "页码", type: "page" }
      ]
    },
    {
      id: "topics",
      title: "专题专辑",
      subtitle: "官方策划高分原创与题材合集",
      functionName: "loadTopic",
      cacheDuration: 300,
      params: [
        {
          name: "slug",
          title: "专题",
          type: "enumeration",
          value: "huangguoduanjuyuanchuang",
          enumOptions: [
            { title: "🔥 黄果短剧原创爆款", value: "huangguoduanjuyuanchuang" },
            { title: "⭐ 精品高分 AI 短剧", value: "hot-aiduanju" },
            { title: "🏠 家庭伦理 AI 短剧", value: "luanlun-aiduanju" },
            { title: "👻 灵异诡事 AI 短剧", value: "paranormal-aiduanju" },
            { title: "👑 异界后宫 AI 短剧", value: "yijie-hougong" },
            { title: "🏫 校园青春 AI 短剧", value: "xiaoyuan-qingcun" },
            { title: "🌋 末世重生 AI 短剧", value: "aimori-chongsheng" },
            { title: "🌸 百合女同 AI 短剧", value: "baihe-nvtong" },
            { title: "🌾 田园乡村 AI 短剧", value: "xiangcun-aichengren" }
          ]
        },
        { name: "page", title: "页码", type: "page" }
      ]
    },
    {
      id: "tags",
      title: "热门题材",
      subtitle: "按官方热门剧情与设定标签筛选",
      functionName: "loadTag",
      cacheDuration: 180,
      params: [
        {
          name: "tag",
          title: "题材标签",
          type: "enumeration",
          value: "母子",
          enumOptions: [
            { title: "母子", value: "母子" },
            { title: "男同", value: "男同" },
            { title: "乱伦", value: "乱伦" },
            { title: "乡村", value: "乡村" },
            { title: "萝莉", value: "萝莉" },
            { title: "绿帽", value: "绿帽" },
            { title: "荒岛", value: "荒岛" },
            { title: "系统", value: "系统" },
            { title: "巨乳", value: "巨乳" },
            { title: "ntr", value: "ntr" },
            { title: "sm", value: "sm" },
            { title: "熟女", value: "熟女" },
            { title: "性转", value: "性转" },
            { title: "重生", value: "重生" },
            { title: "同学", value: "同学" },
            { title: "校园", value: "校园" },
            { title: "宿舍", value: "宿舍" },
            { title: "人妻", value: "人妻" },
            { title: "换妻", value: "换妻" },
            { title: "末日", value: "末日" },
            { title: "女同", value: "女同" },
            { title: "都市", value: "都市" },
            { title: "网红", value: "网红" },
            { title: "游戏", value: "游戏" },
            { title: "后宫", value: "后宫" },
            { title: "古风", value: "古风" },
            { title: "穿越", value: "穿越" },
            { title: "父女", value: "父女" },
            { title: "黑丝", value: "黑丝" },
            { title: "职场", value: "职场" },
            { title: "奇幻", value: "奇幻" },
            { title: "逆袭", value: "逆袭" }
          ]
        },
        { name: "page", title: "页码", type: "page" }
      ]
    }
  ],
  search: {
    id: "search",
    title: "搜索",
    functionName: "search",
    cacheDuration: 120,
    params: [
      {
        name: "keyword",
        title: "关键词",
        type: "input",
        placeholders: [{ title: "输入剧名或题材关键词", value: "" }]
      },
      { name: "page", title: "页码", type: "page" }
    ]
  }
};

var DEFAULT_BASE_URL = "https://huangguoai.com";
var PUBLISH_PAGE_URL = "https://huangguo88.pages.dev";
var BASE_CACHE_MS = 30 * 60 * 1000;
var FALLBACK_ORIGINS = [
  "https://d2f1636icqru0f.cloudfront.net",
  "https://d2prlw64zv3q3a.cloudfront.net",
  "https://huangguoai.com"
];

function effectiveCoverProxy(params) {
  let proxy = params && params.coverProxyUrl != null ? String(params.coverProxyUrl).trim() : null;
  if (proxy === null) {
    try {
      const saved = Widget.storage.get("huangguoai:cover_proxy");
      if (typeof saved === "string") proxy = saved;
    } catch (e) { /* 忽略 */ }
  } else {
    try {
      Widget.storage.set("huangguoai:cover_proxy", proxy);
    } catch (e) { /* 忽略 */ }
  }
  return proxy || "";
}

function applyCoverProxy(url, proxyTpl) {
  const tpl = String(proxyTpl || "").trim();
  if (!tpl) return url;
  if (tpl.indexOf("{url}") >= 0) return tpl.split("{url}").join(encodeURIComponent(url));
  return tpl + encodeURIComponent(url);
}

function resolveCoverUrl(rawUrl, base, params) {
  const url = normalizeCoverUrl(rawUrl, base);
  if (!url) return "";
  const proxy = effectiveCoverProxy(params);
  return proxy ? applyCoverProxy(url, proxy) : url;
}

function normalizeCoverUrl(value, base) {
  const raw = String(value || "").trim();
  if (!raw) return "";
  if (raw.indexOf("//") === 0) return "https:" + raw;
  if (/^https?:\/\//i.test(raw)) return raw;
  if (raw.indexOf("/") === 0) return base + raw;
  return raw;
}

function normalizeOrigin(raw) {
  let s = String(raw || "").trim();
  if (!s) return "";
  if (!/^https?:\/\//i.test(s)) s = "https://" + s;
  const m = /^(https?:\/\/[^/?#\s]+)/i.exec(s);
  return m ? m[1].replace(/\/+$/, "") : "";
}

function parseQuotedStrings(block) {
  const out = [];
  const re = /['"]([^'"\r\n]+)['"]/g;
  let m;
  while ((m = re.exec(block)) !== null) {
    const val = String(m[1] || "").trim();
    if (val) out.push(val);
  }
  return out;
}

function extractCandidatesFromPublishJs(jsText) {
  const text = String(jsText || "");
  const arrayByName = name => {
    const m = new RegExp("var\\s+" + name + "\\s*=\\s*\\[([\\s\\S]*?)\\]", "m").exec(text);
    return m ? parseQuotedStrings(m[1]) : [];
  };
  const highSpeed = arrayByName("highSpeedUrls").map(normalizeOrigin).filter(Boolean);
  const forever = arrayByName("foreverUrls").map(normalizeOrigin).filter(Boolean);
  const subdomains = arrayByName("subdomains");
  const domains = arrayByName("urls").map(u => String(u || "").replace(/^https?:\/\//i, "").replace(/\/.*$/, "").trim()).filter(Boolean);
  const dynamic = [];
  if (subdomains.length && domains.length) {
    for (let i = 0; i < Math.min(subdomains.length, 4); i++) {
      for (let j = 0; j < domains.length; j++) {
        const sub = subdomains[(i + j) % subdomains.length].replace(/[^a-z0-9-]/gi, "");
        if (sub) dynamic.push(normalizeOrigin("https://" + sub + "." + domains[j]));
      }
    }
  }
  const combined = highSpeed.concat(forever, dynamic, FALLBACK_ORIGINS);
  const seen = {};
  return combined.filter(u => {
    if (!u || seen[u]) return false;
    seen[u] = true;
    return true;
  });
}

async function requestText(url, timeout) {
  const res = await Widget.http.request({
    url: url,
    method: "GET",
    timeout: timeout || 8,
    decodable: false,
    headers: { "User-Agent": "Mozilla/5.0 (compatible; RexHuangGuo/1.0)" }
  });
  return typeof res?.data === "string" ? res.data : String(res?.data || "");
}

async function fetchPublishCandidates(publishUrl) {
  const pubOrigin = normalizeOrigin(publishUrl) || PUBLISH_PAGE_URL;
  const html = await requestText(pubOrigin + "/", 8);
  const m = /<script[^>]+src=["']([^"']*publish\.js[^"']*)["']/i.exec(html);
  const scriptPath = m ? m[1] : "publish.js";
  const scriptUrl = /^https?:\/\//i.test(scriptPath)
    ? scriptPath
    : pubOrigin + (scriptPath.indexOf("/") === 0 ? "" : "/") + scriptPath;
  const jsText = await requestText(scriptUrl, 8);
  return extractCandidatesFromPublishJs(jsText);
}

async function probeOrigin(origin) {
  try {
    const data = await requestJson(origin + "/api/site/categories/video", { timeout: 6 });
    return Boolean(data && Array.isArray(data.items));
  } catch (e) {
    return false;
  }
}

async function resolveBaseUrl(params) {
  const custom = normalizeOrigin(params && params.customBaseUrl);
  if (custom) return custom;

  const explicit = String(params && params.baseUrl ? params.baseUrl : "auto").trim();
  if (explicit && explicit !== "auto") {
    return normalizeOrigin(explicit) || DEFAULT_BASE_URL;
  }

  const cacheKey = "huangguoai:auto_base:" + PUBLISH_PAGE_URL;
  try {
    const hit = Widget.storage.get(cacheKey);
    if (hit && hit.savedAt && Date.now() - hit.savedAt < BASE_CACHE_MS && hit.origin) {
      return hit.origin;
    }
  } catch (e) { /* 忽略 */ }

  let candidates = FALLBACK_ORIGINS.slice();
  try {
    const fetched = await fetchPublishCandidates(PUBLISH_PAGE_URL);
    if (fetched.length) candidates = fetched;
  } catch (e) {
    console.log("发布页抓取失败，回退内置线路", e && e.message ? e.message : "");
  }

  for (let i = 0; i < candidates.length; i++) {
    const ok = await probeOrigin(candidates[i]);
    if (ok) {
      try { Widget.storage.set(cacheKey, { savedAt: Date.now(), origin: candidates[i] }); } catch (e) { /* 忽略 */ }
      return candidates[i];
    }
  }
  return DEFAULT_BASE_URL;
}

function pageNumber(value) {
  const n = Number(value);
  return Number.isFinite(n) && n >= 1 ? Math.floor(n) : 1;
}

async function requestJson(url, options) {
  options = options || {};
  let lastErr;
  for (let attempt = 0; attempt < 2; attempt++) {
    try {
      const res = await Widget.http.request({
        url: url,
        method: options.method || "GET",
        data: options.data,
        params: options.params,
        timeout: options.timeout || 12,
        headers: Object.assign({
          "User-Agent": "Mozilla/5.0 (compatible; RexHuangGuo/1.0)",
          "Accept": "application/json"
        }, options.headers || {})
      });
      let body = res ? res.data : null;
      if (typeof body === "string") body = JSON.parse(body);
      if (!body || typeof body !== "object") throw new Error("黄果短剧接口未返回有效 JSON");
      if (body.status === 0 && !Array.isArray(body.data)) {
        throw new Error(body.msg ? String(body.msg) : "请求参数无效或内容已下线");
      }
      return body.data;
    } catch (e) {
      lastErr = e;
      // Retry transient network drops once; do not retry explicit HTTP 4xx errors.
      if (attempt === 0 && !/HTTP 4\d\d/.test(String(e && e.message ? e.message : ""))) continue;
      throw e;
    }
  }
  throw lastErr;
}

function formatDuration(secValue) {
  const sec = Number(secValue);
  if (!Number.isFinite(sec) || sec <= 0) return "";
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return m + ":" + (s < 10 ? "0" + s : String(s));
}

function encodeLink(base, videoId) {
  return "huangguoai:" + base + ":" + String(videoId);
}

function decodeLink(link) {
  const raw = String(link || "").trim();
  const fullUrl = /^(https?:\/\/[^/]+)\/video\/(\d+)/i.exec(raw);
  if (fullUrl) return { base: fullUrl[1], id: fullUrl[2] };
  if (raw.indexOf("huangguoai:") === 0) {
    const rest = raw.slice(11);
    const lastColon = rest.lastIndexOf(":");
    if (lastColon > 0) {
      const base = rest.slice(0, lastColon);
      const id = rest.slice(lastColon + 1);
      if (/^\d+$/.test(id)) return { base: base || DEFAULT_BASE_URL, id: id };
    }
  }
  if (/^\d+$/.test(raw)) return { base: DEFAULT_BASE_URL, id: raw };
  throw new Error("无法识别的黄果短剧链接");
}

function toCard(raw, base, coverUrl) {
  const id = String(raw.id != null ? raw.id : raw.video_id);
  const epCount = Number(raw.episode_count || raw.total_episodes || 0);
  const subParts = [];
  if (raw.cate_name) subParts.push(String(raw.cate_name));
  if (epCount > 1) subParts.push("全" + epCount + "集");
  else if (epCount === 1) subParts.push("1集");
  if (raw.metric_label && raw.metric_value != null) subParts.push(String(raw.metric_label) + " " + String(raw.metric_value));
  else if (Array.isArray(raw.tags) && raw.tags.length) subParts.push(raw.tags.slice(0, 3).join(" / "));
  const dur = formatDuration(raw.duration);
  if (dur) subParts.push(dur);

  const card = {
    id: id,
    type: "url",
    title: String(raw.title || "未命名"),
    link: encodeLink(base, id)
  };
  if (subParts.length) card.subtitle = subParts.join(" · ");
  if (coverUrl) {
    card.posterPath = coverUrl;
    if (coverUrl.indexOf("data:") !== 0) card.coverUrl = coverUrl;
  }
  const desc = String(raw.description || "").trim();
  if (desc) card.description = desc.slice(0, 500);
  if (typeof raw.created_at === "string" && /^\d{4}-\d{2}-\d{2}/.test(raw.created_at)) {
    card.releaseDate = raw.created_at.slice(0, 10);
  }
  if (raw.score != null && Number.isFinite(Number(raw.score)) && Number(raw.score) > 0) {
    card.rating = String(raw.score);
  }
  if (Array.isArray(raw.tags) && raw.tags.length) {
    card.genreTitle = raw.tags.slice(0, 3).join(" / ");
  }
  card.mediaType = epCount > 1 ? "tv" : "movie";
  return card;
}

async function mapPool(items, limit, fn) {
  const out = new Array(items.length);
  let cursor = 0;
  async function worker() {
    for (;;) {
      const idx = cursor;
      cursor += 1;
      if (idx >= items.length) return;
      out[idx] = await fn(items[idx], idx);
    }
  }
  const workers = Math.max(1, Math.min(limit, items.length));
  const tasks = [];
  for (let i = 0; i < workers; i++) tasks.push(worker());
  await Promise.all(tasks);
  return out;
}

function buildCards(items, base, params) {
  if (!Array.isArray(items) || !items.length) return [];
  return items.map(item => toCard(item, base, resolveCoverUrl(item.cover, base, params)));
}

async function loadDiscover(params) {
  params = params || {};
  const base = await resolveBaseUrl(params);
  const page = pageNumber(params.page);
  const category = String(params.category || "").trim();
  const sortBy = String(params.sort_by || "popular").trim();
  let url;
  if (!category) {
    const route = ["popular", "new", "watchings", "xiaolan"].indexOf(sortBy) >= 0 ? sortBy : "popular";
    url = base + "/api/videos/sort/" + route + "?page=" + page;
  } else if (category === "long") {
    const sortArg = sortBy === "new" ? "new" : "hot";
    url = base + "/api/videos/long?page=" + page + "&sort=" + sortArg;
  } else {
    const sortArg = sortBy === "new" ? "new" : "hot";
    url = base + "/api/videos/category/" + encodeURIComponent(category) + "?page=" + page + "&sort=" + sortArg;
  }
  const data = await requestJson(url);
  return buildCards(data && data.items ? data.items : [], base, params);
}

async function loadRanks(params) {
  params = params || {};
  const page = pageNumber(params.page);
  if (page > 1) return [];
  const base = await resolveBaseUrl(params);
  const rankType = String(params.rankType || "hot").trim() || "hot";
  const data = await requestJson(base + "/api/ranks/" + encodeURIComponent(rankType));
  return buildCards(data && data.items ? data.items : [], base, params);
}

async function loadTopic(params) {
  params = params || {};
  const base = await resolveBaseUrl(params);
  const page = pageNumber(params.page);
  const slug = String(params.slug || "huangguoduanjuyuanchuang").trim();
  const data = await requestJson(base + "/api/topics/" + encodeURIComponent(slug) + "?page=" + page);
  const items = data && data.videos && Array.isArray(data.videos.items) ? data.videos.items : [];
  return buildCards(items, base, params);
}

async function loadTag(params) {
  params = params || {};
  const base = await resolveBaseUrl(params);
  const page = pageNumber(params.page);
  const tag = String(params.tag || "母子").trim();
  const data = await requestJson(base + "/api/videos/tag/" + encodeURIComponent(tag) + "?page=" + page);
  return buildCards(data && data.items ? data.items : [], base, params);
}

async function search(params) {
  params = params || {};
  const keyword = String(params.keyword || "").trim();
  if (!keyword) throw new Error("请输入搜索关键词");
  const base = await resolveBaseUrl(params);
  const page = pageNumber(params.page);
  const data = await requestJson(base + "/api/search?q=" + encodeURIComponent(keyword) + "&page=" + page);
  return buildCards(data && data.items ? data.items : [], base, params);
}

async function fetchPlaybackUrl(base, videoId, epNum) {
  const path = epNum != null
    ? "/api/videos/" + videoId + "/episodes/" + epNum + "/playback"
    : "/api/videos/" + videoId + "/playback";
  const data = await requestJson(base + path, {
    method: "POST",
    data: {},
    headers: {
      "Content-Type": "application/json",
      "Origin": base,
      "Referer": base + "/video/" + videoId + "/"
    }
  });
  const streams = data && data.streams ? data.streams : {};
  const cdn = data && data.cdn ? data.cdn : {};
  const url = String(streams.main || streams.hevc || streams.preview || "").trim();
  const headers = { "Referer": base + "/" };
  if (cdn.authKey && cdn.authValue) headers[String(cdn.authKey)] = String(cdn.authValue);
  return { url: url, headers: headers };
}

async function loadDetail(link) {
  const target = decodeLink(link);
  const base = target.base;
  const videoId = target.id;
  const detail = await requestJson(base + "/api/videos/" + videoId);
  if (!detail || !detail.id) throw new Error("没有找到这部短剧");

  const coverUrl = resolveCoverUrl(detail.cover, base, {});
  const rawEpisodes = Array.isArray(detail.episodes) && detail.episodes.length
    ? detail.episodes
    : [{ ep_num: 1, title: "第1集", duration: detail.duration }];

  let lastPlayErr = "";
  const playResults = await mapPool(rawEpisodes, 4, async function (ep) {
    const epNum = Number(ep.ep_num || 1);
    try {
      return await fetchPlaybackUrl(base, videoId, rawEpisodes.length > 1 ? epNum : null);
    } catch (e) {
      if (!lastPlayErr && e && e.message) lastPlayErr = e.message;
      return { url: "", headers: {} };
    }
  });

  const episodeItems = [];
  rawEpisodes.forEach((ep, idx) => {
    const pb = playResults[idx];
    if (!pb || !pb.url) return;
    const epNum = Number(ep.ep_num || (idx + 1));
    const epTitle = String(ep.title || ("第" + epNum + "集")).trim();
    const epObj = {
      id: videoId + ":" + epNum,
      type: "url",
      title: epTitle.length > 40 ? "第" + epNum + "集" : epTitle,
      episode: epNum,
      videoUrl: pb.url
    };
    if (pb.headers && Object.keys(pb.headers).length) epObj.customHeaders = pb.headers;
    const epDur = Number(ep.duration);
    if (Number.isFinite(epDur) && epDur > 0) epObj.duration = Math.floor(epDur);
    episodeItems.push(epObj);
  });

  if (!episodeItems.length) throw new Error(lastPlayErr || "暂无可播放的视频地址");

  const card = toCard(detail, base, coverUrl);
  card.episodeItems = episodeItems;
  if (episodeItems.length === 1) {
    card.videoUrl = episodeItems[0].videoUrl;
    if (episodeItems[0].customHeaders) card.customHeaders = episodeItems[0].customHeaders;
  }
  card.mediaType = episodeItems.length > 1 ? "tv" : "movie";
  if (Array.isArray(detail.tags) && detail.tags.length) {
    card.genreItems = detail.tags.map(t => ({ id: String(t), title: String(t) }));
  }
  if (detail.author && detail.author.name) {
    card.peoples = [{ id: String(detail.author.id || detail.author.name), title: String(detail.author.name), role: "作者" }];
  }
  return card;
}
