const TENANT_ID = '309485';

export const FEATURE_MINI_APPS = {
  store: { appId: 'wx1df89e340decbc7a', path: `pages/home/index?tenantId=${TENANT_ID}` },
  invitation: { appId: 'wxcfa9a0762889c1fb', path: `pages/index/index?tenantId=${TENANT_ID}` },
  crm: { appId: 'wx69ea94f1b7b242c8', path: '' },
  ai: { appId: 'wx10300d0f6a63c28b', path: '' },
};

export const FEATURE_DETAILS = {
  onlineStore: {
    title: '线上门店',
    width: 1080,
    ctaType: 'miniapp',
    miniApp: 'store',
    cta: { left: 176.4, width: 419.4, bottom: 53.5, height: 85.4 },
    segments: [
      { height: 1800, url: 'https://cdn.xiaodingdang1.com/2026/12/08/8ceb2638999d42658ea0a5b9da25c19a.jpg' },
      { height: 1800, url: 'https://cdn.xiaodingdang1.com/2026/12/08/8a2ab4896a3b4823a45bf10f0d69d8fa.jpg' },
      { height: 357, url: 'https://cdn.xiaodingdang1.com/2026/12/08/88029cffb54f4c178b0548cf9cb95eb0.jpg' },
    ],
  },
  invitation: {
    title: '电子请帖',
    width: 1080,
    ctaType: 'miniapp',
    miniApp: 'invitation',
    cta: { left: 145.1, width: 419.4, bottom: 52.1, height: 85.4 },
    segments: [
      { height: 1800, url: 'https://cdn.xiaodingdang1.com/2026/12/08/d897522aa34d428d99587203f0fbfa6f.jpg' },
      { height: 1800, url: 'https://cdn.xiaodingdang1.com/2026/12/08/c526e0466be147dcb1e7d49351c57341.jpg' },
      { height: 1800, url: 'https://cdn.xiaodingdang1.com/2026/12/08/5c6b02777dc442a98dcfcc3e997478f8.jpg' },
      { height: 1800, url: 'https://cdn.xiaodingdang1.com/2026/12/08/afcbae32a9b049b8bb43ddd0f08b7fc1.jpg' },
      { height: 1800, url: 'https://cdn.xiaodingdang1.com/2026/12/08/c4e8e728c35a4a5c8cf57c7696cd2b90.jpg' },
      { height: 1581, url: 'https://cdn.xiaodingdang1.com/2026/12/08/64e0618be70a47a0a0150e44898c2c5a.jpg' },
    ],
  },
  nursingCare: {
    title: '护理管理',
    width: 1080,
    ctaType: 'miniapp',
    miniApp: 'crm',
    cta: { left: 157.6, width: 419.4, bottom: 59.0, height: 85.4 },
    segments: [
      { height: 1800, url: 'https://cdn.xiaodingdang1.com/2026/12/08/a7c57617e4414556ae35bb272a89bcbc.jpg' },
      { height: 1800, url: 'https://cdn.xiaodingdang1.com/2026/12/08/25741928473c496488e9016122f62b30.jpg' },
      { height: 1800, url: 'https://cdn.xiaodingdang1.com/2026/12/08/28fa80f670ab4c969a1f3bd992f94883.jpg' },
      { height: 894, url: 'https://cdn.xiaodingdang1.com/2026/12/08/b47444fe3cea400ba3906fe8bce74da9.jpg' },
    ],
  },
  serviceNotes: {
    title: '服务笔记',
    width: 1080,
    ctaType: 'miniapp',
    miniApp: 'store',
    cta: { left: 168.8, width: 419.4, bottom: 79.2, height: 85.4 },
    segments: [
      { height: 1800, url: 'https://cdn.xiaodingdang1.com/2026/12/08/ec0283e9932842129ef1c24d7c556720.jpg' },
      { height: 1800, url: 'https://cdn.xiaodingdang1.com/2026/12/08/11a120115d134088924b560a1f2ff0e5.jpg' },
      { height: 1312, url: 'https://cdn.xiaodingdang1.com/2026/12/08/5b4282c5263b4de987d263a6f701c8dc.jpg' },
    ],
  },
  businessBoard: {
    title: '经营数据看板',
    width: 1080,
    ctaType: 'contact',
    miniApp: '',
    cta: { left: 165.3, width: 419.4, bottom: 67.4, height: 85.4 },
    segments: [
      { height: 1800, url: 'https://cdn.xiaodingdang1.com/2026/12/08/2166e71a12a049b29bf0adcf4368b348.jpg' },
      { height: 1800, url: 'https://cdn.xiaodingdang1.com/2026/12/08/869f9772a59b44629602fb079d8a18e9.jpg' },
      { height: 1800, url: 'https://cdn.xiaodingdang1.com/2026/12/08/99daf5b211274ccf9f94f7670e35e9a6.jpg' },
      { height: 1800, url: 'https://cdn.xiaodingdang1.com/2026/12/08/6e356cc2e98b4395acfeeb314bdb876c.jpg' },
      { height: 1800, url: 'https://cdn.xiaodingdang1.com/2026/12/08/0945a29b4719473f9662af80018aa154.jpg' },
      { height: 303, url: 'https://cdn.xiaodingdang1.com/2026/12/08/3ceea695608446dcaf533777ca3cb840.jpg' },
    ],
  },
  complaints: {
    title: '客户投诉建议',
    width: 1080,
    ctaType: 'miniapp',
    miniApp: 'store',
    cta: { left: 158.3, width: 419.4, bottom: 51.4, height: 85.4 },
    segments: [
      { height: 1800, url: 'https://cdn.xiaodingdang1.com/2026/12/08/6f116a3ba9594d2a907116bb14160d9b.jpg' },
      { height: 1800, url: 'https://cdn.xiaodingdang1.com/2026/12/08/e84530d5b86d4b0a94006b672b42cbdd.jpg' },
      { height: 1800, url: 'https://cdn.xiaodingdang1.com/2026/12/08/e6e35beed81c4cc5ba9de7e8a9365f05.jpg' },
      { height: 1112, url: 'https://cdn.xiaodingdang1.com/2026/12/08/dc8e6710c5e943ceb8dce6acda7db6c5.jpg' },
    ],
  },
  momEndorsement: {
    title: '宝妈站台',
    width: 1080,
    ctaType: 'miniapp',
    miniApp: 'store',
    cta: { left: 178.5, width: 419.4, bottom: 89.6, height: 85.4 },
    segments: [
      { height: 1800, url: 'https://cdn.xiaodingdang1.com/2026/12/08/530a69312ae9489ea2c02691f0d02e32.jpg' },
      { height: 1800, url: 'https://cdn.xiaodingdang1.com/2026/12/08/be6c29a0d070446a8a4beb8f6d614df5.jpg' },
      { height: 1025, url: 'https://cdn.xiaodingdang1.com/2026/12/08/7b293791852041539a21c0bd3f4a078b.jpg' },
    ],
  },
  knowledgeBase: {
    title: '月子中心实战知识库',
    width: 1080,
    ctaType: 'contact',
    miniApp: '',
    cta: { left: 161.1, width: 419.4, bottom: 68.8, height: 85.4 },
    segments: [
      { height: 1800, url: 'https://cdn.xiaodingdang1.com/2026/12/08/b7adbb54b3d347599262040aacbf0103.jpg' },
      { height: 1800, url: 'https://cdn.xiaodingdang1.com/2026/12/08/b92c01c0fc0e4c479047b3692be4f8ff.jpg' },
      { height: 1800, url: 'https://cdn.xiaodingdang1.com/2026/12/08/93c0249eb0094563b0b7d3beaf989a40.jpg' },
      { height: 1800, url: 'https://cdn.xiaodingdang1.com/2026/12/08/966ead6e30144619b3baa761c942e010.jpg' },
      { height: 1800, url: 'https://cdn.xiaodingdang1.com/2026/12/08/889806ce14c141db94fd3dc419ccedce.jpg' },
      { height: 1042, url: 'https://cdn.xiaodingdang1.com/2026/12/08/2e45947d57824115ace9ea43f1ec0f39.jpg' },
    ],
  },
  browseTrail: {
    title: '客户浏览轨迹',
    width: 1080,
    ctaType: 'miniapp',
    miniApp: 'crm',
    cta: { left: 176.4, width: 419.4, bottom: 67.4, height: 85.4 },
    segments: [
      { height: 1800, url: 'https://cdn.xiaodingdang1.com/2026/12/08/e9b9f15f086546f3b03a26864fd7a363.jpg' },
      { height: 1800, url: 'https://cdn.xiaodingdang1.com/2026/12/08/0ba7c99327fd44c2ba0ee38122227795.jpg' },
      { height: 1800, url: 'https://cdn.xiaodingdang1.com/2026/12/08/f109c5d0aae24694b2a9e139cd9a744f.jpg' },
      { height: 1800, url: 'https://cdn.xiaodingdang1.com/2026/12/08/db5b0b8e192d41a9ba61973092ec23f6.jpg' },
      { height: 1534, url: 'https://cdn.xiaodingdang1.com/2026/12/08/e50274e4793e456381ccab04200bbe71.jpg' },
    ],
  },
  smartSales: {
    title: '智能销售',
    width: 1080,
    ctaType: 'miniapp',
    miniApp: 'ai',
    cta: { left: 156.2, width: 419.4, bottom: 72.2, height: 85.4 },
    segments: [
      { height: 1800, url: 'https://cdn.xiaodingdang1.com/2026/12/08/29df82e1590c47dd8642f764a69b3777.jpg' },
      { height: 1800, url: 'https://cdn.xiaodingdang1.com/2026/12/08/a16a10b9fd754f48a829d4fdbb946621.jpg' },
      { height: 1800, url: 'https://cdn.xiaodingdang1.com/2026/12/08/2902993166734951a77457a971c66f76.jpg' },
      { height: 1211, url: 'https://cdn.xiaodingdang1.com/2026/12/08/4ea2274ab6f841e5bcafeb4b8e9f7755.jpg' },
    ],
  },
  roomScheduling: {
    title: '排房系统',
    width: 1080,
    ctaType: 'miniapp',
    miniApp: 'crm',
    cta: { left: 181.9, width: 419.4, bottom: 62.5, height: 85.4 },
    segments: [
      { height: 1800, url: 'https://cdn.xiaodingdang1.com/2026/12/08/5a777b3ca4b8410bbed7b89e9a4a4720.jpg' },
      { height: 1800, url: 'https://cdn.xiaodingdang1.com/2026/12/08/27d92378d4504c15b4e9fa4bc0d4e7c8.jpg' },
      { height: 1800, url: 'https://cdn.xiaodingdang1.com/2026/12/08/793b0acb579644748d2c44d7c912643d.jpg' },
      { height: 103, url: 'https://cdn.xiaodingdang1.com/2026/12/08/329a2d46e1354789b1aaba2be74b2f65.jpg' },
    ],
  },
  salesAdvice: {
    title: 'AI销售建议',
    width: 1080,
    ctaType: 'contact',
    miniApp: '',
    cta: { left: 164.6, width: 419.4, bottom: 71.5, height: 85.4 },
    segments: [
      { height: 1800, url: 'https://cdn.xiaodingdang1.com/2026/12/08/0d208bff865c4eabb6adc7b8a29de6cc.jpg' },
      { height: 1800, url: 'https://cdn.xiaodingdang1.com/2026/12/08/1bcfbb32c4a3442bb592a44ccd940cc1.jpg' },
      { height: 1800, url: 'https://cdn.xiaodingdang1.com/2026/12/08/f42442a8e73e425bb4db5561440cb7da.jpg' },
      { height: 1800, url: 'https://cdn.xiaodingdang1.com/2026/12/08/2b9b711b45204aab95e91db40b2d60ee.jpg' },
      { height: 647, url: 'https://cdn.xiaodingdang1.com/2026/12/08/2133628cd046489191b127f11f048b9d.jpg' },
    ],
  },
  pregnancyHelper: {
    title: '宝妈孕期助手',
    width: 1080,
    ctaType: 'miniapp',
    miniApp: 'store',
    cta: { left: 165.3, width: 419.4, bottom: 55.6, height: 85.4 },
    segments: [
      { height: 1800, url: 'https://cdn.xiaodingdang1.com/2026/12/08/e1a27e6577c54a8683c92290cd476592.jpg' },
      { height: 1800, url: 'https://cdn.xiaodingdang1.com/2026/12/08/8a9c06657b7443f3b23e56c78fba97df.jpg' },
      { height: 1800, url: 'https://cdn.xiaodingdang1.com/2026/12/08/b720978f412e4d8fa3ba72f9f97bd6b9.jpg' },
      { height: 1800, url: 'https://cdn.xiaodingdang1.com/2026/12/08/b6ca5662625b46b7b0bedcd5d56ce1c1.jpg' },
      { height: 1800, url: 'https://cdn.xiaodingdang1.com/2026/12/08/d8454ec907934d299275541db2fac965.jpg' },
      { height: 1800, url: 'https://cdn.xiaodingdang1.com/2026/12/08/21c2b79cdcc54f1c9f5347ab594c0df0.jpg' },
      { height: 1553, url: 'https://cdn.xiaodingdang1.com/2026/12/08/389ba1602cbe41d2a6e04ca29a6022d6.jpg' },
    ],
  },
};

export function featureDetailPath(key) {
  return Object.prototype.hasOwnProperty.call(FEATURE_DETAILS, key)
    ? `/pages/featureDetails/index?feature=${key}`
    : '';
}
