/* 纱线汇 演示数据：服务品类 + 服务商/产能列表 */
window.YARNHUB = {
  categories: [
    { id: "spinning",  icon: "🧵", name: "纺纱外包", desc: "棉纱、混纺纱、花式纱代纺与定制纺纱产能。" },
    { id: "weaving",   icon: "🪡", name: "织造代工", desc: "梭织、针织、提花布坯生产与来样代工。" },
    { id: "dyeing",    icon: "🎨", name: "染整加工", desc: "染色、印花、定型、功能性后整理一站式。" },
    { id: "fabric",    icon: "🧶", name: "面料开发", desc: "新面料打样、小批量试产与成分结构设计。" },
    { id: "accessory", icon: "🔘", name: "辅料供应", desc: "拉链、纽扣、缝纫线、织带、衬料等配套。" },
    { id: "printing",  icon: "🖨️", name: "印花刺绣", desc: "数码印花、丝网印花、电脑绣花加工服务。" },
    { id: "testing",   icon: "🔬", name: "检测认证", desc: "成分、克重、色牢度检测与环保合规认证。" },
    { id: "logistics", icon: "🚚", name: "物流仓储", desc: "原料/成品仓储、分拣打包与产业带短驳。" }
  ],

  regions: ["江浙沪", "广东", "山东", "福建", "江西", "河北"],

  listings: [
    { id: 1, title: "精梳棉纱代纺 · 21S–60S", cat: "spinning", region: "江浙沪",
      company: "锦泰纺纱", rating: 4.8, orders: 312, verified: true,
      capacity: "月产能 800 吨", price: "21.5", unit: "元/kg 起",
      tags: ["精梳棉", "环锭纺", "OEKO-TEX"],
      desc: "二十年纺纱经验，专注高支精梳棉纱，支持来样定制配比，最低 1 吨起订。" },

    { id: 2, title: "针织布坯代工 · 汗布/罗纹/卫衣布", cat: "weaving", region: "广东",
      company: "南粤针织", rating: 4.7, orders: 540, verified: true,
      capacity: "日产能 12 吨", price: "面议", unit: "",
      tags: ["大圆机", "针织", "快返"],
      desc: "200+ 台大圆机，棉/涤/氨纶针织面料代工，打样 48 小时，大货 7–10 天交付。" },

    { id: 3, title: "活性染色 + 定型后整理", cat: "dyeing", region: "江浙沪",
      company: "蓝印染整", rating: 4.6, orders: 268, verified: true,
      capacity: "日处理 30 吨", price: "8.0", unit: "元/kg 起",
      tags: ["活性染料", "环保排放", "防缩"],
      desc: "支持小样到大货全色系染色，提供色牢度报告，废水达标排放，环评齐全。" },

    { id: 4, title: "功能性面料联合开发", cat: "fabric", region: "福建",
      company: "海丝面料研究院", rating: 4.9, orders: 96, verified: true,
      capacity: "打样 3–5 天", price: "项目制", unit: "",
      tags: ["凉感", "抗菌", "再生纤维"],
      desc: "提供凉感、抗菌、吸湿排汗等功能性面料联合开发，含成分结构与工艺方案。" },

    { id: 5, title: "金属/树脂拉链定制供应", cat: "accessory", region: "广东",
      company: "捷成辅料", rating: 4.5, orders: 1024, verified: true,
      capacity: "日供 50 万条", price: "0.35", unit: "元/条 起",
      tags: ["拉链", "可定制色", "现货快发"],
      desc: "3#/5#/8# 金属、尼龙、树脂拉链，支持 logo 拉头定制，常用色现货 24h 发货。" },

    { id: 6, title: "数码印花 · 小单快返", cat: "printing", region: "江浙沪",
      company: "彩绘数码", rating: 4.7, orders: 388, verified: false,
      capacity: "日产 8000 米", price: "6.5", unit: "元/米 起",
      tags: ["数码印花", "1米起印", "高精度"],
      desc: "意大利印花机，1 米起印，色彩还原度高，适合小单测款与个性定制。" },

    { id: 7, title: "纺织品第三方检测", cat: "testing", region: "山东",
      company: "中纺检测中心", rating: 4.8, orders: 210, verified: true,
      capacity: "3 个工作日出报告", price: "180", unit: "元/项 起",
      tags: ["CMA资质", "色牢度", "成分分析"],
      desc: "具备 CMA/CNAS 资质，提供纤维成分、克重、pH、色牢度、甲醛等检测服务。" },

    { id: 8, title: "色纺纱 / 段染纱定制", cat: "spinning", region: "山东",
      company: "华彩色纺", rating: 4.6, orders: 175, verified: true,
      capacity: "月产能 400 吨", price: "26.0", unit: "元/kg 起",
      tags: ["色纺", "段染", "无染整需求"],
      desc: "先染后纺色纺纱，色彩自然有层次，省去后道染整，环保且交期稳定。" },

    { id: 9, title: "梭织衬衫面料代织", cat: "weaving", region: "江西",
      company: "赣丰织造", rating: 4.4, orders: 132, verified: false,
      capacity: "月产 60 万米", price: "面议", unit: "",
      tags: ["梭织", "全棉/混纺", "衬衫布"],
      desc: "喷气织机集群，专注衬衫、家纺类梭织坯布，支持高密高支规格定制。" },

    { id: 10, title: "电脑绣花 + 烫钻加工", cat: "printing", region: "广东",
      company: "巧绣工坊", rating: 4.6, orders: 296, verified: true,
      capacity: "日产 2 万片", price: "0.8", unit: "元/片 起",
      tags: ["电脑绣花", "烫钻", "毛巾绣"],
      desc: "多头电脑绣花机，平绣、立体绣、亮片绣、烫钻一站式，打版免费。" },

    { id: 11, title: "环保再生涤纶纱供应", cat: "spinning", region: "福建",
      company: "绿源再生纤维", rating: 4.7, orders: 154, verified: true,
      capacity: "月产能 600 吨", price: "14.8", unit: "元/kg 起",
      tags: ["GRS认证", "再生涤纶", "可追溯"],
      desc: "GRS 认证再生涤纶短纤与长丝纱，碳足迹可追溯，满足品牌可持续需求。" },

    { id: 12, title: "纽扣 / 织带 / 衬料配套", cat: "accessory", region: "河北",
      company: "恒达辅料城", rating: 4.3, orders: 760, verified: false,
      capacity: "现货 + 定制", price: "0.05", unit: "元/件 起",
      tags: ["纽扣", "织带", "无纺衬"],
      desc: "服装辅料一站式配齐，纽扣、织带、松紧、无纺衬、洗水唛，小批量也接。" }
  ]
};
