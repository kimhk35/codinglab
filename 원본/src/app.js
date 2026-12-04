const $=id=>document.getElementById(id);
const key='code-atelier-learning-v1';
let saved={};
try{saved=JSON.parse(localStorage.getItem(key))||{}}catch{}
const drafts=saved.drafts||{}, done=saved.done||{}, last=saved.last||{};
let lang=Object.hasOwn(tracks,saved.lang)?saved.lang:'py', idx=0;
const lid=()=>lang+'-'+idx;
function persist(){try{localStorage.setItem(key,JSON.stringify({drafts,done,last,lang}))}catch{}}
function node(tag,cls,txt){const el=document.createElement(tag);if(cls)el.className=cls;if(txt!==undefined)el.textContent=txt;return el}
function paintTracks(){
  const root=$('trackList');root.replaceChildren();
  for(const [id,t] of Object.entries(tracks)){
    const b=node('button','track');b.setAttribute('aria-pressed',String(id===lang));b.style.setProperty('--ink',t.color);b.style.setProperty('--tint',t.color+'19');
    const mk=node('span','lang-mark',t.mark);mk.setAttribute('aria-hidden','true');const info=node('span');info.append(node('strong','',t.name),node('small','',t.note));b.append(mk,info);if(id===lang)b.append(node('i','sel'));
    b.onclick=()=>{select(id,last[id]);$('trackList').querySelector('[aria-pressed=true]').focus()};root.append(b)
  }
}
function numbers(){$('gutter').textContent=$('editor').value.split('\n').map((_,i)=>i+1).join('\n')+'\n ' ;$('gutter').scrollTop=$('editor').scrollTop}
function clearResult(){$('runState').textContent='대기';$('out').textContent='코드를 실행하면 결과가 여기에 나타납니다.';$('feedback').textContent=''}
function select(id,n){
  lang=id;idx=Number.isInteger(n)&&n>=0&&n<lessons.length?n:0;last[lang]=idx;persist();const l=lessons[idx],t=tracks[lang];paintTracks();
  $('lessonTag').textContent=l.tag;$('duration').textContent='약 '+l.time+'분';$('lessonTitle').textContent=l.title;$('lead').textContent=l.lead;$('task').textContent=l.task;$('hintText').textContent=l.hint;$('syntax').textContent=l.notes[lang];$('hint').open=false;
  $('filename').textContent='experiment_'+String(idx+1).padStart(2,'0')+'.'+t.ext;$('editor').value=drafts[lid()]??l.code[lang];$('editor').scrollTop=0;$('editor').scrollLeft=0;numbers();
  $('prev').disabled=idx===0;$('next').disabled=idx===lessons.length-1;$('position').textContent=(idx+1)+' / '+lessons.length+(done[lid()]?'  ✓':'');clearResult()
}
function run(){
  const r=runLab(lang,$('editor').value);$('out').textContent=r.text||(r.ok?'출력된 값이 없습니다.':'코드를 확인하세요.');
  $('runState').textContent=r.ok?'실행 완료':'실행 오류';
  const goal=lessons[idx].goal,v=r.values[0];const matches=r.ok&&r.values.length===1&&(v===goal||(/^\d+$/.test(goal)&&v!==''&&Number(v)===Number(goal)));
  if(matches){done[lid()]=true;persist();$('position').textContent=(idx+1)+' / '+lessons.length+'  ✓'}
  $('feedback').textContent=!r.ok?'표시된 줄을 살펴본 뒤 다시 실행하세요.':matches?'✓ 도전 과제 완료!': '도전 과제의 목표와 출력값을 비교해 보세요.'
}
function showPanel(mode){
  const root=$('panelBody');root.replaceChildren();$('panelTitle').textContent=mode==='map'?tracks[lang].name+' 학습 지도':'나의 학습 기록';
  if(mode==='map'){
    root.append(node('p','panel-info','순서대로 시작하거나 원하는 실습을 선택하세요.'));
    lessons.forEach((l,i)=>{const b=node('button','map-row'),g=node('span');g.append(node('small','',String(i+1).padStart(2,'0')+' / '+l.tag),node('strong','',l.title));b.append(g,node('span','badge',done[lang+'-'+i]?'✓ 완료':idx===i?'현재 실습':l.time+'분'));b.onclick=()=>{select(lang,i);$('panel').close();$('work').scrollIntoView()};root.append(b)})
  }else{
    const total=Object.keys(tracks).reduce((a,k)=>a+lessons.filter((_,i)=>done[k+'-'+i]).length,0);root.append(node('p','panel-info','전체 24개 실습 중 '+total+'개를 완료했습니다. 언어를 선택해 이어서 학습하세요.'));
    Object.entries(tracks).forEach(([id,t])=>{const count=lessons.filter((_,i)=>done[id+'-'+i]).length;const b=node('button','record-row');const meter=node('progress','meter');meter.max=6;meter.value=count;meter.setAttribute('aria-label',t.name+' 완료율');b.append(node('strong','',t.name),meter,node('small','',count+' / 6'));b.onclick=()=>{const next=lessons.findIndex((_,i)=>!done[id+'-'+i]);select(id,next<0?last[id]:next);showPanel('map')};root.append(b)})
  }if(!$('panel').open)$('panel').showModal()
}
$('editor').addEventListener('input',()=>{drafts[lid()]=$('editor').value;numbers();persist();if($('runState').textContent!=='대기'){$('runState').textContent='수정 후 실행 필요';$('feedback').textContent=''}});
$('editor').addEventListener('scroll',()=>{$('gutter').scrollTop=$('editor').scrollTop});
$('editor').onkeydown=e=>{if((e.ctrlKey||e.metaKey)&&e.key==='Enter'){e.preventDefault();run()}};
$('runBtn').onclick=run;$('prev').onclick=()=>select(lang,idx-1);$('next').onclick=()=>select(lang,idx+1);
$('reset').onclick=()=>{if($('editor').value!==lessons[idx].code[lang]&&!confirm('작성한 코드를 이 실습의 처음 예제로 되돌릴까요?'))return;delete drafts[lid()];select(lang,idx)};
$('download').onclick=()=>{const u=URL.createObjectURL(new Blob([$('editor').value+'\n'],{type:'text/plain;charset=utf-8'}));const a=node('a');a.href=u;a.download=$('filename').textContent;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),2000)};
$('mapBtn').onclick=$('lessonBtn').onclick=()=>showPanel('map');$('recordBtn').onclick=()=>showPanel('record');$('closePanel').onclick=()=>$('panel').close();
$('startBtn').onclick=()=>{$('work').scrollIntoView();$('editor').focus({preventScroll:true})};
select(lang,last[lang]);
function drawArt(){
  const canvas=$('art'),ctx=canvas.getContext('2d');if(!ctx)return;const W=720,H=420;
  const dpi=2;canvas.width=W*dpi;canvas.height=H*dpi;ctx.scale(dpi,dpi);ctx.lineJoin='round';
  const p=(x,y,z)=>[367+(x-y)*41,321+(x+y)*19-z*43];
  function path(points,fill,stroke='#aacce1',width=1){ctx.beginPath();points.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));if(fill){ctx.closePath();ctx.fillStyle=fill;ctx.fill()}if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=width;ctx.stroke()}}
  for(let i=-5;i<=5;i++){path([p(i,-4,-.27),p(i,3,-.27)],null,'#6388a746');path([p(-5,i,-.27),p(4,i,-.27)],null,'#6388a746')}
  const palettes={blue:['#8ebde0','#5186b0','#315d88'],ice:['#d9eaf3','#8eb5cd','#6998b7'],gold:['#ffc989','#e49b5b','#bd743e']};
  function cube(x,y,z,k,size=.96,h=size){const [top,left,right]=palettes[k],q=(a,b,c)=>p(x+a,y+b,z+c);path([q(0,size,0),q(size,size,0),q(size,size,h),q(0,size,h)],left);path([q(size,size,0),q(size,0,0),q(size,0,h),q(size,size,h)],right);path([q(0,0,h),q(size,0,h),q(size,size,h),q(0,size,h)],top)}
  let cells=[];for(let x=-3;x<=1;x++)for(let y=-2;y<=1;y++){const h=Math.max(1,Math.min(4,2+Math.floor((x-y+1)/2)));for(let z=0;z<h;z++)cells.push({x,y,z,h})}
  cells.sort((a,b)=>a.z-b.z||a.x+a.y-b.x-b.y);for(const o of cells)cube(o.x,o.y,o.z,o.z===o.h-1&&o.x===0&&o.y===0?'gold':o.z===o.h-1&&o.h>2?'ice':'blue');
  ctx.setLineDash([4,5]);path([p(1,-2,4),p(1,-2,5.15)],null,'#f2b67a');ctx.setLineDash([]);cube(1,-2,4.85,'gold',.85);
  for(const [x,y] of [[89,107],[580,83],[613,270],[153,310]]){path([[x-4,y],[x+4,y]],null,'#7c9fbc');path([[x,y-4],[x,y+4]],null,'#7c9fbc')}
}
drawArt();
