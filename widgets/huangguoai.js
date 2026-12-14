var WidgetMetadata = {
  id: "chai.huangguoai",
  title: "黄果短剧",
  version: "1.3.0",
  requiredVersion: "0.0.6",
  description: "黄果短剧（huangguoai.com）AI短剧、漫剧、榜单、专题、热门题材、搜索与播放；支持 huangguo88.pages.dev 自动抓线、HTTP 解密代理与内置 AES 解密。",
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
      name: "coverMode",
      title: "封面处理方式",
      type: "enumeration",
      value: "url",
      description: "默认直返原图（极速）；若自建了解密代理可选 HTTP 代理模式正常显示封面；如果客户端支持 data:image Base64 也可切到内置 AES 解密。",
      enumOptions: [
        { title: "默认直返原图网址（极速）", value: "url" },
        { title: "HTTP 解密代理（填下方代理前缀）", value: "proxy" },
        { title: "内置 AES 解密转 Base64（备用）", value: "decrypt" }
      ]
    },
    {
      name: "coverProxyUrl",
      title: "封面解密代理前缀",
      type: "input",
      description: "仅「HTTP 解密代理」模式生效，支持前缀拼接或 {url} 占位符（例：https://your-worker.workers.dev/?url=）。",
      placeholders: [{ title: "https://your-worker.workers.dev/?url=", value: "" }],
      belongTo: { paramName: "coverMode", value: ["proxy"] }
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
var COVER_AES_KEY = "f5d965df75336270";
var COVER_AES_IV = "97b60394abc2fbe1";
var IMAGE_HOST_HINT = /\.(hfdqcn\.cn|eisees\.com|aluxvl\.cn)$/i;
var B64_CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
var B64_LOOKUP = new Int16Array(128).fill(-1);
for (let i = 0; i < B64_CHARS.length; i++) B64_LOOKUP[B64_CHARS.charCodeAt(i)] = i;

var AES_SBOX = new Uint8Array([
  0x63,0x7c,0x77,0x7b,0xf2,0x6b,0x6f,0xc5,0x30,0x01,0x67,0x2b,0xfe,0xd7,0xab,0x76,
  0xca,0x82,0xc9,0x7d,0xfa,0x59,0x47,0xf0,0xad,0xd4,0xa2,0xaf,0x9c,0xa4,0x72,0xc0,
  0xb7,0xfd,0x93,0x26,0x36,0x3f,0xf7,0xcc,0x34,0xa5,0xe5,0xf1,0x71,0xd8,0x31,0x15,
  0x04,0xc7,0x23,0xc3,0x18,0x96,0x05,0x9a,0x07,0x12,0x80,0xe2,0xeb,0x27,0xb2,0x75,
  0x09,0x83,0x2c,0x1a,0x1b,0x6e,0x5a,0xa0,0x52,0x3b,0xd6,0xb3,0x29,0xe3,0x2f,0x84,
  0x53,0xd1,0x00,0xed,0x20,0xfc,0xb1,0x5b,0x6a,0xcb,0xbe,0x39,0x4a,0x4c,0x58,0xcf,
  0xd0,0xef,0xaa,0xfb,0x43,0x4d,0x33,0x85,0x45,0xf9,0x02,0x7f,0x50,0x3c,0x9f,0xa8,
  0x51,0xa3,0x40,0x8f,0x92,0x9d,0x38,0xf5,0xbc,0xb6,0xda,0x21,0x10,0xff,0xf3,0xd2,
  0xcd,0x0c,0x13,0xec,0x5f,0x97,0x44,0x17,0xc4,0xa7,0x7e,0x3d,0x64,0x5d,0x19,0x73,
  0x60,0x81,0x4f,0xdc,0x22,0x2a,0x90,0x88,0x46,0xee,0xb8,0x14,0xde,0x5e,0x0b,0xdb,
  0xe0,0x32,0x3a,0x0a,0x49,0x06,0x24,0x5c,0xc2,0xd3,0xac,0x62,0x91,0x95,0xe4,0x79,
  0xe7,0xc8,0x37,0x6d,0x8d,0xd5,0x4e,0xa9,0x6c,0x56,0xf4,0xea,0x65,0x7a,0xae,0x08,
  0xba,0x78,0x25,0x2e,0x1c,0xa6,0xb4,0xc6,0xe8,0xdd,0x74,0x1f,0x4b,0xbd,0x8b,0x8a,
  0x70,0x3e,0xb5,0x66,0x48,0x03,0xf6,0x0e,0x61,0x35,0x57,0xb9,0x86,0xc1,0x1d,0x9e,
  0xe1,0xf8,0x98,0x11,0x69,0xd9,0x8e,0x94,0x9b,0x1e,0x87,0xe9,0xce,0x55,0x28,0xdf,
  0x8c,0xa1,0x89,0x0d,0xbf,0xe6,0x42,0x68,0x41,0x99,0x2d,0x0f,0xb0,0x54,0xbb,0x16
]);
var AES_INV_SBOX = new Uint8Array(256);
for (let i = 0; i < 256; i++) AES_INV_SBOX[AES_SBOX[i]] = i;

var AES_MUL9 = new Uint8Array(256);
var AES_MUL11 = new Uint8Array(256);
var AES_MUL13 = new Uint8Array(256);
var AES_MUL14 = new Uint8Array(256);
function gfMul(a, b) {
  let p = 0;
  for (let i = 0; i < 8; i++) {
    if (b & 1) p ^= a;
    const hi = a & 0x80;
    a = (a << 1) & 0xff;
    if (hi) a ^= 0x1b;
    b >>= 1;
  }
  return p;
}
for (let i = 0; i < 256; i++) {
  AES_MUL9[i] = gfMul(i, 9);
  AES_MUL11[i] = gfMul(i, 11);
  AES_MUL13[i] = gfMul(i, 13);
  AES_MUL14[i] = gfMul(i, 14);
}
var COVER_ROUND_KEYS = expandAesKey(COVER_AES_KEY);

function expandAesKey(keyStr) {
  const w = new Uint8Array(176);
  for (let i = 0; i < 16; i++) w[i] = keyStr.charCodeAt(i);
  const rcon = [0, 1, 2, 4, 8, 16, 32, 64, 128, 27, 54];
  for (let i = 4; i < 44; i++) {
    let t0 = w[(i - 1) * 4];
    let t1 = w[(i - 1) * 4 + 1];
    let t2 = w[(i - 1) * 4 + 2];
    let t3 = w[(i - 1) * 4 + 3];
    if (i % 4 === 0) {
      const tmp = AES_SBOX[t1];
      t1 = AES_SBOX[t2];
      t2 = AES_SBOX[t3];
      t3 = AES_SBOX[t0];
      t0 = tmp ^ rcon[i >> 2];
    }
    w[i * 4] = w[(i - 4) * 4] ^ t0;
    w[i * 4 + 1] = w[(i - 4) * 4 + 1] ^ t1;
    w[i * 4 + 2] = w[(i - 4) * 4 + 2] ^ t2;
    w[i * 4 + 3] = w[(i - 4) * 4 + 3] ^ t3;
  }
  return w;
}

function decryptAesCbcNoPad(cipher, rk, ivStr) {
  const len = cipher.length;
  const fullBlocks = len & ~15;
  const out = new Uint8Array(len);
  let prev0 = ivStr.charCodeAt(0), prev1 = ivStr.charCodeAt(1), prev2 = ivStr.charCodeAt(2), prev3 = ivStr.charCodeAt(3);
  let prev4 = ivStr.charCodeAt(4), prev5 = ivStr.charCodeAt(5), prev6 = ivStr.charCodeAt(6), prev7 = ivStr.charCodeAt(7);
  let prev8 = ivStr.charCodeAt(8), prev9 = ivStr.charCodeAt(9), prev10 = ivStr.charCodeAt(10), prev11 = ivStr.charCodeAt(11);
  let prev12 = ivStr.charCodeAt(12), prev13 = ivStr.charCodeAt(13), prev14 = ivStr.charCodeAt(14), prev15 = ivStr.charCodeAt(15);

  for (let off = 0; off < fullBlocks; off += 16) {
    const c0 = cipher[off], c1 = cipher[off + 1], c2 = cipher[off + 2], c3 = cipher[off + 3];
    const c4 = cipher[off + 4], c5 = cipher[off + 5], c6 = cipher[off + 6], c7 = cipher[off + 7];
    const c8 = cipher[off + 8], c9 = cipher[off + 9], c10 = cipher[off + 10], c11 = cipher[off + 11];
    const c12 = cipher[off + 12], c13 = cipher[off + 13], c14 = cipher[off + 14], c15 = cipher[off + 15];

    let s0 = c0 ^ rk[160], s1 = c1 ^ rk[161], s2 = c2 ^ rk[162], s3 = c3 ^ rk[163];
    let s4 = c4 ^ rk[164], s5 = c5 ^ rk[165], s6 = c6 ^ rk[166], s7 = c7 ^ rk[167];
    let s8 = c8 ^ rk[168], s9 = c9 ^ rk[169], s10 = c10 ^ rk[170], s11 = c11 ^ rk[171];
    let s12 = c12 ^ rk[172], s13 = c13 ^ rk[173], s14 = c14 ^ rk[174], s15 = c15 ^ rk[175];

    for (let r = 9; r >= 1; r--) {
      const k = r * 16;
      const t0 = AES_INV_SBOX[s0] ^ rk[k], t1 = AES_INV_SBOX[s13] ^ rk[k + 1], t2 = AES_INV_SBOX[s10] ^ rk[k + 2], t3 = AES_INV_SBOX[s7] ^ rk[k + 3];
      const t4 = AES_INV_SBOX[s4] ^ rk[k + 4], t5 = AES_INV_SBOX[s1] ^ rk[k + 5], t6 = AES_INV_SBOX[s14] ^ rk[k + 6], t7 = AES_INV_SBOX[s11] ^ rk[k + 7];
      const t8 = AES_INV_SBOX[s8] ^ rk[k + 8], t9 = AES_INV_SBOX[s5] ^ rk[k + 9], t10 = AES_INV_SBOX[s2] ^ rk[k + 10], t11 = AES_INV_SBOX[s15] ^ rk[k + 11];
      const t12 = AES_INV_SBOX[s12] ^ rk[k + 12], t13 = AES_INV_SBOX[s9] ^ rk[k + 13], t14 = AES_INV_SBOX[s6] ^ rk[k + 14], t15 = AES_INV_SBOX[s3] ^ rk[k + 15];

      s0 = AES_MUL14[t0] ^ AES_MUL11[t1] ^ AES_MUL13[t2] ^ AES_MUL9[t3];
      s1 = AES_MUL9[t0] ^ AES_MUL14[t1] ^ AES_MUL11[t2] ^ AES_MUL13[t3];
      s2 = AES_MUL13[t0] ^ AES_MUL9[t1] ^ AES_MUL14[t2] ^ AES_MUL11[t3];
      s3 = AES_MUL11[t0] ^ AES_MUL13[t1] ^ AES_MUL9[t2] ^ AES_MUL14[t3];

      s4 = AES_MUL14[t4] ^ AES_MUL11[t5] ^ AES_MUL13[t6] ^ AES_MUL9[t7];
      s5 = AES_MUL9[t4] ^ AES_MUL14[t5] ^ AES_MUL11[t6] ^ AES_MUL13[t7];
      s6 = AES_MUL13[t4] ^ AES_MUL9[t5] ^ AES_MUL14[t6] ^ AES_MUL11[t7];
      s7 = AES_MUL11[t4] ^ AES_MUL13[t5] ^ AES_MUL9[t6] ^ AES_MUL14[t7];

      s8 = AES_MUL14[t8] ^ AES_MUL11[t9] ^ AES_MUL13[t10] ^ AES_MUL9[t11];
      s9 = AES_MUL9[t8] ^ AES_MUL14[t9] ^ AES_MUL11[t10] ^ AES_MUL13[t11];
      s10 = AES_MUL13[t8] ^ AES_MUL9[t9] ^ AES_MUL14[t10] ^ AES_MUL11[t11];
      s11 = AES_MUL11[t8] ^ AES_MUL13[t9] ^ AES_MUL9[t10] ^ AES_MUL14[t11];

      s12 = AES_MUL14[t12] ^ AES_MUL11[t13] ^ AES_MUL13[t14] ^ AES_MUL9[t15];
      s13 = AES_MUL9[t12] ^ AES_MUL14[t13] ^ AES_MUL11[t14] ^ AES_MUL13[t15];
      s14 = AES_MUL13[t12] ^ AES_MUL9[t13] ^ AES_MUL14[t14] ^ AES_MUL11[t15];
      s15 = AES_MUL11[t12] ^ AES_MUL13[t13] ^ AES_MUL9[t14] ^ AES_MUL14[t15];
    }

    out[off] = AES_INV_SBOX[s0] ^ rk[0] ^ prev0;
    out[off + 1] = AES_INV_SBOX[s13] ^ rk[1] ^ prev1;
    out[off + 2] = AES_INV_SBOX[s10] ^ rk[2] ^ prev2;
    out[off + 3] = AES_INV_SBOX[s7] ^ rk[3] ^ prev3;
    out[off + 4] = AES_INV_SBOX[s4] ^ rk[4] ^ prev4;
    out[off + 5] = AES_INV_SBOX[s1] ^ rk[5] ^ prev5;
    out[off + 6] = AES_INV_SBOX[s14] ^ rk[6] ^ prev6;
    out[off + 7] = AES_INV_SBOX[s11] ^ rk[7] ^ prev7;
    out[off + 8] = AES_INV_SBOX[s8] ^ rk[8] ^ prev8;
    out[off + 9] = AES_INV_SBOX[s5] ^ rk[9] ^ prev9;
    out[off + 10] = AES_INV_SBOX[s2] ^ rk[10] ^ prev10;
    out[off + 11] = AES_INV_SBOX[s15] ^ rk[11] ^ prev11;
    out[off + 12] = AES_INV_SBOX[s12] ^ rk[12] ^ prev12;
    out[off + 13] = AES_INV_SBOX[s9] ^ rk[13] ^ prev13;
    out[off + 14] = AES_INV_SBOX[s6] ^ rk[14] ^ prev14;
    out[off + 15] = AES_INV_SBOX[s3] ^ rk[15] ^ prev15;

    prev0 = c0; prev1 = c1; prev2 = c2; prev3 = c3;
    prev4 = c4; prev5 = c5; prev6 = c6; prev7 = c7;
    prev8 = c8; prev9 = c9; prev10 = c10; prev11 = c11;
    prev12 = c12; prev13 = c13; prev14 = c14; prev15 = c15;
  }
  for (let i = fullBlocks; i < len; i++) out[i] = cipher[i];
  return out;
}

function base64ToBytes(b64) {
  const clean = String(b64 || "").replace(/[\r\n\s]/g, "");
  if (!clean) return new Uint8Array(0);
  let pad = 0;
  if (clean.endsWith("==")) pad = 2;
  else if (clean.endsWith("=")) pad = 1;
  const outLen = Math.max(0, ((clean.length * 3) >> 2) - pad);
  const out = new Uint8Array(outLen);
  let o = 0;
  for (let i = 0; i < clean.length; i += 4) {
    const a = B64_LOOKUP[clean.charCodeAt(i) & 127];
    const b = B64_LOOKUP[clean.charCodeAt(i + 1) & 127];
    const c = clean.charCodeAt(i + 2) === 61 ? 0 : B64_LOOKUP[clean.charCodeAt(i + 2) & 127];
    const d = clean.charCodeAt(i + 3) === 61 ? 0 : B64_LOOKUP[clean.charCodeAt(i + 3) & 127];
    if (a < 0 || b < 0 || c < 0 || d < 0) break;
    const triple = (a << 18) | (b << 12) | (c << 6) | d;
    if (o < outLen) out[o++] = (triple >> 16) & 0xff;
    if (o < outLen) out[o++] = (triple >> 8) & 0xff;
    if (o < outLen) out[o++] = triple & 0xff;
  }
  return out;
}

function bytesToBase64(bytes) {
  const len = bytes.length;
  const chunks = [];
  for (let i = 0; i < len; i += 3) {
    const b0 = bytes[i];
    const has1 = i + 1 < len;
    const has2 = i + 2 < len;
    const b1 = has1 ? bytes[i + 1] : 0;
    const b2 = has2 ? bytes[i + 2] : 0;
    const n = (b0 << 16) | (b1 << 8) | b2;
    chunks.push(
      B64_CHARS[(n >> 18) & 63] +
      B64_CHARS[(n >> 12) & 63] +
      (has1 ? B64_CHARS[(n >> 6) & 63] : "=") +
      (has2 ? B64_CHARS[n & 63] : "=")
    );
  }
  return chunks.join("");
}

function detectImageMime(bytes, fallbackUrl) {
  if (bytes.length >= 3 && bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff) return "image/jpeg";
  if (bytes.length >= 4 && bytes[0] === 0x89 && bytes[1] === 0x50 && bytes[2] === 0x4e && bytes[3] === 0x47) return "image/png";
  if (bytes.length >= 12 && bytes[0] === 0x52 && bytes[1] === 0x49 && bytes[2] === 0x46 && bytes[3] === 0x46 &&
      bytes[8] === 0x57 && bytes[9] === 0x45 && bytes[10] === 0x42 && bytes[11] === 0x50) return "image/webp";
  if (bytes.length >= 3 && bytes[0] === 0x47 && bytes[1] === 0x49 && bytes[2] === 0x46) return "image/gif";
  const path = String(fallbackUrl || "").split("?")[0].toLowerCase();
  if (path.endsWith(".png")) return "image/png";
  if (path.endsWith(".webp")) return "image/webp";
  return "";
}

function hostOf(url) {
  const m = /^https?:\/\/([^/:]+)/i.exec(String(url || ""));
  return m ? m[1] : "";
}

function effectiveCoverConfig(params) {
  let mode = String(params && params.coverMode ? params.coverMode : "").trim();
  let proxy = String(params && params.coverProxyUrl ? params.coverProxyUrl : "").trim();
  if (!mode) {
    try {
      const saved = Widget.storage.get("huangguoai:cover_cfg");
      if (saved && typeof saved === "object") {
        mode = String(saved.coverMode || "url");
        if (!proxy && saved.coverProxyUrl) proxy = String(saved.coverProxyUrl);
      }
    } catch (e) { /* 忽略 */ }
  } else {
    try {
      Widget.storage.set("huangguoai:cover_cfg", { coverMode: mode, coverProxyUrl: proxy });
    } catch (e) { /* 忽略 */ }
  }
  return { coverMode: mode || "url", coverProxyUrl: proxy };
}

function applyCoverProxy(url, proxyTpl) {
  const tpl = String(proxyTpl || "").trim();
  if (!tpl) return url;
  if (tpl.indexOf("{url}") >= 0) return tpl.split("{url}").join(encodeURIComponent(url));
  return tpl + encodeURIComponent(url);
}

async function resolveCoverUrl(rawUrl, base, params) {
  const url = normalizeCoverUrl(rawUrl, base);
  if (!url) return "";
  const cfg = effectiveCoverConfig(params);
  if (cfg.coverMode === "proxy") return applyCoverProxy(url, cfg.coverProxyUrl);
  if (cfg.coverMode !== "decrypt" || !IMAGE_HOST_HINT.test(hostOf(url))) return url;
  try {
    const res = await Widget.http.request({
      url: url,
      method: "GET",
      timeout: 6,
      decodable: false,
      base64Data: true,
      headers: {
        "Referer": base + "/",
        "User-Agent": "Mozilla/5.0 (compatible; RexHuangGuo/1.0)"
      }
    });
    const rawB64 = typeof res?.data === "string" ? res.data : "";
    if (!rawB64) return url;
    const cipher = base64ToBytes(rawB64);
    if (!cipher.length) return url;
    const plainMime = detectImageMime(cipher, "");
    if (plainMime) return "data:" + plainMime + ";base64," + rawB64.replace(/[\r\n\s]/g, "");
    const plain = decryptAesCbcNoPad(cipher, COVER_ROUND_KEYS, COVER_AES_IV);
    const mime = detectImageMime(plain, url);
    if (!mime) return url;
    return "data:" + mime + ";base64," + bytesToBase64(plain);
  } catch (e) {
    return url;
  }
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

async function buildCards(items, base, params) {
  if (!Array.isArray(items) || !items.length) return [];
  const cfg = effectiveCoverConfig(params);
  if (cfg.coverMode === "decrypt") {
    const covers = await mapPool(items, 8, item => resolveCoverUrl(item.cover, base, params));
    return items.map((item, i) => toCard(item, base, covers[i]));
  }
  return items.map(item => {
    const url = normalizeCoverUrl(item.cover, base);
    const out = cfg.coverMode === "proxy" && url ? applyCoverProxy(url, cfg.coverProxyUrl) : url;
    return toCard(item, base, out);
  });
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

  const coverUrl = await resolveCoverUrl(detail.cover, base, {});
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
