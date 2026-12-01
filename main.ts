import*as fs from'node:fs';
const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output';
const fl=Math.floor,tr=Math.trunc,mn=Math.min,mx=Math.max;
const e=c=>({c}),K=v=>v!==null&&typeof v=='object'&&typeof v.c=='string',F=x=>Number.isFinite(x)?x:th(e('#NUM!')),th=v=>{throw v};
const X=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d?\d?(?::\$?[A-Z]\$?[1-9]\d?\d?)?)(?![A-Za-z0-9_.(])|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
let T=[],i=0,DS=[];
function Z(s){T=[];X.lastIndex=0;while(X.lastIndex<s.length){const m=X.exec(s);if(!m)break;let k=0;while(m[k+1]===undefined)k++;let v=m[k+1];if(k==1)v=v.slice(1,-1).replaceAll('""','"');else if(k==3)v=v.toUpperCase();else if(k==0)v=+v;T.push([k,v])}i=0}
const o=v=>i<T.length&&T[i][0]==4&&T[i][1]==v;
function b(n,a){let x=n();while(i<T.length&&a.includes(T[i][1])){const s=T[i++][1];x=['b',s,x,n()]}return x}
function Y(k){return k>4?P():b(()=>Y(k+1),[['=','<>','<','>','<=','>='],['&'],['+','-'],['*','/'],['^']][k])}
function P(){let a=U();while(o('%')){i++;a=['p',a]}return a}
function U(){if(o('-')||o('+')){const s=T[i++][1];return['u',s,U()]}return R()}
const c=s=>[s.charCodeAt(0)-64,+s.slice(1)];
function R(){const t=T[i++];if(t[0]<2)return['n',t[1]];if(t[0]==2){const[p,s]=t[1].replaceAll('$','').split(':'),a=c(p);if(s===undefined){DS.push([a[0],a[1],a[0],a[1]]);return['r',a[0],a[1]]}const d=c(s),q=[mn(a[0],d[0]),mn(a[1],d[1]),mx(a[0],d[0]),mx(a[1],d[1])];DS.push(q);return['R',...q]}if(t[0]==3){if(o('(')){i++;const a=[];if(!o(')'))do{a.push(Y(0))}while(o(',')&&i++);if(!o(')'))throw 0;i++;return['f',t[1],a]}return t[1]=='TRUE'?['n',true]:t[1]=='FALSE'?['n',false]:['w',t[1]]}const x=Y(0);if(!o(')'))throw 0;i++;return x}
const J=/^\s*([+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
function N(v){if(typeof v=='string'){const m=J.exec(v);return m?m[2]=='%'?+m[1]/100:+m[1]:th(e('#VALUE!'))}return v===null?0:+v}
function S(v){if(typeof v=='string')return v;if(v===null)return'';return typeof v=='boolean'?(v?'TRUE':'FALSE'):v===0?'0':''+Number(v.toPrecision(15))}
function B(v){if(typeof v=='string'){const u=v.toUpperCase();return u=='TRUE'?true:u=='FALSE'?false:th(e('#VALUE!'))}return typeof v=='boolean'?v:v===null?false:v!==0}
const r=v=>typeof v=='number'?0:typeof v=='string'?1:2;
const H=v=>typeof v=='number'?0:typeof v=='string'?'':false;
function V(a,b){a??=H(b);b??=H(a);const x=r(a),y=r(b);if(x!==y)return x<y?-1:1;if(x==1){const p=a.toLowerCase(),s=b.toLowerCase();return p<s?-1:p>s?1:0}return a<b?-1:a>b?1:0}
function d(y,m,a){y-=m<=2?1:0;const t=fl(y/400),n=y-t*400;return t*146097+n*365+fl(n/4)-fl(n/100)+fl((153*(m+(m>2?-3:9))+2)/5)+a-1-719468}
function g(z){z+=719468;const t=fl(z/146097),n=z-t*146097,s=fl((n-fl(n/1460)+fl(n/36524)-fl(n/146096))/365),c=n-(365*s+fl(s/4)-fl(s/100)),f=fl((5*c+2)/153),m=f+(f<10?3:-9);return[s+t*400+(m<=2?1:0),m,c-fl((153*f+2)/5)+1]}
const Q=d(1899,12,30);
let m,f,y;
function w(c,r){const x=m.get(r*32+c);if(!x)return null;if(!x.f)return x.v;if(y.has(x))return e('#CIRC!');if(x.val===undefined){try{x.val=z(x.ast)??0}catch(v){if(!K(v))throw v;x.val=v}}return x.val}
function cc(){y=new Set();for(const s of f){const v=new Set(),t=[s];while(t.length){const c=t.pop();for(const q of c.rects)for(const g of f){if(g.c<q[0]||g.c>q[2]||g.r<q[1]||g.r>q[3]||v.has(g))continue;if(g===s){y.add(s);continue}v.add(g);t.push(g)}}}}
function j(n){return n[0]=='R'?n:n[0]=='r'?['R',n[1],n[2],n[1],n[2]]:null}
function a(q){const t=[];for(let r=q[2];r<=q[4];r++)for(let c=q[1];c<=q[3];c++)t.push(w(c,r));return t}
function k(v,l,s){let n=-1;for(let o=0;o<l.length;o++){const x=l[o];if(x===null||K(x)||r(x)!=r(v))continue;const q=V(x,v);if(s===0){if(q===0)return o}else if(s==1?q<=0:q>=0)n=o;else break}return n}
function n(A,l){const t=S(z(A[0]));let s=1;if(A.length==2)s=tr(N(z(A[1])));if(s<0)return e('#VALUE!');return l?t.slice(0,s):s===0?'':t.slice(-s)}
function p(A,k){let s=fl(N(z(A[0])));return s<61||s>2958465?th(e('#NUM!')):g(s+Q)[k]}
const AC={IF:23,VLOOKUP:34,INDEX:23,MATCH:23,LEFT:12,RIGHT:12,LEN:11,DATE:33,YEAR:11,MONTH:11,DAY:11};
function L(A,s){const A2=AC[A];if(A2&&(s.length<(A2/10|0)||s.length>A2%10))return e('#VALUE!');switch(A){
case 'SUM':case 'AVERAGE':case 'MIN':case 'MAX':{const t=[];for(const n of s){const q=j(n);if(q){for(const v of a(q)){if(K(v))th(v);if(typeof v=='number')t.push(v)}}else t.push(N(z(n)))}let u=0;for(const n of t)u+=n;if(A=='MIN')return t.length?mn(...t):0;if(A=='MAX')return t.length?mx(...t):0;return A=='SUM'?F(u):t.length?F(u/t.length):th(e('#DIV/0!'))}
case 'COUNT':{let t=0;for(const n of s){const q=j(n);if(q){for(const v of a(q))if(typeof v=='number')t++}else{let v;try{v=z(n)}catch(_){continue}if(typeof v=='number')t++;else if(typeof v=='boolean')t++;else if(typeof v=='string'&&J.test(v))t++}}return t}
case 'IF':{const t=B(z(s[0]));return t?z(s[1]):s.length==3?z(s[2]):false}
case 'VLOOKUP':{const v=z(s[0]);if(v===null)return e('#N/A');const q=j(s[1]);if(!q)return e('#VALUE!');const c=tr(N(z(s[2])));const t=s.length==4?B(z(s[3])):true;if(c<1)return e('#VALUE!');if(c>q[3]-q[1]+1)return e('#REF!');const o=k(v,a(['R',q[1],q[2],q[1],q[4]]),t?1:0);return o<0?e('#N/A'):w(q[1]+c-1,q[2]+o)}
case 'INDEX':{const q=j(s[0]);if(!q)return e('#VALUE!');let c=tr(N(z(s[1])));let o=1;if(s.length==3)o=tr(N(z(s[2])));else if(q[2]==q[4]&&q[3]>q[1]){o=c;c=1}if(c<1||o<1)return e('#VALUE!');if(c>q[4]-q[2]+1||o>q[3]-q[1]+1)return e('#REF!');return w(q[1]+o-1,q[2]+c-1)}
case 'MATCH':{const v=z(s[0]);if(v===null)return e('#N/A');const q=j(s[1]);if(!q)return e('#VALUE!');let t=1;if(s.length==3)t=Math.sign(tr(N(z(s[2]))));if(q[2]!=q[4]&&q[1]!=q[3])return e('#N/A');const o=k(v,a(q),t);return o<0?e('#N/A'):o+1}
case 'CONCAT':{let t='';for(const n of s){const q=j(n),v=q?a(q):[z(n)];for(const x of v){if(K(x))th(x);t+=S(x)}}return t}
case 'LEFT':case 'RIGHT':return n(s,A=='LEFT');
case 'LEN':return S(z(s[0])).length
case 'DATE':{const x=[];for(const n of s)x.push(tr(N(z(n))));const[y,m,o]=x;if(y<1900||y>9999)return e('#NUM!');const u=y*12+(m-1),Y=fl(u/12),v=d(Y,u-Y*12+1,1)+(o-1)-Q;return v<61||v>2958465?th(e('#NUM!')):v}
case 'YEAR':return p(s,0);
case 'MONTH':return p(s,1);
case 'DAY':return p(s,2);
default:return e('#NAME?')}}
function E(o,l,r){const a=z(l);if(o=='&')return S(a)+S(z(r));if('=<><><=>='.includes(o)){const b=z(r),c=V(a,b);return{'=':c==0,'<>':c!=0,'<':c<0,'>':c>0,'<=':c<=0,'>=':c>=0}[o]}const x=N(a),y=N(z(r));if('+-*/'.includes(o))return F(o=='+'?x+y:o=='-'?x-y:o=='*'?x*y:y==0?th(e('#DIV/0!')):x/y);if(x==0)return y==0?e('#NUM!'):y<0?e('#DIV/0!'):0;return Number.isNaN(x**y)?e('#NUM!'):F(x**y)}
function z(n){switch(n[0]){case 'n':return n[1];case 'w':return th(e('#NAME?'));case 'r':{const v=w(n[1],n[2]);if(K(v))throw v;return v}case 'R':return th(e('#VALUE!'));case 'u':{const v=z(n[2]);return n[1]=='+'?v:-N(v)||0}case 'p':return N(z(n[1]))/100;case 'f':{const v=L(n[1],n[2]);if(K(v))throw v;return v}default:return E(n[1],n[2],n[3])}}
function u(v){return K(v)?v.c:typeof v=='boolean'?(v?'TRUE':'FALSE'):typeof v=='string'?JSON.stringify(v):v===null?'0':''+(v||0)}
function l(t){m=new Map();f=[];for(const s of t.split('\n')){if(!s)continue;const n=s.indexOf('\t'),c=s.slice(0,n),o=s.slice(n+1),x={c:c.charCodeAt(0)-64,r:+c.slice(1),ref:c,f:o[0]=='='};if(x.f){DS=[];Z(o.slice(1));x.ast=Y(0);x.rects=DS;f.push(x)}else x.v=o[0]=="'"?o.slice(1):o=='TRUE'?true:o=='FALSE'?false:/^-?\d+(\.\d+)?$/.test(o)?+o:o;m.set(x.r*32+x.c,x)}cc();return f.map(s=>s.ref+'\t'+u(w(s.c,s.r))+'\n').join('')}
for(const id of fs.readdirSync(I).sort()){fs.mkdirSync(O+'/'+id,{recursive:true});fs.writeFileSync(O+'/'+id+'/values.txt',l(fs.readFileSync(I+'/'+id+'/workbook.txt','utf8')))}
