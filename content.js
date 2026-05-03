/**
 * 网站可编辑内容 —— 改这里即可更新大部分文案与列表
 * 图片：放到 images/ 下。单图用 image；多图用 images: ["images/a.png","images/b.png"]
 */
window.SITE = {
  meta: {
    title: "施星宇 · 个人网站",
    description: "研究生 · 作品集与博客 · 欢迎合作与联系",
  },

  nav: [
    { id: "hero", label: "首页" },
    { id: "about", label: "关于我" },
    { id: "projects", label: "作品" },
    { id: "blog", label: "博客" },
    { id: "resume", label: "简历" },
    { id: "contact", label: "联系" },
  ],

  hero: {
    badge: "研究生 · 作品集 · 博客 · 合作",
    tagline: "用清晰的技术表达，把想法做成可靠的东西。",
    lead:
      "我是施星宇，一名研究生。这里是我的作品集、博客与简历入口——面向招聘方与同行，也欢迎朋友随便看看。",
    ctas: [
      { href: "#projects", label: "查看作品", primary: true },
      { href: "#contact", label: "联系我", primary: false },
    ],
  },

  about: {
    title: "关于我",
    intro:
      "我相信专业来自可验证的输出：代码、文档与可复现的结果。作为研究生，我在持续学习工程化与产品设计，并希望通过真实项目积累作品集。",
    bullets: [
      "身份：在读研究生（技术 / 设计方向可根据你实际补充）",
      "关注：可读性强的实现、可维护的结构、对用户诚实的沟通",
      "兴趣：把复杂问题拆小，用工具与自动化节省时间",
    ],
    valuesTitle: "价值观",
    values:
      "对招聘方与客户：承诺清晰、进度透明、交付可核对。对同行：尊重开源与最佳实践，乐于讨论与复盘。",
  },

  projects: {
    title: "作品与项目",
    subtitle: "代表作与实验项目；后续可在本文件中追加条目。",
    items: [
      {
        title: "校园文化内容传播项目",
        excerpt:
          "兰州大学校园文化传播，本人任项目负责人。主题策划「宿舍文化空间改造」，结合访谈洞察将传统宿舍文化节升级为 NBA 主题「全明星休息室」，打造有话题、可互动的内容事件。落地传播阶段带队完成空间设计、场景搭建与拍摄包装；项目于本校官方抖音首发，并获新华日报·交汇点、新浪 NBA 官方微博等转载，实现从校园人群到垂类兴趣圈的扩散。数据成果：全网总曝光近百万；单条新浪 NBA 相关内容播放 76.4 万+；累计点赞 8.7 万+、评论 1 千+、转发 1.5 千+。",
        tags: [
          "内容策划",
          "活动策划",
          "新媒体传播",
          "空间与视觉",
          "项目管理",
        ],
        images: [
          "images/lzu-nba-xinhua.png",
          "images/lzu-nba-dorm.png",
        ],
        link: "https://weibo.com/1736329970/Jskb0zUdD",
        detailLabel: "查看微博",
      },
    ],
  },

  blog: {
    title: "博客与文章",
    subtitle: "文章列表可后续在 content.js 的 posts 数组中追加。",
    posts: [],
  },

  resume: {
    title: "简历",
    subtitle:
      "招聘方可在此下载 PDF；请将你的简历文件放到本目录下的 assets/resume.pdf。",
    bullets: [
      "PDF 文件名需为：assets/resume.pdf（或改 index.html 中对应链接）",
      "若暂不提供下载，可仅用下方邮箱沟通",
    ],
    downloadHref: "assets/resume.pdf",
    downloadLabel: "下载 PDF 简历",
    emailCta: "用邮件索取简历 / 咨询合作",
  },

  contact: {
    title: "联系我",
    subtitle: "商务、实习、项目合作或技术交流，欢迎发邮件。",
    email: "shixingyu84@gmail.com",
    social: [],
  },

  footer: {
    note: "© 施星宇 · 用心构建 · 持续更新",
  },
};

/*
博客条目示例（复制到 blog.posts 数组内）：
{
  title: "文章标题",
  date: "2026-05-03",
  dateIso: "2026-05-03",
  summary: "一两句摘要。",
  link: "https://你的文章链接",
}

社交媒体示例（复制到 contact.social 数组内）：
{ label: "GitHub", href: "https://github.com/你的用户名" },
*/
