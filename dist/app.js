'use strict';
const $ = id => document.getElementById(id);
const R = new Map(STRUCTURES.map(r => [r.id,r]));
const C = new Map(CIRCUITS.map(c => [c.id,c]));
const esc = s => String(s).replace(/[&<>"']/g,ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
const state = {region:'hippocampus',tab:'function',view:'anatomy',page:'atlas',caseId:null,step:0,lesion:-1,timer:null,eye:'右',filter:'全部'};
const sectionNames={function:'功能',connections:'连接',dysfunction:'失调'};
const sourceLink = o => '<a href="'+esc(o.url)+'" target="_blank" rel="noopener noreferrer">'+esc(o.label)+'</a>';
const sources = list => '<details class="sources"><summary>查看依据（'+list.length+'）</summary><ul>'+list.map(o=>'<li>'+sourceLink(o)+'</li>').join('')+'</ul></details>';
const groupColor = r => r.id==='cerebellum'?'#c0a8df':({'大脑皮层':'#8ad2bb','深部结构':'#e5bb76','脑干':'#a1cbe0','小脑与脊髓':'#a1cbe0'}[r.group]||'#bbd7cf');
const two = n => String(n).padStart(2,'0');
const edgesFor = id => CONNECTIONS.filter(e=>e.from===id||e.to===id);
const svgNS = 'http://www.w3.org/2000/svg';
function svgEl(tag,attrs,parent) {
 const node=document.createElementNS(svgNS,tag);
 for(const [k,v] of Object.entries(attrs)) node.setAttribute(k,String(v));
 if(parent) parent.append(node);
 return node;
}
function bindSvgButton(node,label,action){
 node.setAttribute('role','button');node.setAttribute('aria-label',label);node.setAttribute('tabindex','0');
 node.addEventListener('click',action);
 node.addEventListener('keydown',ev=>{if(ev.key==='Enter'||ev.key===' '){ev.preventDefault();action();}});
}
function renderProfile(){
 const r=R.get(state.region);
 $('profileHead').innerHTML='<div class="profile-head"><span class="group">'+r.group+'</span><h2>'+r.name+'</h2><div class="en">'+r.en+'</div></div>';
 document.querySelectorAll('[data-tab]').forEach(b=>{const on=b.dataset.tab===state.tab;b.classList.toggle('sel',on);b.setAttribute('aria-pressed',on);});
 let out='';
 if(state.tab==='connections'){
  out=edgesFor(r.id).map(e=>{
   const incoming=e.to===r.id,other=R.get(incoming?e.from:e.to);
   return '<div class="edge"><small>'+(incoming?'传入自':'传出至')+'</small> <button data-select-region="'+other.id+'">'+other.name+'</button> · '+e.label+'<p>'+e.via+'</p>'+sources([e.source])+'</div>';
  }).join('');
 }else if(state.tab==='dysfunction'){
  out='<p>'+r.dysfunction+'</p><div class="related">'+r.nuance+'</div>'+sources(r.sources);
 }else{
  out='<p class="summary">'+r.summary+'</p><p>'+r.functionText+'</p>'+sources(r.sources);
 }
 if(state.tab!=='connections'){
  const cases=CIRCUITS.filter(c=>c.regions.includes(r.id));
  if(cases.length)out+='<details class="sources"><summary>相关回路实验（'+cases.length+'）</summary><ul>'+cases.map(c=>'<li><a href="#lab/'+c.id+'">'+c.title+'</a></li>').join('')+'</ul></details>';
 }
 $('profileBody').innerHTML=out;$('profileBody').scrollTop=0;
 $('regionNumber').textContent='结构 '+two(STRUCTURES.indexOf(r)+1)+' / '+two(STRUCTURES.length);
}
const anchorPositions = {frontal:[26,101],parietal:[625,57],temporal:[20,286],occipital:[638,180],cerebellum:[633,329],spinal:[623,450],hippocampus:[27,364],thalamus:[622,110],basal:[28,52],amygdala:[22,325],hypothalamus:[25,405],midbrain:[625,255],pons:[26,440],medulla:[621,396]};
function anatomy(){
 const box=$('picture');box.innerHTML=ATLAS_SVG;
 const svg=box.firstElementChild;
 const overlay=svgEl('g',{'class':'annotations'},svg);
 const visible=new Set(['frontal','parietal','occipital','cerebellum','spinal',state.region]);
 for(const part of svg.querySelectorAll('[data-region]')){
  const id=part.dataset.region,r=R.get(id);if(!r)continue;
  const selected=id===state.region;part.classList.toggle('is-selected',selected);
  part.setAttribute('aria-pressed',selected);bindSvgButton(part,r.name,()=>selectRegion(id,true));
  if(!visible.has(id))continue;
  const x=Number(part.dataset.x),y=Number(part.dataset.y),[lx,ly]=anchorPositions[id];
  const right=lx>360,color=selected?'#f9daa1':'#9ebeb7';
  const g=svgEl('g',{class:'figure-label','aria-hidden':'true'},overlay);
  const end=right?lx-7:lx+r.name.length*15+7;
  svgEl('path',{d:'M'+x+' '+y+' L'+(right?end-17:end+17)+' '+ly+' H'+end,stroke:color,'stroke-width':selected?1.8:1,'stroke-opacity':selected?.95:.6,fill:'none'},g);
  svgEl('circle',{cx:x,cy:y,r:selected?5:3,fill:color,stroke:'#203f3e','stroke-width':1},g);
  if(selected)svgEl('circle',{cx:x,cy:y,r:9,fill:'none',stroke:color,'stroke-opacity':.7},g);
  const label=svgEl('text',{x:lx,y:ly+5,fill:color,'font-size':16,'font-weight':selected?700:500,stroke:'#122e32','stroke-width':3,'paint-order':'stroke'},g);label.textContent=r.name;
  g.addEventListener('click',()=>selectRegion(id,true));
 }
}
function network(){
 const id=state.region,r=R.get(id),edges=edgesFor(id);
 const others=[...new Set(edges.map(e=>e.from===id?e.to:e.from))],pos=new Map();
 const center=[360,215],rx=230,ry=138;
 others.forEach((v,i)=>{const angle=-Math.PI/2+i*2*Math.PI/others.length;pos.set(v,[360+rx*Math.cos(angle),218+ry*Math.sin(angle)]);});
 const box=$('picture');box.innerHTML='';const svg=svgEl('svg',{viewBox:'0 0 720 420',role:'group','aria-label':r.name+'的传入、传出和调节联系'},box);
 const defs=svgEl('defs',{},svg);
 for(const [n,color] of [['in','#a2c5e0'],['out','#a6ddab']]){
  const mark=svgEl('marker',{id:'arrow-'+n,viewBox:'0 0 8 8',refX:7,refY:4,markerWidth:7,markerHeight:7,orient:'auto'},defs);
  svgEl('path',{d:'M0 0L8 4L0 8Z',fill:color},mark);
 }
 const seen=new Map();
 for(const e of edges){
  const incoming=e.to===id,other=incoming?e.from:e.to,[x,y]=pos.get(other),dx=x-center[0],dy=y-center[1],d=Math.hypot(dx,dy),ux=dx/d,uy=dy/d;
  const count=seen.get(other)||0;seen.set(other,count+1);
  const bend=(count%2? -1:1)*(16+Math.floor(count/2)*18);
  const a=[center[0]+ux*48,center[1]+uy*48],b=[x-ux*34,y-uy*34];
  const start=incoming?b:a,end=incoming?a:b,typ=incoming?'in':'out';
  const p=svgEl('path',{d:'M'+start.join(' ')+' Q'+[(x+360)/2-uy*bend,(y+215)/2+ux*bend].join(' ')+' '+end.join(' '),fill:'none',stroke:incoming?'#a2c5e0':'#a6ddab','stroke-width':2,'stroke-dasharray':e.kind==='调节'?'5 4':'none','marker-end':'url(#arrow-'+typ+')'},svg);
  svgEl('title',{},p).textContent=R.get(e.from).name+'至'+R.get(e.to).name+' · '+e.label;
 }
 const drawNode=(v,x,y,central)=>{
  const rg=R.get(v),g=svgEl('g',{},svg);svgEl('circle',{cx:x,cy:y,r:central?45:30,fill:central?'#214e43':'#19393e',stroke:groupColor(rg),'stroke-width':central?2.5:1.4},g);
  svgEl('text',{x,y:y+5,'text-anchor':'middle',fill:'#f2f8ec','font-size':rg.name.length>3?13:16,'font-weight':650},g).textContent=rg.name;
  if(!central)bindSvgButton(g,'探索'+rg.name,()=>selectRegion(v,true));
 };
 drawNode(id,...center,true);for(const [v,[x,y]] of pos)drawNode(v,x,y,false);
 svgEl('text',{x:22,y:402,fill:'#bed3cc','font-size':15},svg).textContent='箭头指向接收端 · 虚线表示系统调节';
}
function renderAtlas(){renderProfile();const net=state.view==='network';$('anatomyMode').setAttribute('aria-pressed',!net);$('networkMode').setAttribute('aria-pressed',net);net?network():anatomy();document.querySelector('.projection').textContent=net?'有向联系示意':'侧面投影 · 深部透视';}
function selectRegion(id,replace=false){
 if(!R.has(id))return;state.region=id;
 const hash='#atlas/'+id;
 if(replace){history.replaceState(null,'',hash);renderAtlas();}else location.hash=hash;
}
function renderIndex(query=''){
 const text=query.trim().toLowerCase();const filtered=STRUCTURES.filter(r=>[r.name,r.en,r.group,r.summary,r.functionText].join(' ').toLowerCase().includes(text));
 const groups=[...new Set(filtered.map(r=>r.group))];
 $('regionList').innerHTML=groups.map(g=>'<h3 class="indexgroup">'+g+'</h3>'+filtered.filter(r=>r.group===g).map(r=>'<button class="indexitem" data-pick="'+r.id+'"><b>'+r.name+'</b><small>'+r.en+'</small></button>').join('')).join('')||'<p>没有匹配的结构，可尝试另一个名称或功能词。</p>';
}
const artPaths={
 withdrawal:'M66 64h53c18 0 15-26 35-26h32m0 0c22 0 19-19 40-19h43m-83 19c22 0 20 20 45 20h65',
 pupil:'M85 46Q125 4 164 46Q125 86 85 46ZM197 46Q236 4 275 46Q236 86 197 46ZM125 29a17 17 0 1 0 .1 0m111 0a17 17 0 1 0 .1 0',
 touch:'M105 86c-8-45 4-69 35-73 39-6 52 13 49 45m-70 28c-9-37 0-61 22-64 26-4 38 13 36 35m-46 27c-6-30-4-48 12-50 20-3 25 9 22 20m44-6h63l7 6-8 7-6-5-6 5-6-5h-44m-10-16a15 15 0 1 0 .1 0',
 initiate:'M72 65q24-58 70-40t79 20 70-29m-217 55q32-40 67-27t79 16 70-27m-218 46q38-18 73-6t89 1 58-16',
 reach:'M68 69Q161 1 274 27M68 69q64-11 86-26t48-12 42-3 30-1m-13-2 13 2-9 9',memory:'M83 48l49-25 42 48 39-54 50 32-54 23-35-1-50 5-41-28m49-25 81-6m-39 54 89-22',pressure:'M49 60h37l7-8 8 19 10-48 9 37h31l8-8 7 16 10-38 9 27h33l8-8 7 12 9-30 9 24h45',conditioning:'M55 63h48l8-31 9 31h36m40 0q10-22 19-22t22 8 35 12h32'
};
const tones=[['#e1eddf','#497b56'],['#e1e9ef','#416d83'],['#efe4d8','#947957'],['#e4e6f2','#6a70a3'],['#dfebe8','#427b76'],['#eee2ea','#88738d'],['#e8edda','#728747'],['#e7e3f2','#70628d']];
function card(c){
 const i=CIRCUITS.indexOf(c),[tone,ink]=tones[i%tones.length];
 const grid='<defs><pattern id="gr-'+c.id+'" width="15" height="15" patternUnits="userSpaceOnUse"><circle cx="1" cy="1" r=".8" fill="currentColor" opacity=".32"/></pattern></defs><rect width="360" height="88" fill="url(#gr-'+c.id+')"/>';
 return '<a class="card" href="#lab/'+c.id+'"><div class="art" style="--tone:'+tone+';--ink:'+ink+'"><svg aria-hidden="true" viewBox="0 0 360 88" preserveAspectRatio="xMidYMid slice">'+grid+'<path d="'+artPaths[c.id]+'" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linejoin="round" stroke-linecap="round"/></svg></div><div class="cardmain"><div class="cardmeta"><span>'+c.category+'</span><span>'+c.steps.length+' 步</span></div><h3>'+c.title+'</h3><p>'+c.intro+'</p></div></a>';
}
function listLab(){
 const cats=['全部','感觉与反射','运动控制','学习与记忆','自主调节'];
 const families={withdrawal:1,pupil:1,touch:1,initiate:2,reach:2,memory:3,conditioning:3,pressure:4};
 const selected=cats.indexOf(state.filter);
 $('labContent').innerHTML='<div class="filterbar">'+cats.map(f=>'<button data-filter="'+f+'" class="'+(f===state.filter?'on':'')+'" aria-pressed="'+(f===state.filter)+'">'+f+'</button>').join('')+'</div><div class="cards">'+CIRCUITS.filter(c=>selected===0||families[c.id]===selected).map(card).join('')+'</div>';
}
