// 첫 화면 큐브 그림 (원본 app.js의 drawArt를 옮김)
export function drawArt(canvas){
  const ctx=canvas.getContext('2d');if(!ctx)return;const W=720,H=420;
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
