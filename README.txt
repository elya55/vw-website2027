TOPX × 大众中国｜官网与小程序品牌与体验升级提案
当前完整资料版：79页｜固定16:9｜每页独立HTML

打开 slides 文件夹内的 index.html 即可演示，支持直接双击离线打开，无需安装或构建。
移动或分享时保留整个 slides 文件夹，含 assets、scripts、styles 和正文 slides 子文件夹。
画布固定1280×720，仅整页等比缩放。翻页即时切换。

本次“关于我们”更新
删除原29页版本的第04、05页，完整引入 VW-Brand/ppt/index.html 的第10–60页。
来源路径见 assets/topx-import/import-manifest.json，原稿未修改。
新第04–54页：来源第10–60页，顺序、内容、样式、图片、视频完整保留；按最新要求取消进入时淡入和上移，保留内容本身的动态效果。
源样式与当前提案隔离，保持原样式，不套用当前正文版式。
图片视频集中在 assets/topx-import/images；原字体、GSAP动画依赖亦已本地化。所有导入页均即时显示，视频及Logo滚动保留。
第55页起继续原“解构”及后续章节。完整收录后需按排练重新安排讲述时长；新增51页尚未分配时长。

导航与交互
方向键、空格、PageUp/PageDown、滚轮及触屏左右滑动翻页。视频控件获得焦点时保留原生播放操作。
点击底部页码或按O展开快捷目录，按章节定位。
F：全屏；N：讲者提示；T：计时；Shift+T：重置计时；Esc：关闭面板。
“单页 ↗”打开当前独立页面。?slide=4 定位第04页。
导入页保留原视频播放方式：创意案例视频自动循环，AI系统Demo手动点击播放。
离开导入页时暂停媒体；离当前页较远的导入页卸载，避免大图和视频持续占用资源。

文件与编辑
index.html：唯一播放器入口。
slides/slide-01.html … slide-79.html：各页独立正文。原第10–60页内容现在位于slide-04.html … slide-54.html。
scripts/deck-data.js：顺序、标题、章节与来源页码。
scripts/player.js：播放器、导航与讲者提示。
scripts/slide.js：当前提案原生页面交互。
scripts/imported-slide.js：导入页与播放器通信、视频和动效启停。
styles/orbital.css、player.css：当前提案视觉及播放器样式。
assets/topx-import/about-topx.css：导入页原样式；字体和GSAP位于vendor子目录。
assets/topx-import/import-manifest.json：来源页码映射、素材列表及校验值。
修改单页直接编辑对应HTML，保存后刷新，无需重新构建。调整顺序或标题时同步deck-data.js。

回滚
backups/before-about-import-20261205/ 保留导入前已确认的29页版本，详见其中README-回滚.txt。
更早的目录备份保留原29页版本的定位，请勿直接覆盖当前87页播放器文件。

新增第58页：德国 Full Screen Examples Before & After 总览；原第58–78页顺延至第59–87页。截图原文件完整保留，背景与原图一致为 #1E1E1E。

新增第59页：highlight1 - 浅蓝变深蓝；三组 Before / After，六图统一320px宽度、原比例完整展示、10px圆角。原第59–79页顺延至第60–87页。

新增第60页：highlight2 - 增加亮点色，引导注意力；六图两行三列，完整原比例与圆角，红色虚线为独立SVG标注。原第60–80页顺延至第61–87页。

新增第61页：highlight3 - 琥珀色背景，琥珀色按钮，琥珀色描边；两组 Before / After、两个 After 按钮状态、右侧完整规范截图。原第61–81页顺延至第62–87页。

新增第62页：现网体验截图诊断；包含五项改善机会、理想案例对照及家庭生活场景正向发现。原第62–82页顺延至第63–87页。截图可点击原比例放大查看。

新增第63页：竞品亮点showcase1，三个Apple官网视频；左右分别配文“用颜色引导注意力”“用动效引导注意力”，源视频黑色留边已去除。原第63–83页顺延至第64–87页。进入本页静音循环，离开自动暂停。

新增第64页：竞品亮点showcase2，Apple官网与smart官网渐进式呈现视频。原第64–84页顺延至第65–87页。进入本页静音循环，离开自动暂停。

新增第65页：竞品亮点showcase3，两个Apple官网微交互传递愉悦视频。原第65–85页顺延至第66–87页。进入本页静音循环，离开自动暂停。

新增第66页：02解构章节总结，归纳品牌表达、用户行动与浏览体验三个方向。原第66–86页顺延至第67–87页。

本次调整：第60页去除提案添加的红色虚线标注；第66页增加三个线性图标；移除原第67、68、69页，03重构章节从新第67页开始。共84页。

本次调整：移除原第68–73页；第67页03重构章节页之后新增第68页“官网Redesign”，仅标题，正文留空。原74–84页顺延为69–79页，共79页。

04章节内容更新：原70–74页替换为五个仅标题的占位页，依次为技术架构、CMS/内容管理效率、数据监测能力、GEO/SEO、AI搭建能力。总页数79页不变。

第76–78页更新：76页改为“项目实施计划”并移除副标题，原正文保留；77页“支持团队构成”、78页“项目管理与质量保障”均仅保留标题，正文留空。总79页不变。

页面清单
01  slides/slide-01.html  01 / 关于我们  大众中国官网与小程序品牌与体验升级提案
02  slides/slide-02.html  01 / 关于我们  目录
03  slides/slide-03.html  01 / 关于我们  01 关于我们
04  slides/slide-04.html  01 / 关于我们  设计创造价值 · TOPX 介绍  [原稿10]
05  slides/slide-05.html  01 / 关于我们  TOP 10+ 全链路体验专家团队  [原稿11]
06  slides/slide-06.html  01 / 关于我们  独家方法论 · 三大主干全面 AI 升级  [原稿12]
07  slides/slide-07.html  01 / 关于我们  六大服务品牌 · 全程 AI 增强  [原稿13]
08  slides/slide-08.html  01 / 关于我们  案例 · 交互 & 视觉设计  [原稿14]
09  slides/slide-09.html  01 / 关于我们  案例 · 服务设计 & Agent  [原稿15]
10  slides/slide-10.html  01 / 关于我们  案例 · 品牌 & 商业设计  [原稿16]
11  slides/slide-11.html  01 / 关于我们  案例 · 用户增长 & AI-Ops  [原稿17]
12  slides/slide-12.html  01 / 关于我们  案例 · 培训 & AI 分享  [原稿18]
13  slides/slide-13.html  01 / 关于我们  案例 · 创意 & AIGC  [原稿19]
14  slides/slide-14.html  01 / 关于我们  TOPX 办公室  [原稿20]
15  slides/slide-15.html  01 / 关于我们  TOPN+ 国际荣誉  [原稿21]
16  slides/slide-16.html  01 / 关于我们  TOP 50+ 合作伙伴  [原稿22]
17  slides/slide-17.html  01 / 关于我们  提案展示 01  [原稿23]
18  slides/slide-18.html  01 / 关于我们  提案展示 02  [原稿24]
19  slides/slide-19.html  01 / 关于我们  提案展示 03  [原稿25]
20  slides/slide-20.html  01 / 关于我们  提案展示 04  [原稿26]
21  slides/slide-21.html  01 / 关于我们  提案展示 05  [原稿27]
22  slides/slide-22.html  01 / 关于我们  提案展示 06  [原稿28]
23  slides/slide-23.html  01 / 关于我们  提案展示 07  [原稿29]
24  slides/slide-24.html  01 / 关于我们  提案展示 08  [原稿30]
25  slides/slide-25.html  01 / 关于我们  提案展示 09  [原稿31]
26  slides/slide-26.html  01 / 关于我们  提案展示 10  [原稿32]
27  slides/slide-27.html  01 / 关于我们  提案展示 11  [原稿33]
28  slides/slide-28.html  01 / 关于我们  提案展示 12  [原稿34]
29  slides/slide-29.html  01 / 关于我们  提案展示 13  [原稿35]
30  slides/slide-30.html  01 / 关于我们  提案展示 14  [原稿36]
31  slides/slide-31.html  01 / 关于我们  提案展示 15  [原稿37]
32  slides/slide-32.html  01 / 关于我们  提案展示 16  [原稿38]
33  slides/slide-33.html  01 / 关于我们  提案展示 17  [原稿39]
34  slides/slide-34.html  01 / 关于我们  提案展示 18  [原稿40]
35  slides/slide-35.html  01 / 关于我们  提案展示 19  [原稿41]
36  slides/slide-36.html  01 / 关于我们  提案展示 20  [原稿42]
37  slides/slide-37.html  01 / 关于我们  提案展示 21  [原稿43]
38  slides/slide-38.html  01 / 关于我们  提案展示 22  [原稿44]
39  slides/slide-39.html  01 / 关于我们  提案展示 23  [原稿45]
40  slides/slide-40.html  01 / 关于我们  提案展示 24  [原稿46]
41  slides/slide-41.html  01 / 关于我们  提案展示 25  [原稿47]
42  slides/slide-42.html  01 / 关于我们  HMI · 腾讯车联网  [原稿48]
43  slides/slide-43.html  01 / 关于我们  HMI · 林肯 乐在微界  [原稿49]
44  slides/slide-44.html  01 / 关于我们  HMI · XPENG HMI Design  [原稿50]
45  slides/slide-45.html  01 / 关于我们  HMI · smart 3D HMI Design  [原稿51]
46  slides/slide-46.html  01 / 关于我们  HMI · 路特斯 3D HMI  [原稿52]
47  slides/slide-47.html  01 / 关于我们  TOPX Design System 1.0  [原稿53]
48  slides/slide-48.html  01 / 关于我们  TOPX × Lincoln Design System · Interaction  [原稿54]
49  slides/slide-49.html  01 / 关于我们  TOPX × Lincoln Design System · Icons & Layout  [原稿55]
50  slides/slide-50.html  01 / 关于我们  TOPX × ID.UNYX Design System · Dialog  [原稿56]
51  slides/slide-51.html  01 / 关于我们  TOPX × ID.UNYX Design System · Color & Font  [原稿57]
52  slides/slide-52.html  01 / 关于我们  TOPX × ID.UNYX 可拖拽搭建的设计系统  [原稿58]
53  slides/slide-53.html  01 / 关于我们  TOPX × ID.UNYX 智能AI生成页面系统  [原稿59]
54  slides/slide-54.html  01 / 关于我们  ID.UNYX AI Demo · 智能生成页面演示  [原稿60]
55  slides/slide-55.html  02 / 解构  02 解构
56  slides/slide-56.html  02 / 解构  项目背景：品牌与体验的双重升级
57  slides/slide-57.html  02 / 解构  德国新规范：从品牌价值到网页体验
58  slides/slide-58.html  02 / 解构  德国新规范：从examples里面发现highlight变化
59  slides/slide-59.html  02 / 解构  德国新规范：highlight1 - 浅蓝变深蓝
60  slides/slide-60.html  02 / 解构  德国新规范：highlight2 - 增加亮点色，引导注意力
61  slides/slide-61.html  02 / 解构  德国新规范：highlight3 - 琥珀色背景，琥珀色按钮，琥珀色描边
62  slides/slide-62.html  02 / 解构  线上官网体验诊断：从品牌展示到用户行动
63  slides/slide-63.html  02 / 解构  竞品亮点：showcase1 - 引导注意力设计
64  slides/slide-64.html  02 / 解构  竞品亮点：showcase2 - 渐进式呈现设计
65  slides/slide-65.html  02 / 解构  竞品亮点：showcase3 - 微交互传递愉悦
66  slides/slide-66.html  02 / 解构  02 解构｜章节总结
67  slides/slide-67.html  03 / 重构  03 重构
68  slides/slide-68.html  03 / 重构  官网Redesign
69  slides/slide-69.html  04 / 建构  04 建构
70  slides/slide-70.html  04 / 建构  技术架构
71  slides/slide-71.html  04 / 建构  CMS/内容管理效率
72  slides/slide-72.html  04 / 建构  数据监测能力
73  slides/slide-73.html  04 / 建构  GEO/SEO
74  slides/slide-74.html  04 / 建构  AI搭建能力
75  slides/slide-75.html  05 / 工作计划  05 工作计划
76  slides/slide-76.html  05 / 工作计划  项目实施计划
77  slides/slide-77.html  05 / 工作计划  支持团队构成
78  slides/slide-78.html  05 / 工作计划  项目管理与质量保障
79  slides/slide-79.html  05 / 工作计划  让品牌与体验，一起向前
