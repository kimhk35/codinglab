// Small offline interpreter for the introductory subset used in the lessons.
function runLab(lang, source) {
  'use strict';
  let lineNo=1, budget=18000;
  const env=new Map(), types=new Map(), output=[], values=[];
  const fail=s=>{throw Error(lineNo+'행 · '+s)};
  const tick=()=>{if(--budget<0)fail('실습 계산 한도를 넘었어요. 반복 범위를 줄여 주세요.')};
  const number=v=>typeof v==='number'||v instanceof Number;
  const float=v=>new Number(v);
  function numeric(v){if(!number(v))fail('이 위치에는 수가 필요해요.');return +v}
  function finite(v){if(!Number.isFinite(v)||Math.abs(v)>1e14)fail('실습에서 계산할 수 있는 수의 범위를 넘었어요.');return v}
  function seq(a,b,step,include){a=numeric(a);b=numeric(b);step=numeric(step);if(!step||![a,b,step].every(Number.isInteger))fail('반복 범위에 정수와 0이 아닌 간격을 사용하세요.');const out=[];for(let n=a;step>0?(include?n<=b:n<b):(include?n>=b:n>b);n+=step){tick();out.push(n)}return out}
  function expr(text){
    const token=/\s*(?:(\d+(?:\.\d*)?|\.\d+)|("(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*')|([A-Za-z_]\w*)|(<=|>=|==|!=|[+\-*/<>()\[\],:]))/gy;
    const ts=[];let p=0,i=0;
    text=text.trim();
    while(p<text.length){token.lastIndex=p;const m=token.exec(text);if(!m)fail('지원하는 식인지 확인하세요. '+text.slice(p,p+15));ts.push(m[0].trim());p=token.lastIndex}
    const peek=()=>ts[i], eat=x=>{if(ts[i++]!==x)fail(x+' 기호를 확인하세요.')};
    function args(close){const xs=[];if(peek()!==close){do{xs.push(parse(0));if(peek()!==',')break;i++}while(true)}eat(close);return xs}
    function call(name,x){
      if(lang==='r'&&name==='c')return x;
      if(lang==='py'&&name==='range'&&x.length>=1&&x.length<=3)return seq(x.length===1?0:x[0],x.length===1?x[0]:x[1],x[2]??1,false);
      if(x.length===1&&Array.isArray(x[0])){
        const a=x[0];if(name==='len'&&lang==='py')return a.length;
        if((name==='sum'&&lang==='py')||(name==='mean'&&['r','m'].includes(lang))){const s=a.reduce((n,v)=>n+numeric(v),0);return finite(name==='mean'?s/a.length:s)}
      }fail(name+' 함수와 인수는 이 실습의 지원 범위를 확인하세요.')
    }
    function atom(){
      tick();const t=ts[i++];let v;
      if(t==='-'||t==='+'){let a=atom();return t==='-'?-numeric(a):numeric(a)}
      if(t==='('){v=parse(0);eat(')')}
      else if(t==='['&&['py','m','c'].includes(lang)){v=args(']')}
      else if(t&&/^\d|^\./.test(t))v=t.includes('.')?float(Number(t)):Number(t);
      else if(t&&/^['"]/.test(t))v=t.slice(1,-1).replace(/\\([ntr\\'"])/g,(_,c)=>({n:'\n',t:'\t',r:'\r'}[c]??c));
      else if(t&&/^[a-z_]/i.test(t)){
        if(peek()==='('){i++;v=call(t,args(')'))}
        else {if(!env.has(t))fail(t+' 변수에 먼저 값을 저장하세요.');v=env.get(t)}
      }else fail('식의 값이나 괄호를 확인하세요.');
      while(peek()==='['){i++;const k=numeric(parse(0))-(lang==='r'?1:0);eat(']');if(!Array.isArray(v)||!Number.isInteger(k)||k<0||k>=v.length)fail('배열의 위치가 범위를 벗어났어요.');v=v[k]}
      return v
    }
    const priority={'==':1,'!=':1,'>':1,'<':1,'<=':1,'>=':1,':':2,'+':3,'-':3,'*':4,'/':4};
    function parse(min){let a=atom();while(Object.hasOwn(priority,peek())&&priority[peek()]>=min){const op=ts[i++],b=parse(priority[op]+1);if(op===':'){if(!['m','r'].includes(lang))fail('이 언어의 반복 범위를 확인하세요.');a=seq(a,b,lang==='r'&&+a>+b?-1:1,true);continue}
      const x=numeric(a),y=numeric(b);
      if(priority[op]===1){a=Number({'==':x===y,'!=':x!==y,'>':x>y,'<':x<y,'<=':x<=y,'>=':x>=y}[op]);continue}
      if(op==='/'&&y===0)fail('0으로 나눌 수 없어요.');
      const z=finite(op==='+'?x+y:op==='-'?x-y:op==='*'?x*y:x/y);
      const floating=a instanceof Number||b instanceof Number||(lang==='py'&&op==='/');
      a=floating?float(z):(lang==='c'&&op==='/'?Math.trunc(z):z)
    }return a}
    const result=parse(0);if(i!==ts.length)fail('연산 기호나 괄호를 확인하세요.');return result
  }
  function evaluate(s){if(lang==='m')s=s.replace(/\[([-\d.\s,]+)\]/g,(_,v)=>'['+v.trim().split(/\s*,\s*|\s+/).join(',')+']');return expr(s)}
  function put(name,v,type){if(type)types.set(name,type);if(types.get(name)==='int')v=Math.trunc(numeric(v));if(types.get(name)==='double')v=float(numeric(v));env.set(name,v)}
  function display(v){if(Array.isArray(v))return lang==='py'?'['+v.map(display).join(', ')+']':v.map(display).join(' ');if(number(v))return lang==='py'&&v instanceof Number&&Number.isInteger(+v)?(+v).toFixed(1):String(+v);return String(v)}
  function splitArgs(s){let parts=[],start=0,quote='',depth=0;for(let j=0;j<s.length;j++){const ch=s[j];if(quote){if(ch==='\\')j++;else if(ch===quote)quote=''}else if(ch==='"'||ch==="'")quote=ch;else if('(['.includes(ch))depth++;else if(')]'.includes(ch))depth--;else if(ch===','&&!depth){parts.push(s.slice(start,j));start=j+1}}parts.push(s.slice(start));return parts}
  function statement(s){
    let m;const caller={c:'printf',py:'print',r:'print',m:'disp'}[lang];
    if((m=s.match(new RegExp('^'+caller+'\\s*\\((.*)\\)$')))){
      if(output.length>400)fail('출력 횟수를 줄여 주세요.');
      if(lang==='c'){const xs=splitArgs(m[1]).map(evaluate),fmt=xs.shift();if(typeof fmt!=='string')fail('printf의 첫 값에는 출력 형식이 필요해요.');let k=0;
        const printed=fmt.replace(/%(?:\.(\d{1,2}))?([dfs%])/g,(_,precision,kind)=>{if(kind==='%')return '%';if(k>=xs.length)fail('출력 형식에 들어갈 값이 부족해요.');const v=xs[k++];return kind==='s'?String(v):kind==='d'?String(Math.trunc(numeric(v))):numeric(v).toFixed(Math.min(20,+(precision??6)))});
        output.push(printed);values.push(printed.trim());
      }else{const v=evaluate(m[1]);values.push(display(v));output.push((lang==='r'?'[1] ':'')+(lang==='r'&&typeof v==='string'?JSON.stringify(v):display(v))+'\n')}
      return
    }
    if(lang==='c'&&(m=s.match(/^int\s+(\w+)\s*\[\s*\]\s*=\s*\{(.*)\}$/))){put(m[1],evaluate('['+m[2]+']'));return}
    const assign=lang==='c'?/^(?:(int|double)\s+)?([A-Za-z_]\w*)\s*=\s*(.+)$/:lang==='r'?/^()([A-Za-z_]\w*)\s*(?:<-|=(?!=))\s*(.+)$/:/^()([A-Za-z_]\w*)\s*=(?!=)\s*(.+)$/;
    if((m=s.match(assign))){if(lang==='c'&&!m[1]&&!env.has(m[2]))fail('변수의 자료형을 먼저 선언하세요.');put(m[2],evaluate(m[3]),m[1]);return}
    fail('이 줄의 문법을 확인하세요. 예제에 나온 명령으로 실습할 수 있어요.')
  }
  try{
    if(source.length>16000)fail('코드 길이를 줄여 주세요.');
    const lines=[];source.split(/\r?\n/).forEach((raw,n)=>{let s=raw.trim();if(!s||s.startsWith({py:'#',c:'//',m:'%',r:'#'}[lang]))return;
      if(lang==='c'&&/^#include\s*<stdio.h>$/.test(s))return;
      const entry={n:n+1,indent:raw.replace(/\t/g,'    ').search(/\S/)};
      if(/^\}\s*else\s*\{$/.test(s)){lines.push({...entry,s:'}'},{...entry,s:'else {'});return}
      lines.push({...entry,s})
    });
    let pos=0;
    function block(pyIndent,stop=false){
      const arr=[];while(pos<lines.length){
        const a=lines[pos];lineNo=a.n;const s=a.s;
        if(lang==='py'){if(a.indent<pyIndent)break;if(a.indent>pyIndent)fail('들여쓰기의 깊이를 확인하세요.')}
        else if(/^(\}|end|else|else \{)$/.test(s)&&stop)break;
        pos++;
        if(lang==='c'&&/^int\s+main\s*\((?:void)?\)\s*\{$/.test(s)){arr.push(...child(a));finish();continue}
        let cond=s.match(({py:/^if\s+(.+):$/,c:/^if\s*\((.+)\)\s*\{$/,r:/^if\s*\((.+)\)\s*\{$/,m:/^if\s+(.+)$/})[lang]);
        if(cond){const yes=child(a);let no=[];if(['r','c'].includes(lang))finish();
          if(lines[pos]&&/^(else:|else\s*\{|else)$/.test(lines[pos].s)&&(lang!=='py'||lines[pos].indent===a.indent)){pos++;no=child(a);if(['r','c'].includes(lang))finish()}
          if(lang==='m')finish();arr.push({...a,cond:cond[1],yes,no});continue}
        let loop=s.match(({py:/^for\s+(\w+)\s+in\s+(.+):$/,m:/^for\s+(\w+)\s*=\s*(.+)$/,r:/^for\s*\(\s*(\w+)\s+in\s+(.+)\)\s*\{$/,c:/^for\s*\(\s*int\s+(\w+)\s*=\s*(.+?);\s*\1\s*(<=|<)\s*(.+?);\s*\1\+\+\s*\)\s*\{$/})[lang]);
        if(loop){const body=child(a);if(lang!=='py')finish();arr.push({...a,loop,body});continue}
        if(lang==='c'&&s==='return 0;'){arr.push({...a,ret:true});continue}
        if(lang==='c'&&!s.endsWith(';'))fail('문장 끝의 세미콜론이나 중괄호를 확인하세요.');
        arr.push({...a,s:s.replace(/;$/,'')})
      }return arr
    }
    function child(a){if(lang==='py'&&(!lines[pos]||lines[pos].indent<=a.indent))fail('다음 줄의 코드를 들여쓰기 하세요.');return block(lang==='py'?lines[pos].indent:0,true)}
    function finish(){if(lines[pos]?.s!==(lang==='m'?'end':'}'))fail('블록의 끝을 확인하세요.');pos++}
    function walk(nodes){for(const a of nodes){tick();lineNo=a.n;if(a.ret)return true;
      if(a.cond){if(walk(+evaluate(a.cond)?a.yes:a.no))return true}
      else if(a.loop){const l=a.loop,items=lang==='c'?seq(evaluate(l[2]),evaluate(l[4]),1,l[3]==='<='):evaluate(l[2]);if(!Array.isArray(items))fail('반복할 값의 범위를 확인하세요.');for(const v of items){tick();env.set(l[1],v);if(walk(a.body))return true}}
      else statement(a.s)
    }}
    walk(block(0));return {ok:true,text:output.join('').trimEnd(),values}
  }catch(e){return {ok:false,text:String(e.message).replace('행 · ','행에서 확인해 주세요\n'),values:[]}}
}
