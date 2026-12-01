import{mkdirSync,readdirSync,readFileSync,writeFileSync}from'node:fs';
const{MAKEFUN_INPUT_DIR:I='/input',MAKEFUN_OUTPUT_DIR:O='/output'}=process.env;
const vE={e:'#VALUE!'},dE={e:'#DIV/0!'},rE={e:'#REF!'},nE={e:'#NAME?'},aE={e:'#N/A'},uE={e:'#NUM!'},cE={e:'#CIRC!'};
const q=v=>v&&typeof v=='object'&&typeof v.e=='string',fi=x=>Number.isFinite(x)?x:uE;
const N=v=>typeof v=='number',S=v=>typeof v=='string',B=v=>typeof v=='boolean';
const E=v=>{if(q(v))throw v;return v};
const TR=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![A-Za-z0-9_.(])|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/g;
function tk(s){return[...s.matchAll(TR)].map(m=>{let k=1;while(m[k]===undefined)k++;const v=m[k];return k===1?['n',+v]:k===2?['s',v.slice(1,-1).replaceAll('""','"')]:k===3?['r',v.replaceAll('$','')]:k===4?['w',v.toUpperCase()]:['o',v]})}
const rc=s=>[s.charCodeAt(0)-64,+s.slice(1)];
function pa(s){const t=tk(s);let i=0,rf=[];
const O=v=>t[i]!==undefined&&t[i][0]=='o'&&t[i][1]==v;
const bn=(n,o)=>()=>{let a=n();while(t[i]!==undefined&&t[i][0]=='o'&&o.includes(t[i][1]))a=['b',t[i++][1],a,n()];return a};
const pr=()=>{const x=t[i++];if(x[0]=='n'||x[0]=='s')return['l',x[1]];if(x[0]=='r'){const p=x[1].split(':'),A=rc(p[0]),B=rc(p[1]||p[0]),n=p.length<2?['r',A[0],A[1]]:['g',Math.min(A[0],B[0]),Math.min(A[1],B[1]),Math.max(A[0],B[0]),Math.max(A[1],B[1])];rf.push(n);return n}if(x[0]=='w'){if(O('(')){i++;const a=[];if(!O(')'))do{a.push(cm())}while(O(',')&&(i++,1));i++;return['f',x[1],a]}return x[1]=='TRUE'?['l',!0]:x[1]=='FALSE'?['l',!1]:['x',x[1]]}const e=cm();i++;return e};
const pc=()=>{let a=O('-')||O('+')?['n',t[i++][1],pc()]:pr();while(O('%')){i++;a=['p',a]}return a};
const cm=bn(bn(bn(bn(bn(pc,['^']),['*','/']),['+','-']),['&']),['=','<>','<','>','<=','>=']);
const a=cm();a.R=rf;return a}
const EP=Date.UTC(1899,11,30),DS=864e5;
const dy=(y,m,d)=>(Date.UTC(y,m-1,d)-EP)/DS;
const cv=z=>{const t=new Date(EP+z*DS);return[t.getUTCFullYear(),t.getUTCMonth()+1,t.getUTCDate()]};
const NR=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const tN=v=>(E(v),N(v)?v:v===null?0:B(v)?(v?1:0):(m=>m?m[2]?+m[1]/100:+m[1]:E(vE))(NR.exec(v)));
const tT=v=>(E(v),S(v)?v:v===null?'':B(v)?(v?'TRUE':'FALSE'):v===0?'0':String(+v.toPrecision(15)));
const tB=v=>(E(v),B(v)?v:v===null?false:N(v)?v!==0:v.toUpperCase()=='TRUE'?true:v.toUpperCase()=='FALSE'?false:E(vE));
const rk=v=>N(v)?0:S(v)?1:2;
function od(a,b){const x=a===null?rk(b):rk(a),y=b===null?rk(a):rk(b);if(x!==y)return x<y?-1:1;if(a===null)a=x===0?0:x===1?'':false;if(b===null)b=y===0?0:y===1?'':false;if(x===1){const p=a.toLowerCase(),s=b.toLowerCase();return(p>s)-(p<s)}return Math.sign(a-b)}
function lk(v,l,t){let f=-1;for(let k=0;k<l.length;k++){const x=l[k];if(x===null||q(x)||rk(x)!==rk(v))continue;const o=od(x,v);if(t===0){if(o===0)return k}else if(t===1?o<=0:o>=0)f=k;else break}return f}
const ac=(a,l,h)=>{if(a.length<l||a.length>h)throw vE};
function wb(text){
const C=new Map(),R=[];
for(const l of text.split('\n').filter(Boolean)){const[r,s]=l.split('\t'),[c,n]=rc(r),x={c,r:n};if(s[0]==='='){x.a=pa(s.slice(1));R.push([r,c,n])}else x.v=s[0]==="'"?s.slice(1):s==='TRUE'?true:s==='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s;C.set(n*32+c,x)}
const F=[...C.values()].filter(x=>x.a);
for(const f of F){const o=new Set();for(const n of f.a.R){if(n[0]==='r'){const g=C.get(n[2]*32+n[1]);if(g&&g.a)o.add(g)}else if(n[0]==='g')for(const g of F)if(g.c>=n[1]&&g.c<=n[3]&&g.r>=n[2]&&g.r<=n[4])o.add(g)}f.d=o}
const cc=new Set();
for(const s of F){const seen=new Set(),st=[...s.d];while(st.length){const v=st.pop();if(v===s){cc.add(s);break}if(!seen.has(v)){seen.add(v);st.push(...v.d)}}}
function cvl(c,r){const x=C.get(r*32+c);if(!x)return null;if(!x.a)return x.v;if(cc.has(x))return cE;if(x.v===undefined){try{x.v=ev(x.a)??0}catch(e){x.v=e}}return x.v}
const rt=n=>n[0]==='g'?{c1:n[1],r1:n[2],c2:n[3],r2:n[4]}:n[0]==='r'?{c1:n[1],r1:n[2],c2:n[1],r2:n[2]}:null;
function co({c1,r1,c2,r2}){const o=[];for(let r=r1;r<=r2;r++)for(let c=c1;c<=c2;c++)o.push(cvl(c,r));return o}
function nm(a){const o=[];for(const x of a){const g=rt(x);for(const v of g!==null?co(g):[tN(ev(x))]){E(v);if(N(v))o.push(v)}}return o}
function sd(a,l){ac(a,1,2);const t=E(tT(ev(a[0])));const n=a.length===2?en(a[1]):1;if(q(n))return n;if(n<0)return vE;return l?t.slice(0,n):t.slice(t.length-n)}
function pt(a,k){ac(a,1,1);const n=E(en(a[0]));if(n<61||n>2958465)return uE;return cv(n)[k]}
const en=a=>Math.trunc(tN(ev(a))),ag=f=>a=>f(nm(a));
const G={
SUM:ag(x=>fi(x.reduce((p,c)=>p+c,0))),
AVERAGE:ag(x=>x.length?fi(x.reduce((p,c)=>p+c,0)/x.length):dE),
MIN:ag(x=>x.length?Math.min(...x):0),
MAX:ag(x=>x.length?Math.max(...x):0),
COUNT:a=>{let n=0;for(const x of a){const g=rt(x);for(const v of g!==null?co(g):[ev(x)])if(N(v)||g===null&&(B(v)||S(v)&&NR.test(v)))n++}return n},
IF:a=>{ac(a,2,3);const c=E(tB(ev(a[0])));if(c)return ev(a[1]);return a.length===3?ev(a[2]):false},
VLOOKUP:a=>{ac(a,3,4);const v=E(ev(a[0]))??E(aE);const g=rt(a[1])??E(vE);const c=E(en(a[2]));const p=E(a.length<4||tB(ev(a[3])));if(c<1||c>g.c2-g.c1+1)throw c<1?vE:rE;const k=lk(v,co({...g,c2:g.c1}),p?1:0);return k<0?E(aE):cvl(g.c1+c-1,g.r1+k)},
INDEX:a=>{ac(a,2,3);const g=rt(a[0])??E(vE);let r=E(en(a[1]));let c=E(a.length===3?en(a[2]):1);if(a.length<3&&g.r1===g.r2&&g.c2>g.c1){c=r;r=1}if(r<1||c<1)return vE;if(r>g.r2-g.r1+1||c>g.c2-g.c1+1)return rE;return cvl(g.c1+c-1,g.r1+r-1)},
MATCH:a=>{ac(a,2,3);const v=E(ev(a[0]))??E(aE);const g=rt(a[1])??E(vE);let t=E(a.length===3?en(a[2]):1);t=Math.sign(t);if(g.r1!==g.r2&&g.c1!==g.c2)return aE;const k=lk(v,co(g),t);return k<0?aE:k+1},
CONCAT:a=>{let s='';for(const x of a){const g=rt(x);for(const v of g!==null?co(g):[ev(x)])s+=tT(v)}return s},
LEFT:a=>sd(a,true),
RIGHT:a=>sd(a,false),
LEN:a=>{ac(a,1,1);return tT(ev(a[0])).length},
DATE:a=>{ac(a,3,3);const y=E(en(a[0]));const m=E(en(a[1]));const d=E(en(a[2]));if(y<1900||y>9999)return uE;const s=dy(y,m,d);return s<61||s>2958465?uE:s},
YEAR:a=>pt(a,0),
MONTH:a=>pt(a,1),
DAY:a=>pt(a,2)};
function ev(n){switch(n[0]){case'l':return n[1];case'r':return E(cvl(n[1],n[2]));case'g':throw vE;case'x':throw nE;case'n':{const v=ev(n[2]),x=tN(v);return n[1]==='+'?v:-x}case'p':return tN(ev(n[1]))/100;case'f':{const f=G[n[1]];return f?f(n[2]):nE}case'b':return bn2(n[1],ev(n[2]),ev(n[3]))}}
function bn2(op,a,b){if(op==='&'){const s=E(tT(a)),t=E(tT(b));return s+t}if('<=>'.includes(op[0])){const o=od(a,b);return op==='='?o===0:op==='<>'?o!==0:op==='<'?o<0:op==='>'?o>0:op==='<='?o<=0:o>=0}const x=E(tN(a)),y=E(tN(b));if(op==='/')return y===0?dE:fi(x/y);if(op==='^'){const p=Math.pow(x,y);return x===0&&y===0?uE:x===0&&y<0?dE:Number.isNaN(p)?uE:fi(p)}return fi(op==='+'?x+y:op==='-'?x-y:x*y)}
const fm=v=>q(v)?v.e:B(v)?(v?'TRUE':'FALSE'):S(v)?JSON.stringify(v):''+v;
return R.map(([r,c,n])=>r+'\t'+fm(cvl(c,n))+'\n').join('')}
for(const id of readdirSync(I).sort()){const d=O+'/'+id;mkdirSync(d,{recursive:true});writeFileSync(d+'/values.txt',wb(readFileSync(I+'/'+id+'/workbook.txt','utf8')))}
