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
function route(){return `<section class="wrap roadmap" id="route"><div class="row"><h2>技术路线</h2><a href="#overview" class="more">查看完整路线 ${arrow}</a></div>
<div class="track">${short.map((n,i)=>`<a class="node n${i}" href="#step/${i+1}"><span>${svg(icons[i])}</span><b>${n}</b>${status(i)}</a>`).join('')}</div>
<div class="spot"><div><div class="kicker">研究进展　/　03</div><h2>${chapter(2)}</h2><p>2019 年，湿地面积增加了 143.32 km²，最大斑块却扩大了约 325 km²。为什么一片湿地的增幅超过了全县的净增量？</p><a class="more" href="#event">追踪两片湿地的分离与重连 ${arrow}</a></div>
<div class="preview"><div class="row"><strong>最大斑块指数 · LPI</strong><small>八邻域　%</small></div>${chart(data.metrics[8].map(a=>a[1]),19,2)}</div></div></section>`}
function home(){return `<section class="hero"><div class="wrap"><div class="kicker">四川 · 阿坝　 /　 2000 — 2020</div><h1>若尔盖县湿地研究</h1><p>沿着 21 年的土地覆盖图，追踪湿地的增减、<br>斑块的分离与重连，探究格局变化的驱动因素。</p><div class="ctas"><a class="btn" href="#route">浏览技术路线 ${arrow}</a><a class="btn light" href="#atlas">${svg('<path d="m3 7 9-3 8 3 9-3v21l-9 3-8-3-9 3zM12 4v21m8-18v21"/>')}逐年图集</a></div></div></section>${route()}`}
const crumb=(s='')=>`<div class="crumb"><a href="#home">项目概览</a>　/　<a href="#overview">技术路线</a>${s?'　/　'+s:''}</div>`
function side(i){return `<aside><a href="#overview">技术路线</a>${chapters.map((c,j)=>chapter(j,`<span class="${j===i?'current':''}">${no(j)}　${c[0]}</span>`)).join('')}<hr><a href="#event">分离与重连专题</a><a href="#archive">旧版研究记录</a><a href="#matrix">地类转移矩阵</a><a href="#atlas">逐年图集</a><a href="#terms">术语索引</a></aside>`}
const page=(i,s)=>`<div class="wrap layout">${side(i)}<article>${s}</article></div>`
const table=(heads,rows)=>`<div class="scroll"><table><thead><tr>${heads.map(n=>`<th>${n}</th>`).join('')}</tr></thead><tbody>${rows.map(r=>`<tr>${r.map(v=>`<td>${v}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`
const goto=(to,title)=>`<a class="go" href="#${to}">${title} ${arrow}</a>`
function overview(){return page(-1,crumb()+'<h1>技术路线</h1><p class="lead">先确定哪些格子属于湿地，再从同一套年度图分别读出面积变化和空间连接。两条线在驱动因素分析中汇合。</p>'+chapters.map((c,i)=>`<section class="part"><h2>${no(i)}　${chapter(i)} ${status(i)}</h2>${flow(i)}${goto('step/'+(i+1),'展开'+c[0])}</section>`).join(''))}
const classTable=()=>table(['一级分类','二级分类','TPLUCD 原码'],classNames[0].map((n,i)=>[i+1+' '+n,(i+1)+'1 '+classNames[1][2*i]+'　'+(i+1)+'2 '+classNames[1][2*i+1],['6、9','5、4','2、3','1、8','7、10'][i]]))
function stage(i){
 const c=chapters[i]
 const extra=[classTable,()=>goto('matrix','查看 25 个时段的转移矩阵'),()=>goto('event','专题 · 2015 年分离与 2019 年重连'),()=>'<h2>22 项候选因子</h2>'+table(['因子','简写或类别','含义'],factors.map(([n,a,d])=>[term(n),a,d])),()=>'',()=> ''][i]()
 return page(i,`${crumb()}<div class="kicker">研究环节　${no(i)} / 06　${status(i)}</div><h1>${c[0]}</h1><p class="lead">${c[2]}</p>${flow(i)}${list(c[7].split('|'))}
 ${[8,10,12].map(j=>`<h2>${c[j]}</h2><p>${link(c[j+1])}</p>${j===(i===0?10:12)?extra:''}`).join('')}
 ${i<3?goto('atlas','逐年对照地图和六项指标'):goto('archive','旧版研究记录 · 三分类回测与放牧情景')}
 <h2>本节术语</h2>${list(keys.filter(k=>terms[k].i===i&&!factors.some(a=>a[0]===k)))}
 <p class="source">依据　${c[14]}</p><div class="row pager">${i?chapter(i-1,'← '+short[i-1]):'<a href="#overview">← 完整路线</a>'}${i<5?chapter(i+1,short[i+1]+' →'):'<a href="#home">回到首页 →</a>'}</div>`)
}
function entry(k){
 const {i,desc,example,tool,alias}=terms[k],c=chapters[i]
 const m=['NP','LPI','MPS','COHESION','CONTAG','SHDI'].indexOf(k)
 const related=keys.filter(a=>a!==k&&[desc,example,tool].join('').includes(a))
 return page(i,`${crumb(chapter(i))}<div class="kicker">术语索引　/　${short[i]}</div><h1>${k}</h1>${alias?`<small>${alias}</small>`:''}<p class="lead">${link(desc,k)}</p><h2>在若尔盖怎么看</h2><p>${link(example,k)}</p>
 ${m>=0?chart(data.metrics[8].map(a=>a[m]),20,digits[m+1],m+1)+goto('atlas/2020/'+(m+1),'逐年比较'+k+' · 八邻域与四邻域'):''}
 <h2>软件与操作</h2><p>${link(tool,k)}</p>
 <h2>在技术路线中的位置</h2><p>${chapter(i)}　${link(c[6],k)}</p>
 ${i===2?goto('event','查看分离与重连专题'):i===1||classNames[1].includes(k)?goto('matrix','查询地类转移矩阵'):goto('step/'+(i+1),'回到'+c[0])}
 <h2>相关术语</h2>${list([...new Set([...related,...c[7].split('|')])].filter(a=>a!==k).slice(0,8))}<p class="source">依据　${c[14]}</p>`)
}
function termsPage(){return `<div class="wrap book"><h1>术语索引</h1><input type="search" id="filter" placeholder="搜索 ${keys.length} 个术语和 6 个研究环节，例如 LPI、放牧、景观格局…" aria-label="筛选术语"><div id="dictionary">${dictionary('')}</div></div>`}
function matches(k,q){return [k,terms[k].alias,terms[k].desc].join(' ').toLowerCase().includes(q)}
function dictionary(q){return chapters.map((c,i)=>{let a=keys.filter(k=>terms[k].i===i&&(matches(k,q)||c[0].includes(q)));return a.length?`<h2>${chapter(i,no(i)+'　'+c[0]+' ↗')}</h2>${list(a)}`:''}).join('')||'<p>没有匹配的术语，请试试中文名称或英文缩写。</p>'}
const labels=['湿地面积','NP','LPI','MPS','COHESION','CONTAG','SHDI'],units=['km²','个','%','km²','%','%',''],digits=[2,0,4,6,4,4,5]
function chart(a,sel,d,idx=2){
 const min=Math.min(...a),max=Math.max(...a),y=i=>145-122*(a[i]-min)/(max-min),x=i=>66+i*20,points=a.map((_,i)=>x(i)+','+y(i)).join(' ')
 return `<svg viewBox="0 0 490 179" class="plot" role="img" aria-label="2000 至 2020 年趋势图"><defs><linearGradient id="fade" x2="0" y2="1"><stop stop-color="#96bfaa" stop-opacity=".55"/><stop offset="1" stop-color="#a5ccba" stop-opacity=".06"/></linearGradient></defs>
 ${[0,1,2].map(i=>`<path d="M66 ${23+61*i}h400" stroke="#d4ded6" stroke-dasharray="4 4"/><text text-anchor="end" x="57" y="${27+i*61}">${num(max-(max-min)*i/2,Math.min(d,4))}</text>`).join('')}
 <polygon points="66,150 ${points} 466,150" fill="url(#fade)"/><polyline points="${points}" fill="none" stroke="#23634d" stroke-width="2.4"/>
 ${a.map((v,i)=>`<a href="#atlas/${2000+i}/${idx}/${idx===metric&&path()[0]==='atlas'?hood:8}" data-point="${i}" aria-label="${2000+i}年 ${num(v,d)}"><title>${2000+i} 年 · ${num(v,d)}</title><circle cx="${x(i)}" cy="${y(i)}" r="${sel===i?5:2.9}" fill="${sel===i?'#c87c3c':'#29654f'}"/><rect x="${x(i)-9}" y="15" width="18" height="139" fill="transparent"/></a>${i%5===0?`<text x="${x(i)}" y="173" text-anchor="middle">${2000+i}</text>`:''}`).join('')}</svg>`
}
let year=2020,metric=0,hood=8,period=24,level=0,eventYear=2019
const options=(a,n)=>a.map((v,i)=>`<option value="${i}" ${n===i?'selected':''}>${v}</option>`).join('')
const switcher=(a,n,key)=>`<div class="switch">${a.map(([id,v])=>`<button data-${key}="${id}" aria-pressed="${n===id}">${v}</button>`).join('')}</div>`
function atlas(){
 let i=year-2000,series=data.land.map((a,j)=>[a[0],...data.metrics[hood][j]]),v=series[i]
 return `<div class="wrap book"><div class="row"><h1>逐年图集</h1><a class="more" href="#matrix">转移矩阵 ${arrow}</a></div>
 <div class="atlas"><div class="map"><img src="assets/${year}.webp" alt="${year} 年若尔盖县湿地分布图"><b>${year}</b><div class="legend"><i></i>湿地类 <i></i>水体 <i></i>其他地类</div></div>
 <div class="numbers"><div class="row"><b>若尔盖县 · ${year} 年</b>${switcher([[8,'八邻域'],[4,'四邻域']],hood,'hood')}</div>
 <div class="figures">${v.map((n,j)=>`<button data-metric="${j}" aria-pressed="${j===metric}"><small>${labels[j]}</small><b>${num(n,digits[j])} ${units[j]}</b></button>`).join('')}</div>
 <div class="row"><b>${metric?term(labels[metric]):'一级湿地面积'} · ${units[metric]||'无量纲'}</b><small>${metric>=5?'全县五类':'湿地整体'}</small></div>
 ${chart(series.map(r=>r[metric]),i,digits[metric],metric)}
 <div class="row slider"><button data-year="${year-1}" ${year===2000?'disabled':''} aria-label="上一年">←</button><input id="year" type="range" min="2000" max="2020" value="${year}" aria-label="地图年份"><button data-year="${year+1}" ${year===2020?'disabled':''} aria-label="下一年">→</button></div></div></div>
 <p class="source">地图按 6 × 6 格汇总显示，数值取自原分辨率统计。切换邻域只改变斑块划分，地类分布保持不变。点选指标或曲线可切换年份与读数。</p>
 <h2>${year} 年土地组成</h2>${table(['一级地类','面积 km²','子类一','面积 km²','子类二','面积 km²'],data.land[i].map((x,j)=>[classNames[0][j],num(x),classNames[1][j*2],num(data.sub[i][j*2]),classNames[1][j*2+1],num(data.sub[i][j*2+1])]))}
 ${goto('event','在局部格网上看分离与重连')}</div>`
}
function matrix(){
 const [a,b,c,d,e,f]=data.periods[period],heads=classNames[level],arr=(level?data.m2:data.m1)[period]
 return `<div class="wrap book">${crumb(chapter(1))}<h1>地类转移矩阵</h1><div class="row tools"><select id="period" aria-label="选择时段">${options(data.periods.map(([a,b])=>a+' — '+b+' 年'),period)}</select>${switcher([[0,'一级五类'],[1,'二级十类']],level,'level')}</div>
 <p>从左侧期初地类出发，沿行找上方期末地类。着色的对角线表示保持，单位为 km²。</p>
 ${table(['期初 ↘ 期末',...heads,'期初合计'],[...arr.map((r,i)=>[heads[i],...r.map((v,j)=>i===j?`<mark>${num(v,3)}</mark>`:num(v,3)),num(r.reduce((a,b)=>a+b),3)]),['期末合计',...heads.map((_,j)=>num(arr.reduce((s,r)=>s+r[j],0),3)),'10,331.056']])}
 <h2>${a}—${b} 年的一级湿地</h2><p>两端保持 ${num(c)} km²，损失 ${num(d)} km²，新增 ${num(e)} km²，净${f>0?'增':'减'} ${num(Math.abs(f))} km²。水体与湿地类互转在一级计为保持。</p>${list(['转移矩阵','损失率','新增率','年均动态度','转化持续性'])}${goto('atlas/'+b,'看期末地图')}</div>`
}
function eventPage(){
 const ix=eventYear-2014, a=data.local[eventYear-2000]
 return page(2,`${crumb(chapter(2))}<h1>两片湿地怎样重新相连</h1><p class="lead">2015 年，旧通路在 A 处断开。四年后，连接出现在东偏北 371.76 m 的 N 点。两次变化发生在不同的格子上。</p>
 ${switcher(Array.from({length:7},(_,i)=>[2014+i,2014+i]),eventYear,'event')}
 <div class="gridmap">${a.map((r,y)=>r.split('').map((v,x)=>{const name=x===7&&y===9?'A':x===22&&y===6?'1':x===21&&y===5?'2':'';return `<i class="v${v} ${name?'focus':''}">${name}</i>`}).join('')).join('')}</div>
 <div class="legend"><i></i>一级湿地 <i style="background:#e2e3d0"></i>其他地类　 1、2 为 N1、N2</div>
 <h2>${eventYear} 年 · 八邻域下${ix===0||ix>4?'相连':'分开'}</h2>
 <p>${['只把 A 改成非湿地，全县湿地面积仅少约 619 m²，最大斑块却会少 213.16 km²。','A 从湿地类转为高寒草甸。只补 A 无法接通，最少需要补回三格。','N1 和 N2 已同时被分为湿地，但外围仍有缺口。','补回旧线的四个候选格也无法接通两片主体。','旧线与新线周围 100 m 的湿地占比都降到这七年最低。只补 N1 与 N2 仍无法接通。','N1 从高寒草甸转入湿地类，N2 从耕地转入湿地类。两格只在角点接触，撤回任一格，最大斑块都会缩小约 234.43 km²。','即使同时屏蔽旧线四格与新线两格，两片主体依然相连，出现了其他走法。'][ix]}</p>
 <p class="source">窗口为项目分类图第 1905—1920 行、第 1792—1821 列，北向上。连通状态按全县范围计算。四邻域下这七年均分开。</p>
 ${table(['年份','八邻域最大斑块 km²','A 周围湿地 %','N 周围湿地 %'],[57.14,32.65,32.65,20.41,10.2,20.41,36.73].map((v,j)=>[2014+j,num(data.metrics[8][j+14][1]*103.31056238),num(v),num([82.69,71.15,75,69.23,51.92,73.08,76.92][j])]))}
 <p>以 A 格心、N 共角点为圆心，100 m 内分别纳入 49 格、52 格。两片主体用 2018 年东侧第一大、西侧第三大斑块的范围逐年匹配。</p>
 <h2>换一条连接规则会怎样</h2><p>${link('换格试验显示，2019 年最短通路至少经过五个新增格，只有 N1 和 N2 各自不可绕开。在 N 周围 25 m 内禁止对角跨越，两片主体便分开。把投影网格还原到原始行列后再算，两次事件的判断保持一致。')}</p>
 <h2>有连接，就有水流过吗？</h2><p>${link('Landsat 8 在旧线 A 附近多次观测到开敞水面。2019 年 8 月 9 日，N 周围 100 m 的 34 个有效格中，没有一格通过 MNDWI 与 NDVI 联合判水。JRC 的月记录也没有在当年 N1、N2 判到明水。这里能确认的是分类图的结构连通性，水流是否穿过还要查窄沟、涵管和水位。')}</p>
 <p>站点的年降水从 2018 年 792 mm 升至次年 819 mm，同期 5—9 月降水却从 641 mm 变为 640 mm。下一步要把水分背景和地形、植被、放牧放在一起比较。</p>
 ${list(['换格试验','水文连通核查','Sentinel-2','NDMI','NDWI','JRC','Sen 斜率'])}${goto('step/4','进入驱动因素分析')}`)
}
function archive(){return page(-1,crumb()+'<h1>旧版研究记录</h1><p class="lead">2026 年 9 月的工作以 TPDC 三分类为基础，已经做过驱动分析、2020 年回测和 2030 年放牧情景试算。这里保留当时的问题和结果，方便理解新一轮研究为何要重新验证。</p><h2>两版从哪里分开</h2>'+table(['项目','旧版试算','当前主线'],[['主体','TPDC 三分类','TPLUCD 两级分类'],['湿地组成','水体与沼泽','水体与湿地类'],['县域面积 km²','10,358.00','10,331.06'],['2020 年湿地 km²','2,675.78','2,152.56']])+'<p>两版的分类来源、有效范围和面积算法同时改变。表中同一年两列面积的差值反映了口径差异。</p><h2>四个因子的探索</h2><p>'+link('旧版地理探测器以收缩像元占格网有效像元的比例为响应变量。全样本下，年平均气温、放牧强度、NDVI 趋势、年降水量的 q 依次为 0.0749、0.0258、0.0233 和 0.0015。当前方案扩大到 22 项候选因子，并将新增和损失分开。')+'</p><h2>用 2015 年以前及当年的样本预测 2020 年</h2><p>'+link('每个目标像元读取此前连续六年 3 × 3 窗口的分类和同期四项环境因子。CNN-LSTM 用两层卷积读空间邻域，96 个隐藏单元的时序层读年份，再输出三类概率。自 2015 年滚动外推五步，旧版总体精度为 92.02%，Kappa 为 0.7990。')+'</p><h2>两组放牧条件下的 2030 年试算</h2><p>基准组沿用 2000—2020 年逐像元趋势外推。约束组把放牧强度最高四分之一地区的未来强度压到全域中位数，两组都从 2020 年滚动十步。</p>'+table(['旧版情景','水体 km²','沼泽 km²','湿地合计 km²'],[['自然放牧','136.10','2,775.47','2,911.56'],['放牧约束','135.51','2,775.91','2,911.41']])+'<p>按原表合计，两组仅差 0.15 km²。水体减少与沼泽增加相互抵消，这也是新方案同时比较位置和总量的原因。各列独立舍入。</p><p class="source">依据　旧版 CNN-LSTM 预测数据说明及论文统计表 4、9、10、12</p>'+goto('step/5','回到当前验证方案'))}
function sources(){return page(-1,crumb()+'<h1>项目资料与版本说明</h1><p>本版按 2026 年 12 月 20 日的项目成果整理。原技术路线提供研究顺序，当前主图采用 TPLUCD 一级五类与二级十类。早期三分类、风险分区和 CNN-LSTM 试算单独归档。<a href="#archive">查看旧版研究记录 ↗</a></p><h2>图表取数</h2><p>面积和矩阵取自《若尔盖县2000—2020年两级分类与湿地变化》。地图由同年二级图按地类覆盖比例缩绘。指标取自《2000—2020年若尔盖县景观格局》的湿地与全县逐年指标表。</p><p>专题依据分离与重连分析、换格核验、角点通行限制、逐月明水和陆地卫星核查记录。局部示意仅标出 A 与 N1、N2。首页为 AI 绘制的湿地意象插图。</p><p>因子清单参考《湿地与驱动因子核查》及《数据整理》的分析线、预测线。模型与预测两章介绍后续方案。</p><h2>方法与对照资料</h2><p><a href="https://fragstats.org/index.php/fragstats-metrics/patch-based-metrics">FRAGSTATS 指标文档 ↗</a>　<a href="https://www.usgs.gov/landsat-missions/landsat-collection-2-quality-assessment-bands">Landsat 质量波段 ↗</a>　<a href="https://developers.google.com/earth-engine/datasets/catalog/JRC_GSW1_4_MonthlyHistory">JRC 月度水面 ↗</a>　<a href="https://www.openstreetmap.org/copyright">河道与道路参考 © OpenStreetMap 贡献者 ↗</a></p>')}
const dialog=$('dialog')
function search(q){
 const items=[...chapters.map((c,i)=>[c[0],'step/'+(i+1),'研究环节',c.join('')]),['旧版研究记录','archive','历史试算','2020 2030 旧版'],['分离与重连专题','event','研究专题','2015 2019 水文连通'],['逐年图集','atlas','研究数据','地图'],['地类转移矩阵','matrix','研究数据','转入 转出'],...keys.map(k=>[k,'term/'+encodeURIComponent(k),short[terms[k].i],Object.values(terms[k]).join(' ')])]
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
 if(mode==='step'&&/^[1-6]$/.test(id)){html=stage(+id-1);focus='#route'}
 else if(mode==='term'&&keys.includes(key)){html=entry(key);focus='#terms'}
 else if(mode==='atlas'){
  if(reset){year=/^20(0\d|1\d|20)$/.test(id)?+id:2020;metric=/^[0-6]$/.test(m)?+m:0;hood=h==='4'?4:8}
  html=atlas();focus='#atlas'
 }else if(mode==='terms'){html=termsPage();focus='#terms'}
 else if(mode==='matrix'){html=matrix();focus='#atlas'}
 else if(mode==='archive')html=archive()
 else if(mode==='sources')html=sources()
 else if(mode==='event'){html=eventPage();focus='#route'}
 else if(mode==='overview'){html=overview();focus='#route'}
 else{html=home();if(mode==='route')focus='#route'}
 app.innerHTML=html
 document.querySelectorAll('nav a').forEach(a=>a.classList.toggle('active',a.hash===focus))
 document.title=($('h1')?.textContent||'研究')+' · 若尔盖湿地'
 if(reset){if(mode==='route')$('#route').scrollIntoView();else window.scrollTo(0,0)}
}
function refresh(){
 if(path()[0]==='atlas')history.replaceState(null,'',`#atlas/${year}/${metric}/${hood}`)
 render(false)
}
app.onclick=e=>{
 const a=e.target.closest('[data-point],button')
 if(!a)return
 const d=a.dataset
 if(d.point!==undefined){
 e.preventDefault()
 if(path()[0]!=='atlas'){const idx=labels.indexOf($('h1').textContent);location.hash='atlas/'+(2000+Number(d.point))+'/'+(idx>0?idx:2);return}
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
 if(e.target.id==='year'){year=+e.target.value;const t=document.createElement('div');t.innerHTML=atlas();$('.map').innerHTML=t.querySelector('.map').innerHTML;$('.figures').innerHTML=t.querySelector('.figures').innerHTML;$('.numbers .row b').textContent='若尔盖县 · '+year+' 年';$('.plot').replaceWith(t.querySelector('.plot'))}
}
app.onchange=e=>{if(e.target.id==='period'){period=+e.target.value;refresh()}if(e.target.id==='year'){refresh();$('#year').focus({preventScroll:true})}}
window.onhashchange=()=>render()
document.addEventListener('click',e=>{let a=e.target.closest('a');if(a&&a.hash&&a.hash===location.hash&&!e.defaultPrevented){if(a.hash==='#route')$('#route').scrollIntoView();else window.scrollTo(0,0)}})
render()
