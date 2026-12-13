/* Hàm vẽ dùng chung cho dữ liệu bài học Vật lí 11 (giữ từ bản cũ để các phòng thí nghiệm chạy y nguyên). */
var mi=0,MS=[];
var MK='<defs><marker id="ah" viewBox="0 0 10 10" refX="7.5" refY="5" markerUnits="userSpaceOnUse" markerWidth="11" markerHeight="11" orient="auto"><path d="M1 1.2L9 5L1 8.8Z" fill="#4f46e5" stroke="#4f46e5" stroke-width="1.2" stroke-linejoin="round"/></marker></defs>';
function gcd(a,b){return b?gcd(b,a%b):a}
function pi(d){if(!d)return '0';var g=gcd(Math.abs(d),180),n=d/g,m=180/g;return (n<0?'−':'')+(Math.abs(n)==1?'':Math.abs(n))+'π'+(m==1?'':'/'+m)}
function PATH(f,a,b,n,X,Y){var s='',i,t;for(i=0;i<=n;i++){t=a+(b-a)*i/n;s+=(i?'L':'M')+X(t).toFixed(1)+' '+Y(f(t)).toFixed(1)}return s}
function rnd(a){return a[Math.floor(Math.random()*a.length)]}
function shq(q){var ix=q.o.map(function(_,i){return i}),i,j,x;for(i=ix.length-1;i>0;i--){j=Math.floor(Math.random()*(i+1));x=ix[i];ix[i]=ix[j];ix[j]=x}q.o=ix.map(function(i){return q.o[i]});q.c=ix.indexOf(q.c);return q}
function MC(t,good,bad,e,h){var q=shq({o:[good].concat(bad),c:0});return {t:t,o:q.o,c:q.c,e:e,h:h}}
function N(n,d){d=d||0;return n.toLocaleString('vi-VN',{maximumFractionDigits:d,minimumFractionDigits:d}).replace('-','−').replace(/^−(0(,0+)?)$/,'$1')}
function SG(v,u){return (v>0?'+':v<0?'−':'')+Math.abs(v)+(u||'')}
function near(a,b){return Math.abs(a-b)<=Math.abs(b)*0.01+1e-9}
var MK='<defs><marker id="ah" viewBox="0 0 10 10" refX="7.5" refY="5" markerUnits="userSpaceOnUse" markerWidth="11" markerHeight="11" orient="auto"><path d="M1 1.2L9 5L1 8.8Z" fill="#4f46e5" stroke="#4f46e5" stroke-width="1.2" stroke-linejoin="round"/></marker></defs>';
function arr(x,y,l,d,c){if(!l)return '';var e=x+d*l,h=Math.min(13,l*.7);return '<line x1="'+x+'" y1="'+y+'" x2="'+(e-d*h*.55)+'" y2="'+y+'" stroke="'+c+'" stroke-width="3.5" stroke-linecap="round"/><path d="M'+e+' '+y+'L'+(e-d*h)+' '+(y-h*.52)+'L'+(e-d*h)+' '+(y+h*.52)+'Z" fill="'+c+'" stroke="'+c+'" stroke-width="1.6" stroke-linejoin="round"/>'}
function arrV(x,y,l,d,c){if(!l)return '';var e=y+d*l,h=Math.min(13,l*.7);return '<line x1="'+x+'" y1="'+y+'" x2="'+x+'" y2="'+(e-d*h*.55)+'" stroke="'+c+'" stroke-width="3.5" stroke-linecap="round"/><path d="M'+x+' '+e+'L'+(x-h*.52)+' '+(e-d*h)+'L'+(x+h*.52)+' '+(e-d*h)+'Z" fill="'+c+'" stroke="'+c+'" stroke-width="1.6" stroke-linejoin="round"/>'}
function PL(m){var y=function(h){return 190-h*14},hf=function(v){return v+' cm'};
 return {sliders:[{k:'q',label:'Điện tích q',min:-4,max:4,step:1,val:2,fmt:function(v){return SG(v,' μC')}},{k:'hM',label:'M cách bản âm',min:0,max:10,step:1,val:6,fmt:hf},{k:'hN',label:'N cách bản âm',min:0,max:10,step:1,val:2,fmt:hf}],
 svg:function(s){var h=MK+'<rect x="60" y="34" width="400" height="10" fill="#dc3a68"/><rect x="60" y="190" width="400" height="10" fill="#0e92b3"/><text x="66" y="28">Bản dương (+)</text><text x="66" y="214">Bản âm (−), mốc</text>',i;
  for(i=0;i<3;i++)h+='<line x1="'+(100+i*40)+'" y1="50" x2="'+(100+i*40)+'" y2="170" stroke="#4f46e5" stroke-width="1.5" opacity=".45" marker-end="url(#ah)"/>';
  h+='<text x="82" y="112">E</text><text x="250" y="28">E = 1 000 V/m (cho trước)</text>';
  [['M',190,s.hM,'#dc3a68'],['N',340,s.hN,'#0a9b7a']].forEach(function(p){var v=m=='W'?'W = '+N(10*s.q*p[2])+' μJ':'V = '+N(10*p[2])+' V';h+='<line x1="'+p[1]+'" y1="'+y(p[2])+'" x2="'+p[1]+'" y2="190" stroke="currentColor" opacity=".3" stroke-dasharray="4 4"/><circle cx="'+p[1]+'" cy="'+y(p[2])+'" r="8" fill="'+p[3]+'"/><text x="'+(p[1]+12)+'" y="'+(y(p[2])-8)+'" style="font-weight:800">'+p[0]+': '+v+'</text>'});
  return h+'<line x1="190" y1="'+y(s.hM)+'" x2="340" y2="'+y(s.hN)+'" stroke="#dc3a68" stroke-dasharray="6 4"/>'},
 out:function(s){var WM=10*s.q*s.hM,WN=10*s.q*s.hN,U=10*(s.hM-s.hN);return m=='W'?[['W_M = qEh',N(WM)+' μJ'],['W_N = qEh',N(WN)+' μJ'],['A_MN = W_M − W_N',N(WM-WN)+' μJ']]:[['V_M = Eh_M',N(10*s.hM)+' V'],['U_MN = V_M − V_N',N(U)+' V'],['A_MN = qU_MN',N(s.q*U)+' μJ']]}}}
