import{mkdirSync,readdirSync,readFileSync,writeFileSync}from'node:fs';
const e=process.env,I=e.MAKEFUN_INPUT_DIR??'/input',OU=e.MAKEFUN_OUTPUT_DIR??'/output';
const T=v=>({t:1,v}),B=v=>({t:2,v}),E=v=>({t:4,v});
const[c1,c2,c3,c4,c5,c6,c7]=['#VALUE!','#DIV/0!','#REF!','#N/A','#NUM!','#NAME?','#CIRC!'];
function n(v){if(v.t>4)throw E(c1);if(!v.t)return v;if(v.t>1)return+v.v||0;const s=v.v.trim();if(!/^[+-]?(\d+\.?\d*|\.\d+)(e[+-]?\d+)?\s*%?$/i.test(s))throw E(c1);return+s.replace('%','')/(s.at(-1)==='%'?100:1)}
function t(v){if(v.t>4)throw E(c1);if(v.t===1)return v;if(v.t>1)return T(v.t===2?(v.v?'TRUE':'FALSE'):'');return T(+v.toPrecision(15)+'')}
function b(v){if(v.t>4)throw E(c1);if(v.t!==1)return v.t===2?v:B(v&&v.t!==3);const l=v.v.toLowerCase();if(l==='true'||l==='false')return B(l==='true');throw E(c1)}
function C(a,b){if(a.t!==b.t)return(a.t|0)-(b.t|0);if(a.t===1){const u=a.v.toLowerCase(),w=b.v.toLowerCase();return(u>w)-(u<w)}return(a.v??a)-(b.v??b)}
const z=x=>x===1?T(''):x?B(false):0;
function O(o,a,b){if(a.t>4||b.t>4)throw E(c1);if(a.t===3)a=z(b.t);else if(b.t===3)b=z(a.t);const c=C(a,b);return B(c?c<0?o<'=':o.includes('>'):o.includes('='))}
function A(o,a,b){const x=n(a),y=n(b);let r={'+':x+y,'-':x-y,'*':x*y,'/':x/y,'^':x**y}[o];if(o==='/'&&!y)throw E(c2);if(o==='^'){if(!x&&!y)throw E(c5);if(!x&&y<0)throw E(c2);if(r!==r)throw E(c5)}if(!isFinite(r))throw E(c5);return r}
let D;
function RG(a,f){for(let r=a[0];r<=a[2];r++)for(let c=a[1];c<=a[3];c++)f(c,r)}
function P(src,refs){const q=[];for(const m of src.matchAll(/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Za-z]\$?\d+)|([A-Za-z]+)|(<>|<=|>=|[%&(-/:-<=>^]))/g)){let g=m.findIndex((x,i)=>i&&x!=null);if(g<0)break;let v=m[g];if(g===1)q.push(+v);else if(g===2)q.push(T(v.slice(1,-1).replace(/""/g,'"')));else if(g===3){const u=v.replace(/\$/g,''),r=+u.slice(1);if(r>0&&r<1000)q.push(['r',(u.charCodeAt(0)&31)-1,r-1]);else q.push(['w',v])}else q.push(g===4?['w',v]:v)}let p=0;const k=()=>q[p],j=()=>q[p++],o=v=>q[p]===v;
function pr(){const t=k();if(typeof t==='string'&&'-+'.includes(t)){j();return['u',t,pr()]}j();if(t===undefined)return E(c6);let x;if(typeof t==='number'||t.t===1)x=t;else if(t[0]==='r'){if(o(':')){j();const u=j();if(u&&u[0]==='r'){x=['g',[Math.min(t[2],u[2]),Math.min(t[1],u[1]),Math.max(t[2],u[2]),Math.max(t[1],u[1])]];RG(x[1],(c,r)=>D[r*26+c]?.s&&refs.add(r*26+c))}else return E(c6)}else{const y=t[2]*26+t[1];D[y]?.s&&refs.add(y);x=t}}else if(t==='('){x=e2();if(o(')'))j()}else if(t[0]==='w'){const w=t[1].toLowerCase();if(w==='true'||w==='false')x=B(w==='true');else if(o('(')){j();const a=[];for(;;){a.push(e2());if(o(','))j();else break}if(o(')'))j();x=['c',w,a]}else return E(c6)}else return E(c6);while(o('%')){j();x=['q',x]}return x}
function e2(bp=1){let l=pr();for(;;){const t=k();if(typeof t!=='string'||',):'.includes(t))break;const o=t,p='233445'['&+-*/^'.indexOf(o)]|0||1;if(p<bp)break;j();l=['2',o,l,e2(p+1)]}return l}
return e2()}
function G(c,r){const x=D[r*26+c];if(!x)return{t:3};if(!x.s)return x;if(x.c)throw E(c7);if(x.m!==undefined){if(x.m.t===4)throw x.m;return x.m}try{const v=V(x.a);if(v.t>4)throw E(c1);x.m=v;return v}catch(y){if(y.t===4)x.m=y;throw y}}
function W(z){let o;return z[0]==='r'?[G(z[1],z[2])]:z[0]==='g'?(o=[],RG(z[1],(c,r)=>o.push(G(c,r))),o):null}
function J(z){return Math.trunc(n(V(z)))}
function L(v,s,q){let f=-1;for(let i=0;i<s.length;i++){const c=s[i];if(c.t!==v.t)continue;const d=C(c,v);if(!q){if(!d)return i}else{if(q*d>0)break;f=i}}return f}
function S(i,a){let s=0,c=0,A=1/0,Z=-1/0;const d=v=>{s+=v;c++;A=v<A?v:A;Z=v>Z?v:Z};for(const g of a)for(const v of W(g)||[n(V(g))])if(!v.t)d(v);if(!isFinite(s))throw E(c5);if(i===1&&!c)throw E(c2);return i===0?s:i===1?s/c:!c?0:i===2?A:Z}
function $(z){const v=V(z);if(v.t>4)throw E(c1);if(v.t===3)throw E(c4);return v}
const R=u=>{if(u[0]!=='r'&&u[0]!=='g')throw E(c1);return u[0]==='g'?u[1]:[u[2],u[1],u[2],u[1]]};
function LR(a,r){const s=t(V(a[0])).v,m=a[1]?J(a[1]):1;if(m<0)throw E(c1);return T(r?m?s.slice(-m):'':s.slice(0,m))}
function YMD(a,w){const s=n(V(a[0]))|0;if(s<61||s>2958465)throw E(c5);return+new Date((s-25569)*864e5).toISOString().slice(0,10).split('-')[w]}
const FN={count:[1,,a=>{let c=0;for(const g of a){if('rg'.includes(g[0])){const A=R(g);RG(A,(x,y)=>{try{if(!G(x,y).t)c++}catch{}})}else try{if(V(g).t!==3){n(V(g));c++}}catch{}}return c}],if:[2,3,a=>b(V(a[0])).v?V(a[1]):a[2]?V(a[2]):B(false)],vlookup:[3,4,a=>{const v=$(a[0]),A=R(a[1]),x=J(a[2]),q=a[3]?b(V(a[3])).v?1:0:1;if(x<1||x>A[3]-A[1]+1)throw E(x<1?c1:c3);const s=[];for(let r=A[0];r<=A[2];r++)try{s.push(G(A[1],r))}catch{};const i=L(v,s,q);if(i<0)throw E(c4);return G(A[1]+x-1,A[0]+i)}],index:[2,3,a=>{const A=R(a[0]),h=A[2]-A[0]+1,w=A[3]-A[1]+1,x=J(a[1]);let r=x,c=1;if(a.length===2){if(h===1&&w>1){r=1;c=x}}else c=J(a[2]);if(r<1||c<1)throw E(c1);if(r>h||c>w)throw E(c3);return G(A[1]+c-1,A[0]+r-1)}],match:[2,3,a=>{const v=$(a[0]),A=R(a[1]);const q=a.length===3?Math.sign(J(a[2])):1;if(A[2]>A[0]&&A[3]>A[1])throw E(c4);const s=[];RG(A,(c,r)=>{try{s.push(G(c,r))}catch{}});const i=L(v,s,q);if(i<0)throw E(c4);return i+1}],concat:[1,,a=>{let s='';for(const g of a)for(const v of W(g)||[V(g)])s+=t(v).v;return T(s)}],left:[1,2,a=>LR(a,0)],right:[1,2,a=>LR(a,1)],len:[1,1,a=>t(V(a[0])).v.length],date:[3,3,a=>{const[y,m,d]=a.map(J);if(y<1900||y>9999)throw E(c5);const s=Date.UTC(y,m-1,d)/864e5+25569;if(!(s>=61&&s<=2958465))throw E(c5);return s}]};
['sum','average','min','max'].forEach((f,i)=>FN[f]=[1,,a=>S(i,a)]);
['year','month','day'].forEach((f,i)=>FN[f]=[1,1,a=>YMD(a,i)]);
function V(z){if(!Array.isArray(z))return z;switch(z[0]){
case'r':return G(z[1],z[2]);
case'g':return{t:5};
case'q':return n(V(z[1]))/100
case'u':{const x=V(z[2]);if(x.t>4)throw E(c1);return z[1]==='+'?x:-n(x)}
case'2':{const a=V(z[2]),c=V(z[3]),o=z[1];if(o==='&')return T(t(a).v+t(c).v);return'=<>'.includes(o[0])?O(o,a,c):A(o,a,c)}
case'c':{const f=FN[z[1]];if(!f)throw E(c6);const a=z[2];if(a.length<f[0]||a.length>f[1])throw E(c1);return f[2](a)}}}
function H(s){D={};const R=/([A-Z]\d+)\t(.*)/g;let m;while(m=R.exec(s)){const w=m[2];D[(+m[1].slice(1)-1)*26+(m[1].charCodeAt(0)-65)]=w[0]==='='?{s:w.slice(1),f:m[1]}:w[0]==="'"?T(w.slice(1)):w==='TRUE'||w==='FALSE'?B(w==='TRUE'):w&&+w==w?+w:T(w)}}
function X(k,f,s=new Set){for(const x of f){if(x===k||!s.has(x)&&s.add(x)&&X(k,D[x].r,s))return true}return false}
for(const id of readdirSync(I)){H(readFileSync(I+'/'+id+'/workbook.txt'));const o=[];for(const k in D){const x=D[k];if(!x.s)continue;x.r=new Set;x.a=P(x.s,x.r);o.push(+k)}for(const k of o)if(X(k,D[k].r))D[k].c=1;let w='';for(const k of o){let v;try{v=G(k%26,(k/26)|0)}catch(y){v=y.t===4?y:E(c1)}w+=D[k].f+'\t'+[''+v,'"'+v.v+'"',v.v?'TRUE':'FALSE','0',v.v][v.t|0]+'\n'}const d=OU+'/'+id;mkdirSync(d,{recursive:!0});writeFileSync(d+'/values.txt',w)}
