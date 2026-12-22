const $=q=>document.querySelector(q), app=$('#app'), keys=Object.keys(terms)
const num=(n,d=2)=>n.toLocaleString('zh-CN',{maximumFractionDigits:d,minimumFractionDigits:d})
const no=i=>'0'+(i+1), chapter=(i,label=chapters[i][0])=>`<a href="#step/${i+1}">${label}</a>`
const term=(k,label=k)=>`<a class="term" href="#term/${encodeURIComponent(k)}">${label}</a>`
const list=(a)=>`<div class="tags">${a.map(k=>term(k)).join('')}</div>`
const alias={...Object.fromEntries(keys.map(k=>[k,k]))}
for(const k of keys)if(terms[k].alias)for(const a of terms[k].alias.split(' '))if(a.length>1&&!/^\d+$/.test(a)&&!alias[a])alias[a]=k
delete alias.Web;delete alias.Mercator;delete alias['二级编码'];delete alias['椭球'];delete alias['基线'];delete alias['转移'];delete alias['最大斑块'];delete alias['局部'];delete alias['判水']
const matcher=new RegExp(Object.keys(alias).sort((a,b)=>b.length-a.length).join('|'),'g')
function link(s,except=''){return s.replace(matcher,(m,pos)=>alias[m]===except||(/^[A-Za-z]+$/.test(m)&&/[A-Za-z]/.test((s[pos-1]||'')+(s[pos+m.length]||'')))?m:term(alias[m],m))}
const icons=[
'<ellipse cx="16" cy="7" rx="10" ry="4"/><path d="M6 7v17c0 5 20 5 20 0V7M6 15c0 5 20 5 20 0"/>',
'<path d="m3 9 13-6 13 6-13 6zM3 16l13 6 13-6M3 23l13 6 13-6"/>',
'<path d="M4 4h11v10H4zM19 4h9v5h-9zM4 18h6v10H4zM14 18h5v-5h9v15H14z"/>',
'<path d="M4 26V6m0 20h24M10 21v-5m7 5v-9m7 9V9M8 11l8-5 6-2"/>',
'<circle cx="7" cy="8" r="3"/><circle cx="7" cy="24" r="3"/><circle cx="24" cy="16" r="3"/><circle cx="16" cy="6" r="2"/><circle cx="16" cy="26" r="2"/><path d="m10 8 4-2m4 1 5 6M9 10l6 14m-5 0 4 2m3-18L9 22m9 3 5-6"/>',
'<path d="M3 25h26L19 9l-5 8-4-5zM15 16l4 2 4-2"/><circle cx="10" cy="6" r="3"/>']
const svg=(p)=>`<svg viewBox="0 0 32 32" aria-hidden="true">${p}</svg>`
const arrow=svg('<path d="M5 16h22m-8-8 8 8-8 8"/>')
const short=['数据预处理','湿地时空变化','景观格局分析','驱动因素分析','模型验证与消融','未来情景预测']
const status=i=>`<small class="status s${i}">${chapters[i][1]}</small>`
function flow(i){return `<dl>${['输入','处理','产出','衔接'].map((a,j)=>`<dt>${a}</dt><dd>${link(chapters[i][j+3])}</dd>`).join('')}</dl>`}
const full=['湿地面积','斑块数 NP','最大斑块指数 LPI','平均斑块面积 MPS','斑块结合度 COHESION','蔓延度 CONTAG','香农多样性 SHDI']
let relief=true
function county(){
 const y=year-2000
 return `<div class="county"><div class="maptitle"><strong>${year}</strong>湿地分布</div>
 <div class="north">N<svg viewBox="0 0 20 26"><path d="M10 2 2 24l8-5 8 5Z"/><path d="M10 2V19L2 24Z" fill="currentColor"/></svg></div>
 <div class="geo${relief?' relief':''}"><img src="assets/${year}.webp?v=2" alt="${year} 年若尔盖县 TPLUCD 二级分类缩绘图">
 <a class="locator" href="#event" aria-label="查看分离与重连研究区"><span>连接区 ↗</span></a></div>
 <div class="layerbar"><div class="legend"><i></i>湿地类<i></i>水体<i></i>其他地类</div><button class="terrain" data-relief aria-pressed="${relief}" aria-label="地形阴影" title="切换地形阴影"><span></span>地形阴影</button></div></div>`
}
function seriesOf(j){return j===0?data.land.map(a=>a[0]):data.metrics[hood].map(a=>a[j-1])}
function controller(){return `<div class="row slider"><button data-year="${year-1}" ${year===2000?'disabled':''} aria-label="上一年">‹</button>
 <input id="year" type="range" min="2000" max="2020" value="${year}" aria-label="地图年份" style="--pos:${(year-2000)*5}%">
 <button data-year="${year+1}" ${year===2020?'disabled':''} aria-label="下一年">›</button></div>`}
function home(){
 const v=seriesOf(metric)
 return `<div class="wrap">
 <section class="front"><div class="intro"><div class="eyeline">四川省 · 阿坝藏族羌族自治州</div>
 <h1>若尔盖县湿地研究</h1>
 <p>2000—2020 年，全县湿地净减少 <strong>140.85 km²</strong>。<br>从年度地图看湿地面积变化与斑块连通。</p>
 <div class="readout"><div class="row"><div><span class="blueyear">${year} 年</span>　${metric>0&&metric<5?'八邻域':metric>=5?'全县五类':'一级湿地'}</div><select id="pick" aria-label="选择趋势指标">${options(full,metric)}</select></div>
 <div class="bigvalue">${num(v[year-2000],digits[metric])} <span>${units[metric]}</span></div>
 ${chart(v,year-2000,digits[metric],metric)}
 <div class="row sub"><a href="#sources">来源与核验 ↗</a><a class="more" href="#atlas/${year}/${metric}">打开逐年图集 ${arrow}</a></div></div></div>
 <div class="mapframe">${county()}${controller()}</div></section>
 <section id="route" class="roadmap"><div class="row"><h2>研究路线</h2><a class="more" href="#overview">查看全部步骤 ${arrow}</a></div>
 <div class="toc">${chapters.map((c,i)=>`<a href="#step/${i+1}"><div class="row"><span class="seq">${no(i)}</span>${status(i)}</div><strong>${short[i]} ${arrow}</strong><p>${['县界、分类与面积权重','转移矩阵与损失新增','六项指标与连接位置','候选因子与数据覆盖','回测与模型对比方案','气候与放牧情景设计'][i]}</p></a>`).join('')}</div>
 <div class="feature"><div><span class="eyeline">专题研究</span><h2>两片湿地怎样重新相连？</h2><p>2015 年旧通路断开。2019 年，两片主体在距旧断点 371.76 m 处重新相接。</p></div>${goto('event','查看关键格与换格试验')}</div></section></div>`
}
function chart(a,sel,d,idx=2){
 const min=Math.min(...a),max=Math.max(...a),y=i=>128-107*(a[i]-min)/(max-min),x=i=>65+i*20.6,points=a.map((_,i)=>x(i)+','+y(i)).join(' '),atlasPage=path()[0]==='atlas',homePage=!['term','atlas'].includes(path()[0])
 return `<svg viewBox="0 0 500 165" class="plot" role="group" aria-label="2000 至 2020 年${full[idx]}">
 <defs><linearGradient id="fade" x2="0" y2="1"><stop stop-color="#4e94ec" stop-opacity=".26"/><stop offset="1" stop-color="#77aff2" stop-opacity=".02"/></linearGradient></defs>
 ${[0,1,2].map(i=>`<path d="M65 ${21+53.5*i}h412" stroke="#dce4ef" stroke-dasharray="3 3"/><text text-anchor="end" x="54" y="${25+i*53.5}">${i===1?'':num(i===0?max:min,Math.min(d,4))}</text>`).join('')}
 <polygon points="65,133 ${points} 477,133" fill="url(#fade)"/><polyline points="${points}" fill="none" stroke="#175db4" stroke-linejoin="round" stroke-width="2.5"/>
 <path d="M${x(sel)} 14V134" stroke="#6095d2" stroke-dasharray="3 3"/>
 ${a.map((v,i)=>`<a href="#${homePage?'home':'atlas'}/${2000+i}/${idx}/${atlasPage?hood:8}" data-point="${i}" aria-label="${2000+i}年 ${num(v,d)}"><title>${2000+i} 年 · ${num(v,d)} ${units[idx]}</title>
 <circle cx="${x(i)}" cy="${y(i)}" r="${sel===i?6:3.1}" stroke="${sel===i?'#1556a8':'#fff'}" stroke-width="${sel===i?3:1}" fill="${sel===i?'white':'#1a60b7'}"/><rect x="${x(i)-10}" y="9" width="20" height="130" fill="transparent"/></a>${i%5===0?`<text x="${x(i)}" y="156" text-anchor="middle">${2000+i}</text>`:''}`).join('')}</svg>`
}
function mapRefs(){
 let row=2+year-2000,r=2+2*(year-2000)+(hood===8?1:0)
 return sourceLine('地图取自二级分类-'+year+'.tif，按 6 × 6 投影格的分类占比混色，边缘保留剩余列。面积见「一级面积」B'+row+'，六项指标见「湿地与全县逐年指标」D'+r+' 至 I'+r+'。')
}
function atlas(){
 const i=year-2000,v=labels.map((_,j)=>seriesOf(j)[i])
 return `<div class="wrap book"><div class="row"><h1>逐年图集</h1><a class="more" href="#matrix">转移矩阵 ${arrow}</a></div>
 <div class="atlas"><div class="mapframe">${county()}${controller()}</div>
 <div class="numbers"><div class="row"><b>${year} 年 · 若尔盖县</b>${switcher([[8,'八邻域'],[4,'四邻域']],hood,'hood')}</div>
 <div class="figures">${v.map((n,j)=>`<button data-metric="${j}" aria-pressed="${j===metric}"><small>${full[j]}</small><b>${num(n,digits[j])} ${units[j]}</b></button>`).join('')}</div>
 <div class="row"><b>${metric?term(labels[metric],full[metric]):'一级湿地面积'} · ${units[metric]||'无量纲'}</b><small>${metric>=5?'全县五类':'湿地整体'}</small></div>
 ${chart(seriesOf(metric),i,digits[metric],metric)}
 <p class="source">切换邻域会改变斑块的划分。全县蔓延度、香农多样性和地类面积不随邻域切换。</p></div></div>
 ${mapRefs()}
 <h2>${year} 年土地组成</h2>${table(['一级地类','面积 (km²)','子类一','面积 (km²)','子类二','面积 (km²)'],data.land[i].map((x,j)=>[classNames[0][j],num(x),term(classNames[1][j*2]),num(data.sub[i][j*2]),term(classNames[1][j*2+1]),num(data.sub[i][j*2+1])]))}
 ${sourceLine('「一级面积」B'+(i+2)+' 至 F'+(i+2)+' · 「二级面积」B'+(i+2)+' 至 K'+(i+2))}${goto('event','在局部格网上看分离与重连')}</div>`
}
function matrix(){
 const [a,b,c,d,e,f]=data.periods[period],heads=classNames[level],arr=(level?data.m2:data.m1)[period],row=3+period*(heads.length+3)
 return `<div class="wrap book">${crumb(chapter(1))}<h1>地类转移矩阵</h1><div class="row tools"><select id="period" aria-label="选择时段">${options(data.periods.map(([a,b])=>a+' — '+b+' 年'),period)}</select>${switcher([[0,'一级五类'],[1,'二级十类']],level,'level')}</div>
 <p>每行是期初地类，每列是期末地类。蓝色对角线表示两端保持，单位为 km²。</p>
 ${table(['期初 / 期末',...heads,'期初合计'],arr.map((r,i)=>[heads[i]||'期末合计',...r.map((v,j)=>i===j&&i<heads.length?`<mark>${num(v,3)}</mark>`:num(v,3))]),'matrix')}
 ${sourceLine('「'+(level?'二':'一')+'级转移矩阵」B'+row+' 至 '+(level?'L':'G')+(row+heads.length)+'，合计取自原表。点选数值可查看未舍入值。')}
 <h2>${a}—${b} 年的一级湿地</h2><p>两端保持 ${num(c)} km²，损失 ${num(d)} km²，新增 ${num(e)} km²，净${f>0?'增':'减'} ${num(Math.abs(f))} km²。水体与湿地类互转在一级计为保持。</p>
 ${sourceLine('「一级损失与新增」G'+(period+2)+' 至 J'+(period+2))}${list(['转移矩阵','损失率','新增率','年均动态度','转化持续性'])}${goto('atlas/'+b,'看期末地图')}</div>`
}
const crumb=(s='')=>`<div class="crumb"><a href="#home">研究概览</a>　/　<a href="#overview">技术路线</a>${s?'　/　'+s:''}</div>`
function side(i){return `<aside><a href="#overview">技术路线</a>${chapters.map((c,j)=>chapter(j,`<span class="${j===i?'current':''}">${no(j)}　${c[0]}</span>`)).join('')}<hr><a href="#event">分离与重连专题</a><a href="#archive">旧版研究记录</a><a href="#matrix">地类转移矩阵</a><a href="#atlas">逐年图集</a><a href="#terms">术语索引</a></aside>`}
const page=(i,s)=>`<div class="wrap layout">${side(i)}<article>${s}</article></div>`
const origins=[
 '湿地时空变化 / 若尔盖县2000—2020年两级分类与湿地变化.xlsx',
 '景观格局分析 / 2000—2020年若尔盖县景观格局.xlsx',
 '景观格局分析 / 出图数据 / 01-逐年指标与阶段变化.xlsx',
 '景观格局分析 / 出图数据 / 05-分离与重连作图数据.xlsx',
 '湿地时空变化 / 湿地与驱动因子核查.xlsx',
 '湿地时空变化 / 数据源对照 / 若尔盖县五期空间一致性与异常核查.xlsx',
 '景观格局分析 / 趋势与连通位置 / 趋势与阶段分解.xlsx',
 '景观格局分析 / 复核记录 / 景观格局同口径复核.xlsx'
]
const notes=[
 '两级分类与湿地变化 · 分类对照、分类核验、统计口径。五期空间一致性与异常核查 · 主体选择、异常核查。',
 '两级分类与湿地变化 · 一级面积、一级损失与新增、一级年均动态度、一级转移矩阵、持续性统计。趋势与阶段分解 · 阶段变化。',
 '若尔盖县景观格局 · 湿地与全县逐年指标、计算口径。逐年指标与阶段变化 · 逐年原值、年际变化、斑块数增减。景观格局同口径复核 · 复核结论。',
 '湿地与驱动因子核查 · 汇总、空间网格、年内缺期。数据整理 · 分析线。方法组合来自技术路线图。',
 '技术路线图 · 多模型验证与消融。旧版试算另见论文统计表 4、10、11。',
 '技术路线图 · 未来情景预测。数据整理 · 预测线。气候路径与数据产品为资料清单中的备选项。'
]
function sourceLine(s){return `<div class="citation"><a href="#sources">查来源 ↗</a><span>${s}</span></div>`}
function termSource(k,i){
 if(k==='Kendall 秩相关')return '趋势与阶段分解 · 全期趋势 I2。08-趋势与阶段分解.py。'
 if(k==='openpyxl')return '运行-逐年景观格局.py · load_workbook。'
 if(k==='波段')return '湿地与驱动因子核查 · 逐文件、口径。'
 if(k==='网格对齐')return '原始网格与投影核验.csv、原始网格关键位置.csv、23-核查原始网格与投影.py。网站另核对 21 个年份的县域土地覆盖图及两级分类图，共 63 份栅格的坐标变换。'
 const fi=factors.findIndex(a=>a[0]===k)
 if(fi>=0){
 const n=Object.keys(data.facRows).find(n=>n.includes(k)||k==='局部连通性'&&n.includes('COHESION'))
 const a=data.facRows[n]
 return '湿地与驱动因子核查 · 汇总，第 '+a[0]+(a.length>1?'—'+a.at(-1):'')+' 行。数据整理 · 分析线。'+({'邻域湿地占比':'分离与重连作图数据 · 重连角点N湿地占比。','生长季降水量':'站点与县域水分逐年对照.csv。','距河流距离':'关键格与河道及公路.csv，A 行。','年降水量':'分离与重连作图数据 · 事件期水分变化。'}[k]||'')
 }
 if(classNames[1].includes(k))return '两级分类与湿地变化 · 分类对照、二级面积，第 2、22 行。'
 if(['总体精度','面积误差','Kappa'].includes(k))return '旧版三分类 · 表10_2020预测精度验证.csv、表11_2020预测与实际对比.csv。'
 if(['NP','MPS','COHESION','SHDI','CONTAG','LPI','四邻域','八邻域','湿地斑块'].includes(k))return notes[2]+' 趋势与阶段分解 · 全期趋势。分离与重连作图数据 · 历年连通与重叠。'
 if(['换格试验','分离与重连','面积权重','像元','pyproj'].includes(k))return '分离与重连作图数据 · 位置与距离、两片当年排名、原图与换格试验、旧线组合对照。01-两级分类.py · 面积权重。'
 return ({'JRC':'同点产品对照 · 按月补入明水的连通试验.csv，按年份数月记录中补充后八邻域为 1 的月份，排除年度行。',
 '水文连通核查':'关键格与河道及公路.csv · 出图数据 / 07-水文连通核查。',
 'Landsat 8':'陆地卫星 / 判水汇总与气溶胶敏感性.csv、局部多尺度统计.csv。',
 'MNDWI':'陆地卫星 / 关键格逐景记录.csv · 核查说明.md。','NDWI':'出图数据 / 07-水文连通核查。','NDMI':'分离与重连作图数据 · 两点同景光谱，2014-07-26 与 2015-07-29。','Sentinel-2':'分离与重连作图数据 · 重连角点夏季光谱。','Sen 斜率':'趋势与阶段分解 · 全期趋势 H2。','ERA5-Land':'分离与重连作图数据 · 事件期水分变化。','TerraClimate':'分离与重连作图数据 · 事件期水分变化。','HydroSHEDS':'原生流向交汇.csv · A 与 N 行。','FRAGSTATS':'景观格局分析 / 说明.md、景观格局同口径复核 · 复核结论。','响应变量':notes[1],'五年滑动窗口':'五期空间一致性与异常核查 · 主体选择，第 7 行。','时间回测':notes[4]+' 五期空间一致性与异常核查 · 主体选择。','ArcGIS Pro':'景观格局分析 / 说明.md。','WPS':notes[2]})[k]||notes[i]
}
function sources(){return page(-1,crumb()+'<h1>数据来源与核验</h1><p class="lead">主线使用若尔盖县 2000—2020 年 TPLUCD 两级分类。地图由项目分类栅格缩绘，统计值读取项目成果表。<a href="#term/网格对齐">查看源图与县域图格距对照 ↗</a></p>'+
 '<h2>最新全流程核查</h2><p>项目重新核对 21 年原始分类、42 张两级分类栅格、50 组转移矩阵和 375 张变化栅格。三源逐年面积、空间交集与异常位置也经过复算。与景观格局成果交叉核对的 294 条面积和 234 条转化记录一致。湿地时空变化与景观格局的论文正文分别保存在对应环节的「论文写作.docx」。</p><p>一级湿地包含水体和湿地类。三源对照中 TPLUCD 的湿地只含原码 9，加上水体才对应一级湿地。2000—2020 年一级湿地由 2293.42 降至 2152.56 km²，全期减少 140.85 km²。逐年最低值出现在 2018 年，为 2006.62 km²。</p><p>阶段以 2007、2010、2013 和 2018 年为界，各阶段首尾净变化分别为 −257.08、−11.75、+154.00、−171.96 和 +145.94 km²。逐年累计新增与损失可在「湿地时空变化 / 出图数据 / 若尔盖县湿地时空变化作图数据.xlsx」的「湿地阶段变化」中查阅，累计量包含重复变化。</p><p>2018—2020 年斑块数在八邻域增加 294 个，在四邻域减少 395 个。全县邻域规则对照与局部像元敏感性试验分别解释。2015 年分离和 2019 年重连受到分类与对角邻接影响，不能单独证明水文通道中断或恢复。</p>'+
 '<h2>哪些数字经过复算</h2><p>网站核验程序读取县界和 42 张年度分类图，按 WGS84 椭球和县界相交比例计算面积。再按年度对叠分类，重建转移矩阵，用两套邻域重新标记斑块。下表列的是网站复算值与项目原表之间的最大绝对差。</p>'+
 table(['复算项目','范围','最大绝对差'],[['地类面积 (km²)','21 年 × 15 类',Math.max(data.report.一级面积,data.report.二级面积).toExponential(2)],['转移矩阵 (km²)','50 组，含合计',Math.max(data.report.m1,data.report.m2).toExponential(2)],['一级湿地变化 (km²)','25 个时段',data.report.变化.toExponential(2)],['最大斑块面积 (km²)','两套邻域',data.report.最大斑块面积.toExponential(2)],...labels.slice(1).map(k=>[k,'21 年 × 2 套邻域',data.report[k]===0?'0':data.report[k].toExponential(2)])])+
 '<p>全县 CONTAG 与 SHDI 在两套邻域中重复列出。表格按列取舍小数，图上的坐标刻度、交互控件与页面编号供阅读使用。另按分类对照表，将项目中的 21 张 TPLUCD 土地覆盖图逐格与二级分类核对，再与一级分类核对。文件一致性不能确定野外地类或实际操作者。</p>'+
 '<h2>项目原有的独立复核</h2>'+table(['项目','比对项','通过项','超差项'],data.review.map(r=>[r[0],...r.slice(2)]))+
 '<p>取自「景观格局同口径复核」工作簿的复核结论。网站另查了逐项复核的差值和允许误差。另按两端分类重建了损失、新增、保持及其他状态，与 375 张变化图逐格一致。</p>'+
 '<h2>如何查回原表</h2><p>以下工作簿都在项目的「二次处理（2）」目录中。网站只发布展示资料，原工作簿和脚本保留在本地。</p>'+
 origins.map((f,i)=>`<div class="record"><strong>${['面积、地类与矩阵','逐年六项指标','斑块面积与增减','连接位置和试验','驱动因子覆盖','产品对照','趋势统计','独立复核'][i]}</strong><span>${f}</span></div>`).join('')+
 '<h2>地图与地形背景</h2><p>地形阴影来自项目的 Copernicus DEM GLO-30 高程图，按县域分类图的行列对齐后缩绘。各年共享同一份地形底图。关闭「地形阴影」即可单独查看地类颜色。页边等高线取自该图东南部，经过平滑、裁切与缩放，仅作背景装饰。</p><p class="source"><a href="https://dataspace.copernicus.eu/explore-data/data-collections/copernicus-contributing-missions/collections-description/COP-DEM">Copernicus DEM GLO-30 ↗</a> · produced using Copernicus WorldDEM-30 © DLR e.V. 2010-2014 and © Airbus Defence and Space GmbH 2014-2018 provided under COPERNICUS by the European Union and ESA; all rights reserved.</p><h2>专题、方案与旧版</h2><p>分离与重连专题另查「景观格局分析 / 出图数据」中的 06-水分背景对照、07-水文连通核查，以及「景观格局分析 / 论文写作.docx」。专题换格为项目模拟，降水与光谱为对照记录，均与年度分类分列。</p><p>术语定义、操作指引和研究解读由网站整理。当前驱动分析只展示资料核查。方法设计取自技术路线图和数据整理.xlsx，未来方案没有当作已完成的模型成果。</p><p><a href="#archive">旧版三分类记录 ↗</a> 依据「二次处理 / 08_情景预测_CNN-LSTM」的预测数据说明及「10_论文统计表」中表 4、9、10、11、12。旧版、气象及光谱数字按项目记录核对，未重训模型或重处理卫星场景。</p><p><a href="https://www.openstreetmap.org/copyright">河道与道路参考 © OpenStreetMap 贡献者 ↗</a></p>')}
function table(heads,rows,kind=''){
 const classes=heads.map((_,j)=>j===0?'name':kind==='matrix'||rows.every(r=>/^[-+−]?[\d,.]+(e[+-]?\d+)?$/.test(String(r[j])))?'numeric':kind==='factors'&&j===2?'long':'text')
 return `<div class="scroll" tabindex="0"><table class="${kind}"><thead><tr>${heads.map((n,j)=>`<th scope="col" class="${classes[j]}">${n}</th>`).join('')}</tr></thead><tbody>${rows.map((row,i)=>`<tr>${row.map((v,j)=>`<td class="${classes[j]}">${kind==='matrix'&&j?`<button data-cell="${i}-${j-1}">${v}</button>`:v}</td>`).join('')}</tr>`).join('')}</tbody></table></div>${kind==='matrix'?'<div id="cell" aria-live="polite"></div>':''}`
}
const goto=(to,title)=>`<a class="go" href="#${to}">${title} ${arrow}</a>`
const stepURL=(i,j)=>'step/'+(i+1)+'/'+(j+1)
const planned=(i,j)=>i>=4||i===3&&j>=2
const procedureIndex=i=>`<div class="procindex">${workflow[i].map(([name],j)=>`<a href="#${stepURL(i,j)}"><b>${no(j)}</b><span>${name}${i===3?`<small>${j<2?'已核查':'方案'}</small>`:''}</span></a>`).join('')}</div>`
const handoffs=[
 '用年度分类图和面积权重，逐年统计湿地增减。',
 '用核准的逐年面积表，核对同年湿地斑块的面积之和。',
 '拟将期初局部格局与湿地损失、新增位置按格网配对。',
 '拟用配对后的格网样本和筛选出的因子训练、验证模型。',
 '拟用通过回测的模型比较不同气候和放牧情景。'
]
function overview(){
 return page(-1,`${crumb()}<h1>技术路线</h1><p class="lead">六个环节，${workflow.flat().length} 个步骤。点击环节查看操作，点击箭头查看下一环节怎样使用前一步的结果。</p>
 <ol class="sequence" aria-label="研究顺序">${chapters.map((c,i)=>`<li>
 <a class="stage-link" href="#step/${i+1}"><b>${no(i)}</b><strong>${c[0]}</strong><span>${workflow[i].length} 步</span>${status(i)}${arrow}</a>
 ${i<handoffs.length?`<a class="handoff" href="#${stepURL(i+1,0)}"><span>${arrow}</span>${handoffs[i]}</a>`:''}
 </li>`).join('')}</ol>
 ${chapters.map((c,i)=>`<section class="part"><h2>${no(i)}　${chapter(i)} ${status(i)}</h2>${flow(i)}${procedureIndex(i)}${goto('step/'+(i+1),'完整阅读 · '+workflow[i].length+' 步')}</section>`).join('')}`)
}
const classTable=()=>table(['一级分类','一级码','二级分类','二级码','TPLUCD 原码'],data.codes.map(([a,b,c,d,e])=>[b,a,term(d),c,e]))
let workedPeriod=18
function calculation(k){
 const [a,b,keep,loss,gain,net]=data.periods[k],m=data.m1[k],n=data.m2[k]
 const row=3+k*8,sub=3+k*13,r=k+2
 const [lr,gr,nr]=data.rates[k],start=data.land[a-2000][0],end=data.land[b-2000][0]
 return `<p>先打开「一级转移矩阵」，找到 ${a}—${b} 年。沿第 ${row} 行看期初湿地去了哪里，沿 B 列看期末湿地从哪里来。</p>
 ${table(['面积项','一级矩阵取数','结果 / km²','增减表'],[
 ['期初','G'+row,num(m[0][5],6),'E'+r],['期末','B'+(row+5),num(m[5][0],6),'F'+r],['保持','B'+row,num(keep,6),'G'+r],
 ['损失',`G${row} − B${row}`,num(loss,6),'H'+r],['新增',`B${row+5} − B${row}`,num(gain,6),'I'+r],['净变化',`B${row+5} − G${row}`,num(net,6),'J'+r]
 ])}
 <p>再查「二级转移矩阵」B${sub} 至 C${sub+1}。把下面四个数相加，就能核对上表的保持面积。</p>
 ${table(['期初 / 期末','水体 / km²','湿地类 / km²'],['水体','湿地类'].map((t,j)=>[t,num(n[j][0],6),num(n[j][1],6)]))}
 <p>水体与湿地类互转合计 <strong>${num(n[0][1]+n[1][0],6)} km²</strong>，这部分在一级仍是湿地。</p>
 <p>「一级损失与新增」第 ${r} 行的损失率为 ${num(100*lr,3)}%，新增率为 ${num(100*gr,3)}%。净变化率为 ${num(100*nr,3)}%。</p><p>按「一级面积」B${b-1998} 减 B${a-1998}，再除以期初面积和 ${b-a} 年。复算的年均动态度为 <strong>${num((end-start)/start*100/(b-a),4)}% / 年</strong>，可对照「一级年均动态度」D${r}。</p>
 <small>面积及变化率取自项目表。子类互转合计、年均动态度由网页按原值复算。面积显示六位小数。</small>
 <div class="twolinks">${goto('matrix/'+k+'/0','查一级原表') }${goto('matrix/'+k+'/1','查二级原表')}</div>`
}
function supplement(i,j){
 if(i===0&&j===3)return classTable()
 if(i===1&&j===2)return `<div class="worked"><div class="row"><h3>跟着原表算一次</h3><select id="workedPeriod" aria-label="切换算例时段">${options(data.periods.map(([a,b])=>a+' — '+b+' 年'),workedPeriod)}</select></div><div id="calculation" aria-live="polite">${calculation(workedPeriod)}</div></div>`
 if(i===2&&j===6){
 const pair=[18,19],delta=a=>a[1]-a[0]
 const read=(label,a,d)=>[label,...a.map(v=>num(v,d)),(delta(a)>0?'+':'')+num(delta(a),d)]
 return `<div class="worked"><h3>同样两年，为什么最大斑块增幅更大？</h3>
 ${table(['八邻域','2018 年','2019 年','变化量'],[
 read('湿地总面积 / km²',pair.map(t=>data.land[t][0]),2),
 read('最大斑块 / km²',pair.map(t=>data.max[8][t]),2),
 read('NP / 个',pair.map(t=>data.metrics[8][t][0]),0),
 read('LPI / %',pair.map(t=>data.metrics[8][t][1]),4)])}
 <small>前两列取自项目表，网页用原值计算差值。LPI 的变化量以百分点计。</small>
 <p>原来单独计数的西侧湿地，重连后也计入最大斑块。这个变化会放大最大斑块的增幅，而全县面积只统计实际转入与转出。</p>
 <div class="twolinks">${goto('step/2/3','回看增减算法')}${goto('atlas/2019/2/8','在地图上看 LPI')}</div></div>`
 }
 if(i===2&&j===7)return goto('event','专题 · 2015 年分离与 2019 年重连')
 if(i===3&&j===1)return `<details class="moretext"><summary>查阅 22 项候选因子和各自的用法</summary>${table(['因子','简写或类别','含义'],factors.map(([n,a,d])=>[term(n),a,d]),'factors')}</details>`
 return ''
}
function procedure(i,j,[name,input,tool,why,steps,result,next,source]){
 const plan=planned(i,j)
 return `<section class="procedure" id="op-${j+1}">
 <div class="row"><a class="opnum" href="#${stepURL(i,j)}">${no(i)} · ${no(j)}　${plan?'方案':i===3?'已核查':chapters[i][1]}</a><a href="#step/${i+1}">本节目录 ↑</a></div>
 <h2>${name}</h2>
 <dl><dt>输入与位置</dt><dd>${link(input)}</dd><dt>${plan?'可用工具':'软件与工具'}</dt><dd>${link(tool)}</dd></dl>
 <h3>原理</h3><p>${link(why)}</p>
 <h3>${plan?'拟处理过程':'处理过程'}</h3><ol>${steps.split('~').map(s=>`<li>${link(s)}</li>`).join('')}</ol>
 <div class="outcome"><strong>${plan?'预计产出':'得到什么'}</strong><p>${link(result)}</p><strong>下一步怎么用</strong><p>${link(next)}</p></div>
 ${sourceLine(source)}${supplement(i,j)}
 ${j===workflow[i].length-1&&i<handoffs.length?goto(stepURL(i+1,0),'下一环节　'+no(i+1)+'　'+chapters[i+1][0]):''}</section>`
}
const changeFile='湿地时空变化 / 若尔盖县2000—2020年两级分类与湿地变化.xlsx'
const folders=[
 [['年度原图','原始数据 / 分析线 / 湿地分布 / Zenodo-TPLUCD青藏高原土地覆盖（2000-2020）'],['对照资料','湿地时空变化 / 数据源对照'],['两级分类','湿地时空变化 / 湿地主体-TPLUCD'],['核验用表',changeFile],['分类脚本','A-代码 / 湿地时空变化 / 01-两级分类.py']],
 [['正式表',changeFile],['变化图','湿地时空变化 / 损失与新增'],['出图用表','湿地时空变化 / 出图数据 / 若尔盖县湿地时空变化作图数据.xlsx'],['处理脚本','A-代码 / 湿地时空变化 / 01 至 03、06 至 08 号文件']],
 [['核验面积',changeFile],['景观格局表','景观格局分析 / 2000—2020年若尔盖县景观格局.xlsx'],['趋势与分解','景观格局分析 / 趋势与连通位置 / 趋势与阶段分解.xlsx'],['连接试验','景观格局分析 / 出图数据 / 05-分离与重连作图数据.xlsx'],['处理脚本','A-代码 / 景观格局分析 / 运行-逐年景观格局.py 及各指标脚本']],
 [['核查用表','湿地时空变化 / 湿地与驱动因子核查.xlsx'],['核查脚本','A-代码 / 湿地时空变化 / 04-因子核查.py、05-生成核查表.mjs'],['方案资料','数据整理.xlsx · 分析线']]
]
function locations(i){
 if(!folders[i])return ''
 return `<details class="locations"><summary>在项目里找原图、脚本与工作表</summary>
 <p>下列路径从「二次处理（2）」开始。${i===0?'年度原图从同级「原始数据」开始。':i===3?'方案资料位于项目文档目录。':''}</p>${folders[i].map(([a,b])=>`<div class="record"><strong>${a}</strong><span>${b}</span></div>`).join('')}</details>`
}
function termSteps(k,i){
 const hits=workflow[i].map((row,j)=>row.slice(0,7).join('').includes(k)?goto(stepURL(i,j),row[0]):'').filter(Boolean)
 return hits.length?`<div class="termsteps">${hits.slice(0,3).join('')}</div>`:''
}
function stage(i){
 const c=chapters[i]
 return page(i,`${crumb()}<div class="kicker">研究环节　${no(i)} / 06　${status(i)}</div><h1>${c[0]}</h1><p class="lead">${c[2]}</p>
 ${i>=4?'<p class="plan">以下为路线方案。当前两级分类尚无这一环节的结果表，早期三分类成果见<a href="#archive">旧版研究记录</a>。</p>':i===3?'<p class="plan">前两步已有资料核查表。后三步为格网配对和驱动分析方案。</p>':''}
 ${procedureIndex(i)}
 <div class="trail"><b>从哪里来</b><span>${link(c[3])}</span><b>结果用途</b><span>${link(c[6])}</span></div>
 ${locations(i)}${workflow[i].map((step,j)=>procedure(i,j,step)).join('')}
 <details class="moretext"><summary>${i<3?'研究结果解读':'本节要点回顾'}</summary>${[8,10,12].map(j=>`<h3>${c[j]}</h3><p>${link(c[j+1])}</p>`).join('')}</details>
 ${i<3?goto('atlas','逐年对照地图和六项指标'):goto('archive','旧版研究记录 · 三分类回测与放牧情景')}
 <h2>本节术语</h2>${list(keys.filter(k=>terms[k].i===i&&!factors.some(a=>a[0]===k)))}
 ${sourceLine(notes[i])}<div class="row pager">${i?chapter(i-1,'← '+short[i-1]):'<a href="#overview">← 完整路线</a>'}${i<5?chapter(i+1,short[i+1]+' →'):'<a href="#home">回到首页 →</a>'}</div>`)
}
function entry(k){
 const {i,desc,example,tool,alias}=terms[k],c=chapters[i]
 const m=['NP','LPI','MPS','COHESION','CONTAG','SHDI'].indexOf(k)
 const related=keys.filter(a=>a!==k&&[desc,example,tool].join('').includes(a))
 return page(i,`${crumb(chapter(i))}<div class="kicker">术语索引　/　${short[i]}</div><h1>${k}</h1>${alias?`<small>${alias}</small>`:''}<p class="lead">${link(desc,k)}</p><h2>${['PyTorch','xarray'].includes(k)?'可选用法，未确认项目采用':i>=4&&!['面积误差','总体精度','Kappa'].includes(k)?'技术路线中的用途':i>=4?'旧版三分类回测':'在若尔盖怎么看'}</h2><p>${link(example,k)}</p>${k==='网格对齐'?gridEvidence():''}
 ${m>=0?chart(data.metrics[8].map(a=>a[m]),20,digits[m+1],m+1)+goto('atlas/2020/'+(m+1),'逐年比较'+k+' · 八邻域与四邻域'):''}
 <h2>${i>=3?'可选操作方法':'操作说明'}</h2><p>${link(tool,k)}</p>
 <h2>在技术路线中的位置</h2><p>${chapter(i)}　${link(c[6],k)}</p>${termSteps(k,i)}
 ${i===2?goto('event','查看分离与重连专题'):i===1||classNames[1].includes(k)?goto('matrix','查询地类转移矩阵'):goto('step/'+(i+1),'回到'+c[0])}
 <h2>相关术语</h2>${list([...new Set([...related,...c[7].split('|')])].filter(a=>a!==k).slice(0,8))}${sourceLine(termSource(k,i))}`)
}
function termsPage(){return `<div class="wrap book"><h1>术语索引</h1><input type="search" id="filter" placeholder="搜索 ${keys.length} 个术语和 6 个研究环节，例如 LPI、放牧、景观格局…" aria-label="筛选术语"><div id="dictionary">${dictionary('')}</div></div>`}
function matches(k,q){return [k,terms[k].alias,terms[k].desc].join(' ').toLowerCase().includes(q)}
function dictionary(q){return chapters.map((c,i)=>{let a=keys.filter(k=>terms[k].i===i&&(matches(k,q)||c[0].includes(q)));return a.length?`<h2>${chapter(i,no(i)+'　'+c[0]+' ↗')}</h2>${list(a)}`:''}).join('')||'<p>没有匹配的术语，请试试中文名称或英文缩写。</p>'}
const labels=['湿地面积','NP','LPI','MPS','COHESION','CONTAG','SHDI'],units=['km²','个','%','km²','%','%',''],digits=[2,0,4,6,4,4,5]
let year=2020,metric=0,hood=8,period=24,level=0,eventYear=2019
const options=(a,n)=>a.map((v,i)=>`<option value="${i}" ${n===i?'selected':''}>${v}</option>`).join('')
const switcher=(a,n,key)=>`<div class="switch">${a.map(([id,v])=>`<button data-${key}="${id}" aria-pressed="${n===id}">${v}</button>`).join('')}</div>`
function eventPage(){
 const ix=eventYear-2014, a=data.local[eventYear-2000]
 return page(2,`${crumb(chapter(2))}<h1>两片湿地怎样重新相连</h1><p class="lead">2015 年，旧通路在 A 处断开。四年后，连接出现在东偏北 371.76 m 的 N 点。两次变化发生在不同的格子上。</p>
 ${switcher(Array.from({length:7},(_,i)=>[2014+i,2014+i]),eventYear,'event')}
 <div class="gridmap">${a.map((r,y)=>r.split('').map((v,x)=>{const name=x===7&&y===9?'A':x===22&&y===6?'1':x===21&&y===5?'2':'';return `<i class="v${v} ${name?'focus':''}" title="${name} ${v==='1'?'湿地':'其他地类'}">${name}</i>`}).join('')).join('')}</div>
 <div class="legend"><i></i>一级湿地 <i style="background:#cfdeeb"></i>其他地类　 1、2 为 N1、N2</div>
 <h2>${eventYear} 年 · 八邻域下${data.events[ix+2][1]?'相连':'分开'}</h2>
 <p>${['只把 A 改成非湿地，全县湿地面积仅少约 0.000619 km²，最大斑块却会少 213.16 km²。','A 从湿地类转为高寒草甸。只补 A 无法接通，最少需要补回三格。','N1 和 N2 已同时被分为湿地，但外围仍有缺口。','补回旧线的四个候选格也无法接通两片主体。','旧线与新线周围 100 m 的湿地占比都降到这七年最低。只补 N1 与 N2 仍无法接通。','N1 从高寒草甸转入湿地类，N2 从耕地转入湿地类。两格只在角点接触，撤回任一格，最大斑块都会缩小约 234.43 km²。','即使同时屏蔽旧线四格与新线两格，两片主体依然相连，出现了其他走法。'][ix]}</p>
 <p class="source">窗口为项目分类图第 1905—1920 行、第 1792—1821 列，北向上。连通状态按全县范围计算。四邻域下这七年均分开。</p>
 ${table(['年份','八邻域最大斑块 km²','A 周围湿地 %','N 周围湿地 %'],data.events.slice(2).map((r,j)=>[r[0],num(data.max[8][j+14]),num(r[3]),num(r[4])]))}
 <p>以 A 格心、N 共角点为圆心，100 m 内分别纳入 49 格、52 格。两片主体用 2018 年东侧第一大、西侧第三大斑块的范围逐年匹配。</p>
 ${sourceLine('逐年指标与阶段变化 · 逐年原值 I16 至 I22。分离与重连作图数据 · 分离点A湿地占比、重连角点N湿地占比，均取 B4 至 B10。')}
 <h2>换一条连接规则会怎样</h2><p>${link('换格试验显示，2019 年最短通路至少经过五个新增格，只有 N1 和 N2 各自不可绕开。在 N 周围 25 m 内禁止对角跨越，两片主体便分开。把投影网格还原到原始行列后再算，两次事件的判断保持一致。')}</p>
 <h2>有连接，就有水流过吗？</h2><p>${link('Landsat 8 在旧线 A 附近多次观测到开敞水面。2019 年 8 月 9 日，N 周围 100 m 的 34 个有效格中，没有一格通过 MNDWI 与 NDVI 联合判水。JRC 的月记录也没有在当年 N1、N2 判到明水。这里能确认的是分类图的结构连通性，水流是否穿过还要查窄沟、涵管和水位。')}</p>
 <p>站点的年降水从 2018 年 792 mm 升至次年 819 mm，同期 5—9 月降水却从 641 mm 变为 640 mm。下一步要把水分背景和地形、植被、放牧放在一起比较。</p>
 ${sourceLine('分离与重连作图数据 · 历年连通与重叠、原图与换格试验、两处跨年置换、旧线组合对照、位置与距离、同点产品对照。另见角点通行限制、局部多尺度统计和站点与县域水分逐年对照。')}
 ${list(['换格试验','水文连通核查','Sentinel-2','NDMI','NDWI','JRC','Sen 斜率'])}${goto('step/4','进入驱动因素分析')}`)
}
function archive(){return page(-1,crumb()+'<h1>旧版研究记录</h1><p class="lead">2026 年 9 月的工作以 TPDC 三分类为基础，已经做过驱动分析、2020 年回测和 2030 年放牧情景试算。这里保留当时的问题和结果，方便理解新一轮研究为何要重新验证。</p><h2>两版从哪里分开</h2>'+table(['项目','旧版试算','当前主线'],[['主体','TPDC 三分类','TPLUCD 两级分类'],['湿地组成','水体与沼泽','水体与湿地类'],['县域面积 km²','10,358.00','10,331.06'],['2020 年湿地 km²','2,675.78','2,152.56']])+'<p>两版的分类来源、有效范围和面积算法同时改变。表中同一年两列面积的差值反映了口径差异。</p><h2>四个因子的探索</h2><p>'+link('旧版地理探测器以收缩像元占格网有效像元的比例为响应变量。全样本下，年平均气温、放牧强度、NDVI 趋势、年降水量的 q 依次为 0.0749、0.0258、0.0233 和 0.0015。当前方案扩大到 22 项候选因子，并将新增和损失分开。')+'</p><h2>用 2015 年以前及当年的样本预测 2020 年</h2><p>'+link('每个目标像元读取此前连续六年 3 × 3 窗口的分类和同期四项环境因子。CNN-LSTM 用两层卷积读空间邻域，96 个隐藏单元的时序层读年份，再输出三类概率。自 2015 年滚动外推五步，旧版总体精度为 92.02%，Kappa 为 0.7990。')+'</p><h2>两组放牧条件下的 2030 年试算</h2><p>基准组沿用 2000—2020 年逐像元趋势外推。约束组把放牧强度最高四分之一地区的未来强度压到全域中位数，两组都从 2020 年滚动十步。</p>'+table(['旧版情景','水体 km²','沼泽 km²','湿地合计 km²'],[['自然放牧','136.10','2,775.47','2,911.56'],['放牧约束','135.51','2,775.91','2,911.41']])+'<p>按原表合计，约束组的湿地合计略低于自然放牧组。分开看，约束组的水体面积较小，沼泽面积较大。各列独立舍入。</p><p class="source">依据　旧版 CNN-LSTM 预测数据说明及论文统计表 4、9、10、11、12</p>'+goto('step/5','回到当前验证方案'))}
const dialog=$('dialog')
function search(q){
 const items=[...chapters.map((c,i)=>[c[0],'step/'+(i+1),'研究环节',c.join('')]),['旧版研究记录','archive','历史试算','2020 2030 旧版'],['分离与重连专题','event','研究专题','2015 2019 水文连通'],['逐年图集','atlas','研究数据','地图'],['地类转移矩阵','matrix','研究数据','转入 转出'],...workflow.flatMap((group,i)=>group.map((step,j)=>[step[0],stepURL(i,j),short[i]+' · '+no(j),step.slice(1).join(' ')])),...keys.map(k=>[k,'term/'+encodeURIComponent(k),short[terms[k].i],Object.values(terms[k]).join(' ')])]
 const found=items.filter(r=>(r[0]+r[3]).toLowerCase().includes(q)).sort((a,b)=>Number(b[0].toLowerCase().includes(q))-Number(a[0].toLowerCase().includes(q)))
 $('#results').innerHTML=found.map(([name,to,part])=>`<a href="#${to}">${name}<small>${part} ↗</small></a>`).join('')||'<p>没有找到匹配内容</p>'
}
$('#search').onclick=()=>{dialog.showModal();$('#query').value='';search('');$('#query').focus()}
dialog.onclick=e=>{if(e.target.closest('a')||e.target===dialog)dialog.close()}
$('#query').oninput=e=>search(e.target.value.toLowerCase().trim())
document.onkeydown=e=>{if(e.key==='/'&&!dialog.open&&e.target.tagName!=='INPUT'){e.preventDefault();$('#search').click()}else if(dialog.open&&e.key==='Enter'&&e.target===$('#query'))$('#results a')?.click()}
const path=()=>location.hash.slice(1).split('/')
function render(reset=true){
 const [mode,id,m,h]=path()
 let key;try{key=decodeURIComponent(id)}catch{}
 let focus='#home',html
 if(mode==='step'&&/^[1-6]$/.test(id)){html=stage(+id-1);focus='#overview'}
 else if(mode==='term'&&keys.includes(key)){html=entry(key);focus='#terms'}
 else if(mode==='atlas'){
  if(reset){year=/^20(0\d|1\d|20)$/.test(id)?+id:2020;metric=/^[0-6]$/.test(m)?+m:0;hood=h==='4'?4:8}
  html=atlas();focus='#atlas'
 }else if(mode==='terms'){html=termsPage();focus='#terms'}
 else if(mode==='matrix'){
  if(reset&&data.periods[+id]&&Number.isInteger(+id)){period=+id;level=m==='1'?1:0}
  html=matrix();focus='#matrix'
 }
 else if(mode==='archive')html=archive()
 else if(mode==='sources'){html=sources();focus='#sources'}
 else if(mode==='event'){html=eventPage();focus='#overview'}
 else if(mode==='overview'){html=overview();focus='#overview'}
 else{
 if(reset){year=/^20(0\d|1\d|20)$/.test(id)?+id:2020;metric=/^[0-6]$/.test(m)?+m:0;hood=8}
 html=home();if(mode==='route')focus='#overview'}
 app.innerHTML=html
 document.querySelectorAll('nav a').forEach(a=>a.classList.toggle('active',a.hash===focus))
 document.title=($('h1')?.textContent||'研究')+' · 若尔盖湿地'
 if(reset)positionPage()
}
function positionPage(){
 const [mode,,m]=path()
 const target=mode==='route'?$('#route'):mode==='step'&&/^[1-9]$/.test(m)?$('#op-'+m):null
 if(target)target.scrollIntoView()
 else window.scrollTo(0,0)
}
function refresh(){
 if(path()[0]==='matrix')history.replaceState(null,'','#matrix/'+period+'/'+level)
 if(document.querySelector('.county'))history.replaceState(null,'',`#${path()[0]==='atlas'?'atlas':'home'}/${year}/${metric}/${hood}`)
 render(false)
}
app.onclick=e=>{
 const a=e.target.closest('[data-point],button')
 if(!a)return
 const d=a.dataset
 if(d.relief!==undefined){
  relief=!relief
  $('.geo').classList.toggle('relief',relief)
  a.setAttribute('aria-pressed',String(relief))
  return
 }
 if(d.cell){
 const [r,c]=d.cell.split('-').map(Number), names=classNames[level], col=String.fromCharCode(66+c),row=3+period*(names.length+3)+r
 $('#cell').textContent=(names[r]||'期末合计')+' → '+(names[c]||'期初合计')+'　'+col+row+' = '+(level?data.m2:data.m1)[period][r][c]+' km²'
 return
 }
 if(d.point!==undefined){
 e.preventDefault()
 if(!document.querySelector('.county')){const idx=labels.indexOf($('h1').textContent);location.hash='atlas/'+(2000+Number(d.point))+'/'+(idx>0?idx:2);return}
 year=2000+Number(d.point)
 }
 if(d.year)year=+d.year
 if(d.metric)metric=+d.metric
 if(d.hood)hood=+d.hood
 if(d.event)eventYear=+d.event
 if(d.level)level=+d.level
 refresh()
}
app.oninput=e=>{
 if(e.target.id==='filter')$('#dictionary').innerHTML=dictionary(e.target.value.toLowerCase().trim())
 if(e.target.id==='year'){
 year=+e.target.value
 const tmp=document.createElement('div')
 tmp.innerHTML=path()[0]==='atlas'?atlas():home()
 for(const name of ['.county','.numbers','.intro'])if($(name))$(name).replaceWith(tmp.querySelector(name))
 e.target.style.setProperty('--pos',(year-2000)*5+'%')
 }
}
app.onchange=e=>{
 if(e.target.id==='workedPeriod'){workedPeriod=+e.target.value;$('#calculation').innerHTML=calculation(workedPeriod)}
 if(e.target.id==='pick'){metric=+e.target.value;refresh();$('#pick').focus({preventScroll:true})}
 if(e.target.id==='period'){period=+e.target.value;refresh();$('#period').focus({preventScroll:true})}
 if(e.target.id==='year'){refresh();$('#year').focus({preventScroll:true})}
}
window.onhashchange=()=>render()
document.addEventListener('click',e=>{let a=e.target.closest('a');if(a&&a.hash&&a.hash===location.hash&&!e.defaultPrevented){positionPage()}})
render()
function gridEvidence(){
 return `<h2>同一地点，两种网格</h2>
 <p>以 2019 年旧断点 A 为例。发布方将 TPLUCD 标为 30 m 级产品。源图用经纬度划格，项目把分类用最近邻方式重采样到统一的县域投影网格。</p>
 ${table(['A 点所在格','TPLUCD 源图','项目县域图'],[
 ['坐标系','EPSG:4326','EPSG:3857'],
 ['坐标步长（绝对值）','约 0.000269495°','30 m'],
 ['东西宽度（约）','24.93 m','24.93 m'],
 ['南北长度（约）','29.89 m','24.81 m'],
 ['椭球面面积（约）','745.20 m²','618.60 m²']
 ])}
 <p class="source">网站复算 · 以 A 的县域格心定位对应源格。宽和长分别取两组对边中点间的椭球距离，面积由四角坐标计算。数字只代表这里的两个格子。</p>
 <h2>为什么有 969 对重复行</h2>
 <p>县域图在南北方向采样更密。把 5,778 行的格心映回源图，对应 4,809 个不同的源行。相邻两行有时会取到同一行源数据。增加的行数没有增加独立观测。</p>
 <p>项目核查了 2014、2015、2018、2019、2020 年。去掉重复行后，四邻域、八邻域下两片主体的连接状态均与对应的项目图一致。</p>
 <p class="source"><a href="https://doi.org/10.5281/zenodo.13989241">TPLUCD 发布记录 ↗</a>　<a href="https://proj.org/en/stable/operations/projections/webmerc.html">Web Mercator 投影说明 ↗</a></p>`
}
