import{mkdirSync,readdirSync,readFileSync,writeFileSync}from'node:fs';
const I=process.env.MAKEFUN_INPUT_DIR||'/input',O=process.env.MAKEFUN_OUTPUT_DIR||'/output';
const EC='#VALUE!|#N/A|#REF!|#NUM!|#DIV/0!|#NAME?|#CIRC!'.split('|'),e=c=>{throw{e:EC[c]}},J=v=>v&&typeof v=='object',E2=v=>{if(J(v))throw v;return v;};
const S=(v,k)=>{if(J(v))throw v;if(typeof v=='number')return k?k-1?v!==0:`${+v.toPrecision(15)}`:v;if(typeof v=='boolean')return k?k-1?v:v?'TRUE':'FALSE':v?1:0;if(v==null)return k?k-1?false:'':0;if(k==1)return v;if(k==2){v=v.toLowerCase();if(v=='true')return true;if(v=='false')return false;e(0);}let s=v.trim(),p=s.endsWith('%');if(p)s=s.slice(0,-1);if(!/^[+-]?(\d+\.?\d*|\.\d+)([eE][+-]?\d+)?$/.test(s))e(0);return p?+s/100:+s;};
const N=v=>S(v,0),X=v=>S(v,1),B=v=>S(v,2);
const D=k=>[k.charCodeAt(0)-65,+k.slice(1)];
const Q=(c,r)=>String.fromCharCode(65+c)+r;
let C,V,Y,RF;
const G=(k,c=C.get(k))=>!c?null:c.f?Z(k):c.v;
const Z=k=>{if(V.has(k))return V.get(k);if(Y.has(k))return V.set(k,{e:EC[6]}),V.get(k);let v;try{v=W(C.get(k).f);}catch(o){v=o;}return V.set(k,v),v;};
const sm=(a,b)=>typeof a=='number'?a<b?-1:a>b?1:0:typeof a=='string'?(a=a.toLowerCase(),b=b.toLowerCase(),a<b?-1:a>b?1:0):a===b?0:a?1:-1;
const rk=v=>typeof v=='number'?0:typeof v=='string'?1:2;
const K=(a,b,o)=>{if(a==null)a=typeof b=='number'?0:typeof b=='string'?'':false;if(b==null)b=typeof a=='number'?0:typeof a=='string'?'':false;const d=typeof a==typeof b?sm(a,b):rk(a)-rk(b);return o=='='?d==0:o=='<>'?d!=0:o=='<'?d<0:o=='>'?d>0:o=='<='?d<=0:d>=0;};
const R=a=>{if(a[0]!='R'&&a[0]!='r')return null;const A=D(a[1]),B=a[0]=='R'?A:D(a[2]);return[Math.min(A[0],B[0]),Math.min(A[1],B[1]),Math.max(A[0],B[0]),Math.max(A[1],B[1])];};
const A=a=>{const r=R(a);if(!r)return null;const o=[];for(let y=r[1],x;y<=r[3];y++)for(x=r[0];x<=r[2];x++)o.push(G(Q(x,y)));return o;};
const L=(v,cs,ty)=>{let b=-1;for(let i=0;i<cs.length;i++){const c=cs[i];if(c==null||J(c)||typeof c!==typeof v)continue;const d=sm(c,v);if(!ty){if(!d)return i;}else{if(ty>0?d>0:d<0)break;b=i;}}return ty?b:-1;};
const W=a=>{const t=a[0];if('nsb'.includes(t))return a[1];if(t=='N')e(5);if(t=='V')e(0);if(t=='R')return G(a[1]);if(t=='r')e(0);if(t=='g')return -N(W(a[1]));if(t=='p')return N(W(a[1]))/100;if(t=='F')return F(a[1],a[2]);if(t=='&')return X(W(a[1]))+X(W(a[2]));if('<=><>='.includes(t)){const l=E2(W(a[1])),r=E2(W(a[2]));return K(l,r,t);}const l=E2(W(a[1])),x=N(l),r=E2(W(a[2])),y=N(r);let z=t=='+'?x+y:t=='-'?x-y:t=='*'?x*y:t=='/'?(y?x/y:e(4)):!x&&!y?e(3):!x&&y<0?e(4):Math.pow(x,y);if(!isFinite(z))e(3);return z;};
const EP=Date.UTC(1899,11,30);
const IA=a=>Math.trunc(N(W(a)));
const AC=(g,a,b)=>{if(g.length<a||g.length>b)e(0);};
const CL=g=>{const o=[];for(const a of g){const cs=A(a);if(cs){for(const v of cs)o.push([v,1]);continue;}try{o.push([W(a),0]);}catch(e){o.push([e,2]);}}return o;};
const F=(m,g)=>{
if(m=='SUM'||m=='AVERAGE'||m=='MIN'||m=='MAX'){AC(g,1,999);const s=[];for(const[v,r]of CL(g)){E2(v);r?typeof v=='number'&&s.push(v):s.push(N(v));}if(m=='SUM'||m=='AVERAGE'){let t=0;for(const n of s)t+=n;if(!isFinite(t))e(3);return m=='SUM'?t:s.length?t/s.length:e(4);}return s.length?Math[m=='MIN'?'min':'max'](...s):0;}
if(m=='COUNT'){AC(g,1,999);let n=0;for(const[v,r]of CL(g)){if(J(v))continue;if(r){if(typeof v=='number')n++;}else if(typeof v=='number'||typeof v=='boolean')n++;else if(typeof v=='string')try{N(v);n++;}catch(o){}}return n;}
if(m=='CONCAT'){AC(g,1,999);let s='';for(const[v]of CL(g)){E2(v);s+=X(v);}return s;}
if(m=='IF'){AC(g,2,3);if(B(W(g[0])))return W(g[1]);return g.length>2?W(g[2]):false;}
if(m=='VLOOKUP'){AC(g,3,4);const v=E2(W(g[0]));if(v==null)e(1);const r=R(g[1]);if(!r)e(0);const ci=IA(g[2]);const p=g.length>3?B(W(g[3])):true;if(ci<1)e(0);if(ci>r[2]-r[0]+1)e(2);const f=A(['r',Q(r[0],r[1]),Q(r[0],r[3])]);const q=L(v,f,p?1:0);if(q<0)e(1);return G(Q(r[0]+ci-1,r[1]+q));}
if(m=='INDEX'){AC(g,2,3);const r=R(g[0]);if(!r)e(0);const h=r[3]-r[1]+1,w=r[2]-r[0]+1;let row=1,col=1;if(g.length==2){if(h==1&&w>1)col=IA(g[1]);else row=IA(g[1]);}else{row=IA(g[1]);col=IA(g[2]);}if(row<1||col<1)e(0);if(row>h||col>w)e(2);return G(Q(r[0]+col-1,r[1]+row-1));}
if(m=='MATCH'){AC(g,2,3);const v=E2(W(g[0]));if(v==null)e(1);const r=R(g[1]);if(!r)e(0);const ty=g.length>2?Math.sign(IA(g[2])):1;if(r[3]>r[1]&&r[2]>r[0])e(1);const p=L(v,A(g[1]),ty);if(p<0)e(1);return p+1;}
if(m=='LEFT'||m=='RIGHT'){AC(g,1,2);const s=X(W(g[0]));const n=g.length>1?IA(g[1]):1;if(n<0)e(0);return m=='LEFT'?s.slice(0,n):n?s.slice(-n):'';}
if(m=='LEN'){AC(g,1,1);return X(W(g[0])).length;}
if(m=='DATE'){AC(g,3,3);const y=IA(g[0]),mo=IA(g[1]),d=IA(g[2]);if(y<1900||y>9999)e(3);const t=Date.UTC(y,mo-1,d);if(!isFinite(t))e(3);const s=(t-EP)/864e5;if(s<61||s>2958465)e(3);return s;}
if(m=='YEAR'||m=='MONTH'||m=='DAY'){AC(g,1,1);const s=Math.floor(N(W(g[0])));if(s<61||s>2958465)e(3);const dt=new Date(EP+s*864e5);return m=='YEAR'?dt.getUTCFullYear():m=='MONTH'?dt.getUTCMonth()+1:dt.getUTCDate();}
e(5);
};
const P=s=>{
let i=0;const n=s.length;
const sp=()=>{while(s[i]==' '||s[i]=='\t')i++;};
const ex=b=>{let l=pr();for(;;){sp();if(s[i]=='%'){l=['p',l];i++;continue;}const m=/^(<=|>=|<>|[<>=&+\-*\/^])/.exec(s.slice(i));if(!m)break;const o=m[0],p=o.length>1?1:+'111233445'['<>=&+-*/^'.indexOf(o)];if(p<=b)break;i+=o.length;l=[o,l,ex(p)];}return l;};
const rr=()=>{const m=/^\$?[A-Za-z]\$?\d+/.exec(s.slice(i));return m?(i+=m[0].length,m[0].replace(/\$/g,'').toUpperCase()):null;};
const pr=()=>{sp();const c=s[i];if(c=='"'){const m=/^"((?:""|[^"])*)"/.exec(s.slice(i));if(m){i+=m[0].length;return['s',m[1].replace(/""/g,'"')];}}if(c=='('){i++;const t=ex(0);sp();if(s[i]==')')i++;return t;}if(c=='-'){i++;return['g',ex(6)];}if(c==='+'){i++;return ex(6);}if(c=='$'||(c>='A'&&c<='Z')||(c>='a'&&c<='z')){const k=rr();if(k){sp();if(s[i]==':'){i++;sp();const k2=rr();if(k2){RF.push(['r',k,k2]);return['r',k,k2];}}RF.push(['R',k]);return['R',k];}const w=/^[A-Za-z]+/.exec(s.slice(i));if(w){i+=w[0].length;const u=w[0].toUpperCase();if(u=='TRUE'||u=='FALSE')return['b',u=='TRUE'];sp();if(s[i]=='('){i++;const a=[];sp();if(s[i]!==')'){do{a.push(ex(0));sp();}while(s[i]==','&&i++);}sp();if(s[i]==')')i++;return['F',u,a];}return['N'];}}const m=/^(\d+\.?\d*|\.\d+)/.exec(s.slice(i));if(m){i+=m[0].length;return['n',Number(m[0])];}throw 0;};
const a=ex(0);sp();if(i<n)throw 0;return a;};
const H=t=>{C=new Map();V=new Map();const o=[];for(const l of t.split(/\r?\n/)){if(!l)continue;const p=l.indexOf('\t'),r=l.slice(0,p).toUpperCase(),ct=l.slice(p+1);if(p<0)continue;if(ct[0]=='='){let a;RF=[];try{a=P(ct.slice(1));}catch(x){a=['V'];RF=[];}C.set(r,{f:a,rf:RF});o.push(r);}else C.set(r,{v:ct[0]=="'"?ct.slice(1):ct=='TRUE'?true:ct=='FALSE'?false:/^-?\d+(\.\d+)?$/.test(ct)?Number(ct):ct});}
const g=new Map();
for(const[k,c]of C){if(!c.f)continue;const s=new Set();for(const q of c.rf){if(q[0]=='R'){if(C.get(q[1])?.f)s.add(q[1]);}else{const r=R(q);for(let y=r[1];y<=r[3];y++)for(let x=r[0];x<=r[2];x++)C.get(Q(x,y))?.f&&s.add(Q(x,y));}}g.set(k,[...s]);}
Y=new Set();for(const k of g.keys()){const n=new Set([k]),st=[...g.get(k)];while(st.length){const x=st.pop();if(x==k){Y.add(k);break;}if(n.has(x))continue;n.add(x);st.push(...g.get(x)||[]);}}
return o.map(r=>{const v=Z(r);return r+'\t'+(J(v)?v.e:v==null?'0':typeof v=='string'?JSON.stringify(v):typeof v=='boolean'?v?'TRUE':'FALSE':String(v))+'\n';}).join('');
};
for(const id of readdirSync(I)){const d=I+'/'+id,e=O+'/'+id;mkdirSync(e,{recursive:true});writeFileSync(e+'/values.txt',H(readFileSync(d+'/workbook.txt','utf8')));}
