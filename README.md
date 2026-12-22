# 若尔盖县湿地研究

[打开网站](https://qhdsm.github.io/ruoergai-wetlands/) · [技术路线](https://qhdsm.github.io/ruoergai-wetlands/#overview) · [逐年图集](https://qhdsm.github.io/ruoergai-wetlands/#atlas) · [术语索引](https://qhdsm.github.io/ruoergai-wetlands/#terms)

以 2000—2020 年 TPLUCD 两级分类为主线，介绍若尔盖县湿地时空变化、景观格局与后续研究设计。内容已同步湿地时空变化和景观格局分析的全流程核查及论文正文。

- 六个环节共 30 步，逐步列明输入位置、工具、原理、操作、产出、衔接和依据。可切换 25 个时段[核对湿地增减](https://qhdsm.github.io/ruoergai-wetlands/#step/2/3)。
- 21 年地图与六项景观指数支持逐年浏览，可切换四邻域和八邻域。
- 转移矩阵可查询 25 个时段的一级、二级地类交换。
- [专题](https://qhdsm.github.io/ruoergai-wetlands/#event)追踪 2015 年分离和 2019 年重连的关键位置。
- [旧版记录](https://qhdsm.github.io/ruoergai-wetlands/#archive)单列早期三分类回测和放牧情景结果。

## 本地查看与维护

直接打开 `index.html`。静态页面无需构建或联网。按 `/` 搜索研究内容。

`research.js` 存放章节和术语。章节数组依次包括标题、进度、问题、输入、处理、产出、衔接、关联术语、三组标题与正文、来源。`data.js` 为图表与局部示意所用的展示数据，年度地图为缩绘的 WebP 文件。`route.js` 存放分步说明，字段以竖线分隔，处理过程以 `~` 分隔。交互与样式分别在 `app.js` 和 `style.css` 中。

县域地图按 6 × 6 格汇总显示，原分辨率统计见图表。首页显示项目真实年度分类图，图中蓝色代表湿地类，青色代表水体。地形阴影可以开关，页边等高线取自项目 Copernicus DEM GLO-30 高程图局部。县域图的 30 m 为 EPSG:3857 投影格距。[网格说明](https://qhdsm.github.io/ruoergai-wetlands/#term/网格对齐)列出源图与项目图的差别。研究范围、统计口径和对照资料见[来源与核验](https://qhdsm.github.io/ruoergai-wetlands/#sources)。
