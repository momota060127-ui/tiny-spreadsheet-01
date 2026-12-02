const fs=require("node:fs"),M=Math,F=isFinite,th=e=>{throw e},
[D,V,R,E,U,Q,C]="DIV/0! VALUE! REF! NAME? NUM! N/A CIRC!".split(" ").map(e=>({e:"#"+e})),
RF=/^\$?([A-Z])\$?([1-9]\d{0,2})$/,NR=/^\s*([+-]?(\d+(\.\d*)?|\.\d+)(e[+-]?\d+)?)\s*(%?)\s*$/i,LR=/^-?\d+(\.\d+)?$/,
T=v=>(typeof v)[0],N=v=>T(v)=="n",S=v=>T(v)=="s",B=v=>T(v)=="b",
pr=w=>w&&(w=RF.exec(w))&&[w[1].charCodeAt()-65,+w[2]],
bl=s=>s=="TRUE"?!0:s=="FALSE"?!1:null,
pn=s=>(s=NR.exec(s))?+s[1]/(s[5]?100:1):NaN,
tn0=v=>N(v)?v:B(v)?+v:v==null?0:(v=pn(v),isNaN(v)?th(V):F(v)?v+0:th(U)),
tt=v=>v==null?"":S(v)?v:B(v)?v?"TRUE":"FALSE":""+ +v.toPrecision(15),
tb=v=>B(v)?v:N(v)?!!v:v==null?!1:bl(v.toUpperCase())??th(V),
cm=(a,b)=>{let r=v=>N(v)?0:S(v)?1:2,d;a??=b==null?0:[0,"",!1][r(b)];b??=[0,"",!1][r(a)];return(d=r(a)-r(b))?d:(S(a)&&(a=a.toLowerCase(),b=b.toLowerCase()),a<b?-1:+(a>b))},
lk=(s,v,m)=>{let b=-1,i=0,x,c;for(;i<s.length;i++)if((x=s[i])!=null&&!x?.e&&T(x)==T(v)){c=cm(x,v);if(!m){if(!c)return i}else if(c*m<=0)b=i;else break}return b},
O="<= >= <> = < >|&|+ -|* /|^".split("|").map(x=>x.split(" ")),
AR={IF:23,LEN:11,DATE:33,VLOOKUP:34,INDEX:23,MATCH:23},
ps=(s,rc)=>{
let i=0,m,W=/[a-z$][a-z\d$]*/iy,sk=_=>{while(s[i]==" ")i++},
rx=e=>(e.lastIndex=i,m=e.exec(s))&&(i=e.lastIndex,m[0]),
op=o=>(sk(),s[i]==o&&++i),
pm=_=>{
let w,a,b,t;
if(op("("))return w=bn(0),op(")")?w:th(1);
if(w=rx(/\d+(\.\d+)?/y))return[1,+w+0];
if(w=rx(/"(""|[^"])*"/y))return[1,w.slice(1,-1).replace(/""/g,'"')];
if(w=rx(W)){
if(a=pr(w)){
if(s[i]==":"){i++;b=pr(rx(W))||th(1);let[c,r]=a,[C,R]=b;t=[5,c<C?c:C,r<R?r:R,c>C?c:C,r>R?r:R]}
else t=[4,...a,...a];
return rc.push(t),t
}
w=w.toUpperCase();
if(op("(")){a=[];if(!op(")"))do a.push(bn(0));while(op(","));return op(")")?[8,w,a]:th(1)}
return[1,bl(w)??E]
}
th(1)
},
po=_=>{let x=pm();for(;op("%");)x=[6,"%",x];return x},
un=_=>op("-")?[6,"-",un()]:op("+")?[6,"+",un()]:po(),
bn=d=>{let f=_=>d<4?bn(d+1):un(),x=f(),k;for(;sk(),k=O[d].find(c=>s.startsWith(c,i));x=[7,k,x,f()])i+=k.length;return x},
a=bn(0);sk();return i<s.length?th(1):a
},
ck=v=>v?.e?th(v):v,fn=x=>F(x)?x+0:th(U),ir=a=>a[0]>>1==2,ds=s=>s>=61&&s<=2958465?s:th(U),
vl=x=>{let v=e(x);return v?.r?th(V):ck(v)},tn=x=>tn0(vl(x)),ti=x=>M.trunc(tn(x)),
ea=([,x,y,X,Y])=>{let a=[];for(;y<=Y;y++)for(let c=x;c<=X;c++)a.push(G(c,y));return a},
ag=(A,m)=>{let a=A.flatMap(x=>ir(x)?ea(x).filter(v=>N(ck(v))):[tn(x)]);return!a.length?m==1?D:0:m>1?a.reduce((x,y)=>m==2==y<x?y:x)+0:fn(a.reduce((s,y)=>s+y)/(m?a.length:1))},
lr=(A,r)=>{let s=tt(vl(A[0])),m=A[1]?ti(A[1]):1;return m<0?th(V):s.slice(r?M.max(0,s.length-m):0,r?1/0:m)},
ym=(A,m)=>new Date((ds(M.floor(tn(A[0])))-25569)*864e5)["getUTC"+["FullYear","Month","Date"][m]]()+(m==1),
lv=A=>{let x=vl(A[0]),t=A[1];return x==null?th(Q):ir(t)?[x,t]:th(V)},
FN={
COUNT:A=>{let k=0,v;for(let a of A)if(ir(a))k+=ea(a).filter(N).length;else try{(v=vl(a))!=null&&!isNaN(S(v)?pn(v):v)&&k++}catch{}return k},
CONCAT:A=>A.map(a=>ir(a)?ea(a).map(v=>tt(ck(v))).join(""):tt(vl(a))).join(""),
IF:A=>tb(vl(A[0]))?vl(A[1]):A[2]?vl(A[2]):!1,
LEN:A=>tt(vl(A[0])).length,
DATE:A=>{let[y,m,d]=A.map(ti);return y<1900||y>9999?th(U):ds(Date.UTC(y,m-1,d)/864e5+25569)},
VLOOKUP:A=>{let[v,[,x,y,X,Y]]=lv(A),c=ti(A[2])-1,p=A[3]?tb(vl(A[3])):!0,i;return c<0?th(V):c>X-x?th(R):(i=lk(ea([0,x,y,x,Y]),v,+p))<0?Q:G(x+c,y+i)},
INDEX:A=>{let[,x,y,X,Y]=ir(A[0])?A[0]:th(V),a=ti(A[1]),h=Y-y,w=X-x,r=a-1,c=(A[2]?ti(A[2]):!h&&w?(r=0,a):1)-1;return r<0||c<0?th(V):r>h||c>w?th(R):G(x+c,y+r)},
MATCH:A=>{let[v,t]=lv(A),m=A[2]?M.sign(ti(A[2])):1,i;return t[4]>t[2]&&t[3]>t[1]?th(Q):(i=lk(ea(t),v,m))<0?Q:i+1}
},
e=n=>{let[k,o,x,y]=n,d,a,b;if(k<6)return k==1?o:k==4?G(o,x):{r:n};if(k==6)return o=="+"?vl(x):(o=="-"?-tn(x):tn(x)/100)+0;if(k==7){if(o=="&")return tt(vl(x))+tt(vl(y));if("=<>".includes(o[0]))return d=cm(vl(x),vl(y)),d<0?o[0]=="<":d>0?o[0]==">"||o=="<>":o.includes("=");a=tn(x);b=tn(y);return o=="/"?(b?fn(a/b):th(D)):o=="^"?(a||b?a||b>0?fn(a**b):th(D):th(U)):fn(o=="+"?a+b:o=="-"?a-b:a*b)}a=FN[o]||th(E);b=AR[o];b&&(x.length<(b/10|0)||x.length>b%10)&&th(V);return a(x)},fmt=v=>v?.e||(N(v)?""+v:S(v)?JSON.stringify(v):tt(v));let G;
[["SUM AVERAGE MIN MAX",ag],["LEFT RIGHT",lr,12],["YEAR MONTH DAY",ym,11]].map(([s,f,r])=>s.split(" ").map((k,i)=>{FN[k]=A=>f(A,i);AR[k]=r}));
for(let d of fs.readdirSync("/input").sort()){let p="/input/"+d+"/workbook.txt",vs=[],Z=[],fm=[];try{for(let l of fs.readFileSync(p,"utf8").split(/\r?\n/)){let[,rf,s]=/^([^\t]+)\t(.*)/.exec(l)||[];if(!rf)continue;let[c,r]=pr(rf),k=r<<5|c;s[0]=="="?(Z.push(fm[k]=[rf,k,c,r,s.slice(1),[]])):vs[k]=s[0]=="'"?s.slice(1):bl(s)??(LR.test(s)?+s+0:s)}try{Z.map(f=>{try{f[4]=ps(f[4],f[5])}catch{vs[f[1]]=E;f[5]=[]}});let ad=Z.map(f=>Z.flatMap(([,,x,y],j)=>f[5].some(([,a,b,c,d])=>a<=x&&x<=c&&b<=y&&y<=d)?[j]:[]));ad.map((a,u)=>{let st=[...a],vi={},x;for(;st.length;)if((x=st.pop())==u)return vs[Z[u][1]]=C;else vi[x]||(vi[x]=1,st.push(...ad[x]))});G=(c,r)=>{let k=r<<5|c,v;if(k in vs)return vs[k];if(!fm[k])return null;try{v=e(fm[k][4]);v=v?.r?V:v??0}catch(x){v=x?.e?x:E}return vs[k]=v}}catch{G=_=>E}fs.mkdirSync(p="/output/"+d,{recursive:!0});fs.writeFileSync(p+"/values.txt",Z.map(([r,,c,y])=>r+"\t"+fmt(G(c,y))+"\n").join(""))}catch{}}
