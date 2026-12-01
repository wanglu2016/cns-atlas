'use strict';
const layouts={
 withdrawal:[[102,94],[425,51],[268,163],[437,236]],pupil:[[94,135],[265,135],[444,65],[444,209]],
 touch:[[112,70],[390,70],[390,206],[112,206]],initiate:[[112,66],[285,143],[441,68],[112,222],[407,240]],
 reach:[[105,65],[105,207],[290,126],[430,221]],memory:[[106,65],[388,65],[388,212],[106,212]],
 pressure:[[106,65],[388,65],[388,212],[106,212]],conditioning:[[108,131],[378,65],[378,210]]
};
function labGraph(c,l){
 const pos=layouts[c.id],markers='<defs><marker id="lab-tip" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L8 4L0 8Z" fill="#b3d6bd"/></marker></defs>';
 let lines='';
 for(const [a,b] of c.edges){
  const p=pos[a],q=pos[b],dx=q[0]-p[0],dy=q[1]-p[1],len=Math.hypot(dx,dy);
  // Connect to the edges of the step cards. Separate reciprocal edges.
  const curve=c.edges.some(([i,j])=>i===b&&j===a)?30:0;
  const mx=(p[0]+q[0])/2-dy/len*curve,my=(p[1]+q[1])/2+dx/len*curve;
  const trim=(point,gap)=>{const x=mx-point[0],y=my-point[1],scale=Math.min((78+gap)/Math.max(.01,Math.abs(x)),(25+gap)/Math.max(.01,Math.abs(y)));return [point[0]+x*scale,point[1]+y*scale];};
  lines+='<path d="M'+trim(p,1).join(' ')+' Q'+mx+' '+my+' '+trim(q,4).join(' ')+'" fill="none" stroke="#b3d6bd" stroke-width="2" marker-end="url(#lab-tip)"/>';
 }
 const nodes=c.steps.map((s,i)=>{
  const current=i===state.step,affected=l?.affected.includes(i),fill=affected?'#6e4437':current?'#285646':'#1d3c40',stroke=affected?'#f3b388':current?'#b4e7af':'#627f7b';
  const [x,y]=pos[i],status=affected?(i===l.at?'改变处':'受影响'):'';
  return '<g data-step="'+i+'" role="button" tabindex="0" aria-label="第'+(i+1)+'步 '+s.title+(status?'，'+status:'')+'" aria-pressed="'+current+'"><rect x="'+(x-78)+'" y="'+(y-25)+'" width="156" height="50" rx="8" fill="'+fill+'" stroke="'+stroke+'" stroke-width="'+(current?3:1.5)+'"/><text x="'+x+'" y="'+(y-5)+'" fill="'+stroke+'" font-size="11" text-anchor="middle">'+two(i+1)+(status?' · '+status:'')+'</text><text x="'+x+'" y="'+(y+13)+'" font-size="14" text-anchor="middle" fill="#f3faf1">'+s.title+'</text></g>';
 }).join('');
 return '<svg viewBox="0 0 540 287" role="group" aria-label="步骤关系，箭头显示分支或反馈">'+markers+lines+nodes+'</svg>';
}
function pupilBench(){
 const rightInput=state.eye==='右',afferent=state.lesion===0,efferent=state.lesion===1;
 const signal=!afferent||!rightInput;
 const side=(name,shrinks,lit)=>'<div class="eye-unit"><svg viewBox="0 0 100 55" aria-hidden="true"><path d="M4 28Q47 -12 96 28Q50 68 4 28" fill="'+(lit?'#fceac1':'#e3eeeb')+'" stroke="#567568" stroke-width="2"/><circle cx="50" cy="28" r="17" fill="#83b099"/><circle cx="50" cy="28" r="'+(shrinks?5:12)+'" fill="#12332d"/></svg><b>'+name+'</b><small>'+(shrinks?'缩瞳':'无光致缩瞳')+'</small></div>';
 return '<div class="pupilbench"><h3>交换照光侧</h3><div class="filterbar">'+['右','左'].map(s=>'<button data-eye="'+s+'" aria-pressed="'+(state.eye===s)+'" class="'+(state.eye===s?'on':'')+'">照'+s+'眼</button>').join('')+'</div><div class="eyes">'+side('受试者右眼',signal&&!efferent,rightInput)+side('受试者左眼',signal,!rightInput)+'</div><small>瞳孔大小仅示意变化方向。上方步骤图始终以照右眼为例。</small></div>';
}
function stopPlay(){if(state.timer!==null) clearInterval(state.timer);state.timer=null;}
function showCase(){
 const c=C.get(state.caseId),s=c.steps[state.step],l=c.lesions[state.lesion];
 const options=CIRCUITS.map(v=>'<option value="'+v.id+'" '+(v.id===c.id?'selected':'')+'>'+v.title+'</option>').join('');
 const lesionOptions=c.lesions.map((v,i)=>'<option value="'+i+'" '+(i===state.lesion?'selected':'')+'>'+v.name+'</option>').join('');
 const selectedAffected=l?.affected.includes(state.step);
 const info=state.lesion<0?'<div class="spared"><b>完整回路</b><p>按图观察各步。选择上方的局部改变，可以比较哪些步骤受影响，以及仍然保留的功能。</p></div>':'<div class="impact"><b>受影响的表现</b><p>'+l.effect+'</p></div><div class="spared"><b>仍可保留</b><p>'+l.spared+'</p></div><h3>为什么能区分？</h3><p>'+l.why+'</p>';
 const labels=s.regions.length?s.regions.map(id=>'<a class="choice" href="#atlas/'+id+'">'+R.get(id).name+'</a>').join(''):'<span class="labnote">外周感受环节</span>';
 $('labContent').innerHTML='<div class="labbar"><a class="outline" href="#lab">全部实验</a><select id="caseSelect" aria-label="切换实验">'+options+'</select></div><div class="lab-layout"><section class="labbox"><p class="over">'+esc(c.en.toUpperCase())+'</p><h2>'+c.title+'</h2><p>'+c.intro+'</p><div class="lab-map">'+labGraph(c,l)+'</div><div class="labcontrols"><button class="primary" id="play">'+(state.timer!==null?'暂停':state.step===c.steps.length-1?'重新播放':'逐步播放')+'</button><button id="backStep" '+(state.step===0?'disabled':'')+'>上一步</button><button id="nextStep" '+(state.step===c.steps.length-1?'disabled':'')+'>下一步</button><span class="en">'+two(state.step+1)+' / '+two(c.steps.length)+'</span></div><div class="labstep '+(selectedAffected?'affected':'')+'"><h3>'+s.title+'</h3><p>'+s.text+'</p>'+(selectedAffected?'<p><b>本条件中，此环节受影响。</b> '+l.effect+'</p>':'')+'<div class="chiplinks">'+labels+'</div></div><details class="pathread"><summary>按文字阅读连接方向</summary><ul>'+c.edges.map(([a,b])=>'<li>'+c.steps[a].title+' → '+c.steps[b].title+'</li>').join('')+'</ul></details></section><aside class="labbox"><p class="over">FUNCTIONAL COMPARISON</p><h2>改变一个环节</h2><label for="lesion">实验条件</label><select class="lesion-select" id="lesion"><option value="-1">正常对照</option>'+lesionOptions+'</select>'+info+(c.id==='pupil'?pupilBench():'')+'<h3>模型边界</h3><p class="labnote">'+c.limit+'</p>'+sources(c.sources)+'</aside></div>';
}
function stepTo(i,manual){
 if(manual)stopPlay();state.step=i;showCase();
}
function togglePlay(){
 if(state.timer!==null){stopPlay();showCase();return;}
 const c=C.get(state.caseId);
 if(state.step===c.steps.length-1)state.step=0;
 state.timer=setInterval(()=>{
  state.step+=1;
  if(state.step>=c.steps.length-1)stopPlay();
  showCase();
 },3500);
 showCase();
}
function restoreFocus(selector){const el=document.querySelector(selector);if(el&&!el.disabled)el.focus({preventScroll:true});}
function route(){
 stopPlay();
 const [rawPage,id]=location.hash.slice(1).split('/');
 const page=['atlas','lab','references'].includes(rawPage)?rawPage:'atlas';
 state.page=page;
 for(const p of ['atlas','lab','references'])$(p+'-page').hidden=p!==page;
 document.querySelectorAll('[data-nav]').forEach(a=>{const active=a.dataset.nav===page;a.classList.toggle('active',active);if(active)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current');});
 if(page==='atlas'){if(R.has(id)){state.region=id;state.view='anatomy';state.tab='function';}renderAtlas();}
 if(page==='lab'){
  state.caseId=C.has(id)?id:null;state.step=0;state.lesion=-1;state.eye='右';
  state.caseId?showCase():listLab();
 }
 if(page==='references')renderReferences();
 document.title=page==='lab'?(C.get(id)?.title||'回路实验')+' · 神经图谱':page==='references'?'资料与方法 · 神经图谱':'中枢神经系统 · 神经图谱';
 window.scrollTo({top:0,behavior:'instant'});
}
function renderReferences(){
 const unique=new Map();const add=s=>unique.set(s.url,s);
 STRUCTURES.forEach(r=>r.sources.forEach(add));CONNECTIONS.forEach(e=>add(e.source));CIRCUITS.forEach(c=>c.sources.forEach(add));
 $('references').innerHTML='<div class="methodgrid"><article class="method"><h2>怎样读解剖图</h2><p>主图将皮层和深部结构叠放在同一侧面投影上，脊髓仅绘出颈段。点选后可切换到连接视图，沿箭头查看传入与传出。每个大节点容纳多个功能不同的核团或皮层区，连接详情会注明实际起点和终点。</p></article><article class="method"><h2>怎样读一条连接</h2><p>“投射”指所注明的起点向目标发出轴突。“中继”把多段通路合为一条边。“调节”描述某处活动对另一个系统的影响。箭头表示方向，兴奋、抑制或去抑制须结合具体细胞和回路理解。只收录所选的代表性联系。</p></article><article class="method"><h2>怎样比较损伤</h2><p>实验改变一个明示的条件，并假设其余相关环节完整。标色表示该步的功能可能受影响。读图时可以问，假如眼前的解释成立，哪项能力应该还能保留？实验中的并行分支和反馈用箭头明示，播放顺序只为方便阅读。</p></article><article class="method"><h2>证据与尺度</h2><p>功能和病损描述依据教材、临床综述与原始研究。动物示踪、人类病损和行为测量各能回答不同问题，案例页注明关键限定。本站为定性教学模型，图形距离、瞳孔图形大小和播放间隔均不代表生理测量值。</p></article></div><div class="method casebottom"><h2>参考资料</h2><p>共 '+unique.size+' 个独立来源。结构、连接和实验各自也保留了对应的出处。</p><ul class="reference-list">'+Array.from(unique.values()).map(s=>'<li>'+sourceLink(s)+'</li>').join('')+'</ul></div>';
}
$('openIndex').onclick=()=>{renderIndex();$('regionSearch').value='';$('indexDialog').showModal();$('regionSearch').focus();};
$('closeIndex').onclick=()=>$('indexDialog').close();
$('regionSearch').oninput=e=>renderIndex(e.target.value);
$('indexDialog').addEventListener('click',e=>{if(e.target===$('indexDialog')){const r=e.target.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)e.target.close();}});
$('anatomyMode').onclick=()=>{state.view='anatomy';renderAtlas();};
$('networkMode').onclick=()=>{state.view='network';state.tab='connections';renderAtlas();};
function cycle(dir){const i=STRUCTURES.findIndex(r=>r.id===state.region);selectRegion(STRUCTURES[(i+dir+STRUCTURES.length)%STRUCTURES.length].id,true);}
$('prevRegion').onclick=()=>cycle(-1);$('nextRegion').onclick=()=>cycle(1);
document.addEventListener('click',e=>{
 const b=e.target.closest('button,[data-step]');if(!b)return;
 if(b.dataset.tab){state.tab=b.dataset.tab;renderProfile();}
 else if(b.dataset.pick){$('indexDialog').close();selectRegion(b.dataset.pick,true);}
 else if(b.dataset.selectRegion)selectRegion(b.dataset.selectRegion,true);
 else if(b.dataset.filter){state.filter=b.dataset.filter;listLab();restoreFocus('[data-filter="'+state.filter+'"]');}
 else if(b.dataset.step!==undefined){stepTo(Number(b.dataset.step),true);restoreFocus('[data-step="'+state.step+'"]');}
 else if(b.dataset.eye){state.eye=b.dataset.eye;showCase();restoreFocus('[data-eye="'+state.eye+'"]');}
 else if(b.id==='play'){togglePlay();restoreFocus('#play');}
 else if(['nextStep','backStep'].includes(b.id)){stepTo(state.step+(b.id==='nextStep'?1:-1),true);restoreFocus(document.getElementById(b.id).disabled?'#play':'#'+b.id);}
});
document.addEventListener('keydown',e=>{const n=e.target.closest('[data-step]');if(n&&(e.key==='Enter'||e.key===' ')){e.preventDefault();n.dispatchEvent(new MouseEvent('click',{bubbles:true}));}});
document.addEventListener('change',e=>{
 if(e.target.id==='caseSelect')location.hash='#lab/'+e.target.value;
 if(e.target.id==='lesion'){stopPlay();state.lesion=Number(e.target.value);state.step=C.get(state.caseId).lesions[state.lesion]?.at??0;showCase();restoreFocus('#lesion');}
});
document.addEventListener('visibilitychange',()=>{if(document.hidden&&state.timer!==null){stopPlay();showCase();}});
document.querySelector('.skip').addEventListener('click',e=>{e.preventDefault();$('main').focus();});
window.addEventListener('hashchange',route);
$('metrics').innerHTML=[[STRUCTURES.length,'解剖结构'],[CONNECTIONS.length,'有向连接'],[CIRCUITS.length,'回路实验']].map(([n,t])=>'<div><b>'+two(n)+'</b><small>'+t+'</small></div>').join('');
$('featured').innerHTML=['withdrawal','pupil','conditioning'].map(id=>card(C.get(id))).join('');
route();
