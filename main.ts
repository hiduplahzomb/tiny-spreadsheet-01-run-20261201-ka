import fs from'node:fs';
const E=process.env,I=E.MAKEFUN_INPUT_DIR||'/input',O=E.MAKEFUN_OUTPUT_DIR||'/output';
const V='#VALUE!',N='#NUM!',D='#DIV/0!',A='#N/A',R='#REF!',C='#CIRC!',W='#NAME?';
const F=c=>({e:c}),isE=v=>v&&v.e,T=v=>{if(isE(v))throw v;return v;},fn=x=>isFinite(x)?x:F(N);
const NR=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const tn=v=>typeof v=='number'?v:v===null?0:isE(v)?v:typeof v=='boolean'?+v:(m=>m?+m[1]/(m[2]=='%'?100:1):F(V))(NR.exec(v));
const tx=v=>typeof v=='string'?v:v===null?'':isE(v)?v:typeof v=='boolean'?v?'TRUE':'FALSE':''+ +v.toPrecision(15);
const tb=v=>typeof v=='boolean'?v:isE(v)?v:v===null?false:typeof v=='number'?v!==0:(u=>u=='TRUE'?true:u=='FALSE'?false:F(V))(v.toUpperCase());
const rk=v=>typeof v=='number'?0:typeof v=='string'?1:2;
const z=(v,w)=>v===null?(typeof w=='number'?0:typeof w=='string'?'':w===null?null:false):v;
const ord=(a,b)=>{a=z(a,b);b=z(b,a);if(a===null||b===null)return 0;const x=rk(a),y=rk(b);if(x!=y)return x<y?-1:1;if(x==1)a=a.toLowerCase(),b=b.toLowerCase();return a<b?-1:a>b?1:0;};
const wn=a=>T(tn(ev(a))),rg=(a,l,h)=>a.length<l||a.length>h;
const TR=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d?\d?(?::\$?[A-Z]\$?[1-9]\d?\d?)?)(?![A-Za-z0-9_.(])|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
const TH=[,x=>['n',+x],x=>['s',x.slice(1,-1).replaceAll('""','"')],x=>['r',x.replaceAll('$','')],x=>['w',x.toUpperCase()],x=>['o',x]];
function tok(s){s=s.trim();const o=[];let a=0;while(a<s.length){TR.lastIndex=a;const m=TR.exec(s);if(!m)throw 0;a=TR.lastIndex;const k=m.findIndex((v,j)=>j&&v!=null);o.push(TH[k](m[k]));}return o;}
const LV={'=':1,'<>':1,'<':1,'>':1,'<=':1,'>=':1,'&':2,'+':3,'-':3,'*':4,'/':4,'^':5};
function parse(s){const t=tok(s);let i=0;const S=[],G=[];const io=v=>t[i]&&t[i][0]=='o'&&t[i][1]==v;const co=c=>[c.charCodeAt(0)-64,+c.slice(1)];const pr=()=>{const x=t[i++];if(!x)throw 0;if(x[0]=='n'||x[0]=='s')return['l',x[1]];if(x[0]=='r'){const p=x[1].split(':');if(p.length<2){const n=['r',...co(p[0])];S.push(n);return n;}const a=co(p[0]),b=co(p[1]),n=['g',Math.min(a[0],b[0]),Math.min(a[1],b[1]),Math.max(a[0],b[0]),Math.max(a[1],b[1])];G.push(n);return n;}if(x[0]=='w'){if(io('(')){i++;const g=[];if(!io(')')){for(;;){g.push(cm(1));if(!io(','))break;i++;}}if(!io(')'))throw 0;i++;return['f',x[1],g];}if(x[1]=='TRUE'||x[1]=='FALSE')return['l',x[1]=='TRUE'];return['w',x[1]];}if(x[1]=='('){const e=cm(1);if(!io(')'))throw 0;i++;return e;}if(x[1]=='-'||x[1]=='+')return['u',x[1],pr()];throw 0;};const cm=p=>{let a=pr();for(;;){const o=t[i];if(o?.[0]=='o'&&o[1]=='%'&&p<=6){i++;a=['u','%',a];continue;}if(o?.[0]!='o')break;const l=LV[o[1]];if(!(l>=p))break;i++;a=['b',o[1],a,cm(l+1)];}return a;};const y=cm(1);if(i<t.length)throw 0;y.S=S;y.G=G;return y;}
let M,Y;
function load(cs){M=new Map();for(const cl of cs){const s=cl[3],f=s[0]=='=';M.set(cl[2]*32+cl[1],[cl[1],cl[2],f,f?parse(s.slice(1)):null,f?undefined:s[0]=="'"?s.slice(1):s=='TRUE'?true:s=='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s]);}const fs=[...M.values()].filter(x=>x[2]);for(const x of fs){const o=new Set();for(const y of x[3].S){const z=M.get(y[2]*32+y[1]);if(z&&z[2])o.add(z);}for(const q of x[3].G)for(const z of fs)if(z[0]>=q[1]&&z[0]<=q[3]&&z[1]>=q[2]&&z[1]<=q[4])o.add(z);x[5]=o;}Y=new Set();for(const x of fs){const st=[...x[5]],sn=new Set(st);while(st.length){const v=st.pop();if(v===x){Y.add(x);break;}for(const w of v[5])if(!sn.has(w)){sn.add(w);st.push(w);}}}}
function cv(c,r){const x=M.get(r*32+c);if(!x)return null;if(!x[2])return x[4];if(Y.has(x))return F(C);if(x[4]===undefined&&(x[4]=ev(x[3]))===null)x[4]=0;return x[4];}
const rc=n=>n[0]=='g'?[n[1],n[2],n[3],n[4]]:n[0]=='r'?[n[1],n[2],n[1],n[2]]:null;
const RQ=(a,j,l,h)=>{if(rg(a,l,h))return 0;const q=rc(a[j]);return q||0;};
const cl=q=>{const o=[];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++)o.push(cv(c,r));return o;};
const nums=a=>{const o=[];for(const q of a){const r=rc(q);if(r){for(const v of cl(r)){T(v);if(typeof v=='number')o.push(v);}}else o.push(T(tn(ev(q))));}return o;};
const lk=(v,ls,t)=>{let f=-1;for(let k=0;k<ls.length;k++){const x=ls[k];if(x===null||isE(x)||rk(x)!==rk(v))continue;const o=ord(x,v);if(t===0){if(o===0)return k;}else if(t===1?o<=0:o>=0)f=k;else break;}return f;};
const ag=(a,m)=>{const x=nums(a);let s=0,r=x.length?x[0]:0;for(const v of x){s+=v;if(m==2&&v<r||m==3&&v>r)r=v;}return m==0?fn(s):m==1?x.length?fn(s/x.length):F(D):r;};
function sd(a,l){if(rg(a,1,2))return F(V);const t=T(tx(ev(a[0])));const n=a.length==2?wn(a[1]):1;if(n<0)return F(V);return l?t.slice(0,n):n==0?'':t.slice(-n);}
function pt(a,k){if(rg(a,1,1))return F(V);let n=Math.floor(T(tn(ev(a[0]))));if(n<61||n>2958465)return F(N);const d=new Date((n-25569)*864e5);return k==0?d.getUTCFullYear():k==1?d.getUTCMonth()+1:d.getUTCDate();}
const FN={
SUM:a=>ag(a,0),AVERAGE:a=>ag(a,1),MIN:a=>ag(a,2),MAX:a=>ag(a,3),
COUNT:a=>{let n=0;for(const q of a){const r=rc(q);if(r){for(const v of cl(r))if(typeof v=='number')n++;continue;}const v=ev(q);if(typeof v=='number')n++;else if(typeof v=='boolean'||typeof v=='string'&&NR.test(v))n++;}return n;},
IF:a=>{if(rg(a,2,3))return F(V);const c=T(tb(ev(a[0])));return c?ev(a[1]):a.length==3?ev(a[2]):false;},
VLOOKUP:a=>{if(rg(a,3,4))return F(V);const v=T(ev(a[0]));if(v===null)return F(A);const q=rc(a[1]);if(!q)return F(V);const c=wn(a[2]);const p=a.length==4?T(tb(ev(a[3]))):true;if(c<1)return F(V);if(c>q[2]-q[0]+1)return F(R);const k=lk(v,cl([q[0],q[1],q[0],q[3]]),p?1:0);if(k<0)return F(A);return cv(q[0]+c-1,q[1]+k);},
INDEX:a=>{const q=RQ(a,0,2,3);if(!q)return F(V);let r=wn(a[1]);let c=1;if(a.length==3)c=wn(a[2]);else if(q[1]==q[3]&&q[2]>q[0]){c=r;r=1;}if(r<1||c<1)return F(V);if(r>q[3]-q[1]+1||c>q[2]-q[0]+1)return F(R);return cv(q[0]+c-1,q[1]+r-1);},
MATCH:a=>{if(rg(a,2,3))return F(V);const v=T(ev(a[0]));if(v===null)return F(A);const q=rc(a[1]);if(!q)return F(V);let t=1;if(a.length==3)t=Math.sign(wn(a[2]));if(q[1]!=q[3]&&q[0]!=q[2])return F(A);const k=lk(v,cl(q),t);return k<0?F(A):k+1;},
CONCAT:a=>{let s='';for(const q of a){const r=rc(q);for(const v of r?cl(r):[ev(q)])s+=T(tx(v));}return s;},
LEFT:a=>sd(a,true),RIGHT:a=>sd(a,false),
LEN:a=>{if(rg(a,1,1))return F(V);return T(tx(ev(a[0]))).length;},
DATE:a=>{if(rg(a,3,3))return F(V);const[y,m,d]=a.map(wn);if(y<1900||y>9999)return F(N);const s=Date.UTC(y,m-1,d)/864e5+25569;return s>=61&&s<=2958465?s:F(N);},
YEAR:a=>pt(a,0),MONTH:a=>pt(a,1),DAY:a=>pt(a,2)};
function ev(n){switch(n[0]){case 'l':return n[1];case 'r':return cv(n[1],n[2]);case 'g':return F(V);case 'w':return F(W);case 'u':{const v=ev(n[2]);if(n[1]=='+')return v;const x=tn(v);return isE(x)?x:n[1]=='%'?x/100:-x||0;}case 'f':{const f=FN[n[1]];if(!f)return F(W);try{return f(n[2]);}catch(e){return e.e?e:F(V);}}case 'b':try{return bi(n[1],ev(n[2]),ev(n[3]));}catch(e){return e.e?e:F(V);}}}
function bi(o,a,b){if(o=='&'){const s=T(tx(a)),t=T(tx(b));return s+t;}if(!'+-*/^'.includes(o)){T(a);T(b);const d=ord(a,b);return o=='='?d==0:o=='<>'?d!=0:o=='<'?d<0:o=='>'?d>0:o=='<='?d<=0:d>=0;}const x=T(tn(a)),y=T(tn(b));if(o!='^')return o=='+'?fn(x+y):o=='-'?fn(x-y):o=='*'?fn(x*y):y==0?F(D):fn(x/y);const p=x==0?(y==0?F(N):y<0?F(D):0):x**y;return isE(p)?p:isNaN(p)?F(N):fn(p);}
const fv=v=>isE(v)?v.e:v===!0?'TRUE':v===!1?'FALSE':typeof v=='string'?JSON.stringify(v):v===null?'0':''+v;
for(const id of fs.readdirSync(I)){const cs=[];for(const ln of fs.readFileSync(I+'/'+id+'/workbook.txt','utf8').split('\n')){if(!ln)continue;const t=ln.indexOf('\t');cs.push([ln.slice(0,t),ln.charCodeAt(0)-64,+ln.slice(1,t),ln.slice(t+1)]);}load(cs);fs.mkdirSync(O+'/'+id,{recursive:true});fs.writeFileSync(O+'/'+id+'/values.txt',cs.map(x=>x[3][0]=='='?x[0]+'\t'+fv(cv(x[1],x[2]))+'\n':'').join(''));}
