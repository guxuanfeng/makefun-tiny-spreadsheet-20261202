import{readFileSync as R,writeFileSync as W,readdirSync as D,mkdirSync as M}from'fs';
const P=process.env,I=P.MAKEFUN_INPUT_DIR||'/input',O=P.MAKEFUN_OUTPUT_DIR||'/output';
const CL=c=>String.fromCharCode(65+c),RS=(c,r)=>CL(c)+(r+1);
const tN=v=>{if(typeof v!='string')return+v||0;let m=v.trim().match(/^([+-]?(\d+(\.\d*)?|\.\d+)([eE][+-]?\d+)?)(%)?$/);if(!m)throw'#VALUE!';let n=+m[1];return m[5]?n/100:n};
const tT=v=>v===undefined?'':typeof v=='string'?v:typeof v=='boolean'?v?'TRUE':'FALSE':''+(+v.toPrecision(15));
const tB=v=>{if(typeof v!='string')return !!v;let l=v.toLowerCase();if(l=='true')return true;if(l=='false')return false;throw'#VALUE!'};
function cV(a,b){if(typeof a=='string'){a=a.toLowerCase();b=b.toLowerCase()}return a<b?-1:a>b?1:0}
function cmp(op,a,b){if(a===undefined)a=DB(b);if(b===undefined)b=DB(a);let x='nsb'.indexOf(typeof a[0]),y='nsb'.indexOf(typeof b[0]),c=x!=y?x<y?-1:1:cV(a,b);return{'=':c==0,'<>':c!=0,'<':c<0,'>':c>0,'<=':c<=0,'>=':c>=0}[op]}
const DB=v=>typeof v=='boolean'?false:typeof v=='number'?0:'';
const DS=(y,m,d)=>{if(y<1900||y>9999)throw'#NUM!';let s=Math.round(Date.UTC(y,m-1,d)/864e5+25569);if(s<61||s>2958465)throw'#NUM!';return s};
const SD=(s,p)=>{if(s<61||s>2958465)throw'#NUM!';let d=new Date((s-25569)*864e5);return p==0?d.getUTCFullYear():p==1?d.getUTCMonth()+1:d.getUTCDate()};
const FI=v=>{if(!isFinite(v))throw'#NUM!';return v};
const FN=/^(SUM|AVERAGE|MIN|MAX|COUNT|IF|VLOOKUP|INDEX|MATCH|CONCAT|LEFT|RIGHT|LEN|DATE|YEAR|MONTH|DAY)$/;
const OP={'<>':1,'<=':1,'>=':1,'=':1,'<':1,'>':1,'&':2,'+':3,'-':3,'*':4,'/':4,'^':5};
const AC=(a,b,c)=>{if(a.length<b||a.length>c)throw'#VALUE!'};
function parse(f){
let i=0;
const sp=()=>{while(f[i]==' ')i++};
function rr(c,r){sp();if(f[i]==':'){i++;sp();let m=f.slice(i).match(/^\$?([A-Za-z])\$?(\d+)/);if(m){i+=m[0].length;let c2=m[1].toUpperCase().charCodeAt(0)-65,r2=+m[2]-1;if(c2<c){let t=c;c=c2;c2=t}if(r2<r){let t=r;r=r2;r2=t}return['R',c,r,c2,r2]}}return['r',c,r]}
function P(p){let x=U();for(;;){sp();let o=f.slice(i,i+2),q=OP[o],l=2;if(!q){o=f[i];q=OP[o];l=1}if(!q||q<p)break;i+=l;x=['o',o,x,P(q+1)]}return x}
function U(){sp();let c=f[i];if(c=='-'||c=='+'){i++;return['u',c,U()]}let x=pr();for(;;){sp();if(f[i]!='%')break;i++;x=['p',x]}return x}
function pr(){
sp();let c=f[i],m;
if(c=='('){i++;let x=P(1);sp();if(f[i]==')')i++;return x}
if(c=='"'){m=f.slice(i).match(/^"((?:""|[^"])*)"/);i+=m[0].length;return['s',m[1].replace(/""/g,'"')]}
if(m=f.slice(i).match(/^\d+(\.\d*)?/)){i+=m[0].length;return['n',+m[0]]}
if(m=f.slice(i).match(/^\$?([A-Za-z])\$?(\d+)/)){i+=m[0].length;return rr(m[1].toUpperCase().charCodeAt(0)-65,+m[2]-1)}
if(m=f.slice(i).match(/^[A-Za-z]+/)){let w=m[0].toUpperCase();i+=m[0].length;sp();
if(f[i]=='('){i++;let a=[];while(f[i]!=')'){a.push(P(1));sp();if(f[i]==',')i++}i++;return FN.test(w)?['c',w,a]:['N']}
return{TRUE:['b',true],FALSE:['b',false]}[w]||['N']}
return['N']}
return P(1)}
function RC(n){if(n[0]=='r')return[[RS(n[1],n[2])],1,1];if(n[0]=='R'){let o=[];for(let r=n[2];r<=n[4];r++)for(let c=n[1];c<=n[3];c++)o.push(RS(c,r));return[o,n[3]-n[1]+1,n[4]-n[2]+1]}return null}
function run(id){
const wb=R(`${I}/${id}/workbook.txt`,'utf8');
const cells=new Map(),fC=new Set();
for(let ln of wb.split('\n')){
if(!ln)continue;let t=ln.indexOf('\t');if(t<0)continue;
let ref=ln.slice(0,t),ct=ln.slice(t+1);
if(ct[0]=='='){cells.set(ref,parse(ct.slice(1)));fC.add(ref)}
else if(ct[0]=="'")cells.set(ref,ct.slice(1));
else if(ct=='TRUE'||ct=='FALSE')cells.set(ref,ct[0]=='T');
else if(/^-?\d+(\.\d+)?$/.test(ct))cells.set(ref,+ct);
else cells.set(ref,ct)}
const vis=new Set();
function val(ref){let cl=cells.get(ref);if(!Array.isArray(cl))return cl;if(vis.has(ref))throw'#CIRC!';vis.add(ref);try{return ev(cl)}finally{vis.delete(ref)}}
function lk(v,cs,ty){let b=-1;for(let i=0;i<cs.length;i++){let cv;try{cv=val(cs[i])}catch(_){continue}if(cv===undefined||typeof cv!=typeof v)continue;let c=cV(cv,v);if(ty==0){if(!c)return i}else if(c*ty<=0)b=i;else break}return b}
const NA=a=>Math.trunc(tN(ev(a)));
const BA=a=>tB(ev(a));
const RT=a=>{let T=RC(a);if(!T)throw'#VALUE!';return T};
function IT(ar,f){for(let a of ar){let T=RC(a);if(T){for(let r of T[0])f(val(r),1)}else f(ev(a),0)}}
function nums(ar){let ns=[];IT(ar,(v,r)=>{if(r){if(typeof v=='number')ns.push(v)}else ns.push(tN(v))});return ns}
function call(nm,ar){
if(/^(SUM|AVERAGE|MIN|MAX)$/.test(nm)){AC(ar,1,99);let ns=nums(ar),s=FI(ns.reduce((p,q)=>p+q,0));if(nm=='SUM')return s;if(nm=='AVERAGE'){if(!ns.length)throw'#DIV/0!';return s/ns.length}return ns.length?Math[nm=='MIN'?'min':'max'](...ns):0}
if(nm=='COUNT'){AC(ar,1,99);let n=0;IT(ar,(v,r)=>{try{if(r){if(typeof v=='number')n++}else{if(typeof v=='number'||typeof v=='boolean')n++;else if(typeof v=='string'){tN(v);n++}}}catch(_){}});return n}
if(nm=='CONCAT'){AC(ar,1,99);let s='';IT(ar,v=>{s+=tT(v)});return s}
if(nm=='IF'){AC(ar,2,3);if(BA(ar[0]))return ev(ar[1]);return ar.length==3?ev(ar[2]):false}
if(nm=='VLOOKUP'){AC(ar,3,4);let v=ev(ar[0]);let T=RT(ar[1]);let ci=NA(ar[2]),ap=ar.length==4?BA(ar[3]):true;if(ci<1)throw'#VALUE!';if(ci>T[1])throw'#REF!';let fc=T[0].filter((_,i)=>i%T[1]==0);let p=lk(v,fc,ap?1:0);if(p<0)throw'#N/A';return val(T[0][p*T[1]+ci-1])}
if(nm=='INDEX'){AC(ar,2,3);let T=RT(ar[0]);let x=NA(ar[1]),y=ar.length==3?NA(ar[2]):1;if(ar.length==2&&T[2]==1&&T[1]>1){y=x;x=1}if(x<1||y<1)throw'#VALUE!';if(x>T[2]||y>T[1])throw'#REF!';return val(T[0][(x-1)*T[1]+y-1])}
if(nm=='MATCH'){AC(ar,2,3);let v=ev(ar[0]);let T=RT(ar[1]);let ty=ar.length==3?Math.sign(NA(ar[2])):1;if(T[1]>1&&T[2]>1)throw'#N/A';let p=lk(v,T[0],ty);if(p<0)throw'#N/A';return p+1}
if(/^(LEFT|RIGHT)$/.test(nm)){AC(ar,1,2);let s=tT(ev(ar[0])),n=ar.length==2?NA(ar[1]):1;if(n<0)throw'#VALUE!';return nm=='LEFT'?s.slice(0,n):n==0?'':s.slice(-n)}
if(nm=='LEN'){AC(ar,1,1);return tT(ev(ar[0])).length}
if(nm=='DATE'){AC(ar,3,3);return DS(NA(ar[0]),NA(ar[1]),NA(ar[2]))}
if(/^(YEAR|MONTH|DAY)$/.test(nm)){AC(ar,1,1);return SD(NA(ar[0]),nm=='YEAR'?0:nm=='MONTH'?1:2)}}
function ev(n){
let t=n[0];
if('nsb'.includes(t))return n[1];
if(t=='r')return val(RS(n[1],n[2]));
if(t=='R')throw'#VALUE!';
if(t=='N')throw'#NAME?';
if(t=='p')return tN(ev(n[1]))/100;
if(t=='u')return n[1]=='-'?-tN(ev(n[2])):ev(n[2]);
if(t=='o'){let op=n[1];
if(op=='&')return tT(ev(n[2]))+tT(ev(n[3]));
if(OP[op]==1)return cmp(op,ev(n[2]),ev(n[3]));
let x=tN(ev(n[2])),y=tN(ev(n[3]));
if(op=='+')return FI(x+y);
if(op=='-')return FI(x-y);
if(op=='*')return FI(x*y);
if(op=='/'){if(y==0)throw'#DIV/0!';return FI(x/y)}
if(x==0&&y==0)throw'#NUM!';if(x==0&&y<0)throw'#DIV/0!';return FI(Math.pow(x,y))}
if(t=='c')return call(n[1],n[2]);
throw'#VALUE!'}
let out=[];
for(let f of fC){let s;try{let v=val(f);s=v===undefined?'0':typeof v=='number'?''+v:typeof v=='string'?JSON.stringify(v):v?'TRUE':'FALSE'}catch(e){s=e}out.push(f+'\t'+s)}
M(`${O}/${id}`,{recursive:true});
W(`${O}/${id}/values.txt`,out.join('\n')+'\n')}
for(let id of D(I).sort())run(id);
