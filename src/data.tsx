export type Language = "zh" | "en";
export type BilingualText = Record<Language, string>;


// Use the conference year for proceedings, or YYYY-MM for dated releases.
export const publications = [
  {
    index: "05",
    shortName: "FedM3G",
    figure: "papers/fedm3g.png",
    badge: "ICLR",
    alt: { zh: "FedM3G 的客户端训练与服务器端任务对齐框架", en: "Client training and server-side task alignment in FedM3G" },
    accepted: true,
    publishedAt: "2027",
    title: "FedM3G: Federated Multimodal Multi-task Graph Learning",
    authors: (
      <>
        Xunkai Li, <strong>Guohao Fu</strong>, Yuming Ai, Zhengyu Wu, Xu Wang,
        Xiong Yongfu, YI LIU, Rong-Hua Li, Guoren Wang
      </>
    ),
    venue: { zh: "2027 ICLR", en: "2027 ICLR" },
    links: [
      { label: "OpenReview", href: "https://openreview.net/forum?id=DM4t0JoJnl" },
      { label: "PDF", href: "https://openreview.net/pdf?id=DM4t0JoJnl" },
    ],
  },
  {
    index: "01",
    shortName: "Simple-WAM",
    figure: "papers/simple-wam.png",
    badge: "arXiv",
    alt: { zh: "机械臂叠碗、收纳积木与排列物体的真机实验", en: "A robot arm stacking bowls, storing blocks, and arranging objects" },
    accepted: false,
    publishedAt: "2026-09",
    title: "What Makes World Action Models Generalize? An Empirical Study of Test-Time Future Modeling",
    authors: (
      <>
        Renping Zhou<sup>#</sup>, Zanlin Ni<sup>#</sup>, Zihao Fan, <strong>Guohao Fu</strong>,
        Zeyu Liu, Hao Shi, Jie Zhang, Chi Bene Chen, Yang Yue, Xueyang Fu, Gao Huang
      </>
    ),
    venue: { zh: "2026 arXiv", en: "2026 arXiv" },
    links: [
      { label: "arXiv", href: "https://arxiv.org/abs/2609.34981" },
      { label: "Project", href: "https://zrporz.github.io/Simple-WAM-Web/" },
      { label: "Code", href: "https://github.com/LeapLabTHU/Simple-WAM" },
    ],
  },
  {
    index: "04",
    shortName: "FedGAMMA",
    figure: "papers/fedgamma.png",
    badge: "arXiv",
    alt: { zh: "FedGAMMA 的联邦预训练和图提示微调框架", en: "Federated pretraining and graph prompt tuning in FedGAMMA" },
    accepted: false,
    publishedAt: "2026-07",
    title: "Toward Federated Multimodal Graph Foundation Models: A Topology-Aware Multimodal Alignment Framework",
    authors: (
      <>
        Xunkai Li, <strong>Guohao Fu</strong>, Yuming Ai, Zhengyu Wu, Hongchao Qin,
        Rong-Hua Li, Guoren Wang
      </>
    ),
    venue: {
      zh: "2026 arXiv",
      en: "2026 arXiv",
    },
    links: [{ label: "arXiv", href: "https://arxiv.org/abs/2607.15687" }],
  },
  {
    index: "03",
    shortName: "MM-OpenFGL",
    figure: "papers/mm-openfgl.png",
    badge: "ACM MM",
    alt: { zh: "MM-OpenFGL 在节点分类和链接预测中对比不同输入模态", en: "Comparing input modalities for node classification and link prediction in MM-OpenFGL" },
    accepted: true,
    publishedAt: "2026-01",
    title: "MM-OpenFGL: A Comprehensive Benchmark for Multimodal Federated Graph Learning",
    authors: (
      <>
        Xunkai Li, Yuming Ai, Yinlin Zhu, Haodong Lu, Yi Zhang, <strong>Guohao Fu</strong>,
        Bowen Fan, Qiangqiang Dai, Rong-Hua Li, Guoren Wang
      </>
    ),
    venue: {
      zh: "2026 ACM MM (main)",
      en: "2026 ACM MM (main)",
    },
    links: [{ label: "arXiv", href: "https://arxiv.org/abs/2601.22416" }],
  },
  {
    index: "02",
    shortName: "TXpredict",
    figure: "papers/txpredict.png",
    badge: "bioRxiv",
    alt: { zh: "TXpredict 的模型概览和四类应用", en: "TXpredict overview and four applications" },
    accepted: false,
    publishedAt: "2024-12",
    title: "Predicting Microbial Transcriptome Using Annotated Genome Sequence",
    authors: (
      <>
        <strong>Guohao Fu</strong><sup>#</sup>, Yujing Yan<sup>#</sup>, Ziyue Zhao,
        Ye Chen<sup>*</sup>, Bin Shao<sup>#*</sup>
      </>
    ),
    venue: {
      zh: "2024 bioRxiv",
      en: "2024 bioRxiv",
    },
    links: [
      { label: "Paper", href: "https://www.biorxiv.org/content/10.1101/2024.12.30.630741v4" },
      { label: "Code", href: "https://github.com/lingxusb/TXpredict" },
    ],
  },
].sort((a, b) =>
  Number(b.accepted) - Number(a.accepted) || b.publishedAt.localeCompare(a.publishedAt)
);

export const journey: Array<{
  date: BilingualText;
  title: BilingualText;
  org: BilingualText;
}> = [
  {
    date: { zh: "2024.09 — 预计 2028", en: "Sep 2024 — Expected 2028" },
    title: { zh: "未来精工技术专业 · 本科", en: "B.Eng. in Future Precision Technology" },
    org: {
      zh: "北京理工大学 · 徐特立学院 / 未来精工技术学院",
      en: "Beijing Institute of Technology · Xu Teli School / School of Future Precision Technology",
    },
  },
];



