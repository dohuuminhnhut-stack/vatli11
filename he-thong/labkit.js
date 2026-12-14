/* Bộ công cụ vẽ phòng thí nghiệm SVG dùng chung. Màu lấy từ giao-dien/theme.css (K.C chỉ là màu dự phòng). */
/* Xem thử giao diện từ trang giao-dien/tao-giao-dien.html: ?giaodien=xemthu */
(function(){try{if(/[?&]giaodien=xemthu/.test(location.search)){var css=localStorage.getItem('vl11:giaodien:xemthu');if(css){var st=document.createElement('style');st.id='giaodien-xemthu';st.textContent=css;document.head.appendChild(st)}}}catch(e){}})();
window.K=(function(){
  var C={v:'#0369A1',a:'#D97706',ok:'#16A34A',bad:'#DC2626',mute:'#4B5563',paper:'#FFFFFF',grid:'#E0DCF5',line:'#D9D4F5',ink:'#111827',acc:'#B45309',pink:'#DB2777',obj:'#C7D2FE',obj2:'#818CF8',ground:'#6B7280'};
  /* Lấy màu từ giao-dien/theme.css (nếu có) để hình thí nghiệm đổi theo giao diện */
  var DEF={main:'#4F46E5'};C.main=DEF.main;
  try{var cs=getComputedStyle(document.documentElement),gv=function(n){return (cs.getPropertyValue(n)||'').trim()};
    [['v','--vc'],['a','--ac'],['mute','--mute'],['paper','--paper'],['grid','--grid'],['line','--line'],['ink','--ink'],['acc','--accentink'],['obj','--lab-obj'],['obj2','--lab-obj2'],['main','--main'],['ok','--ok'],['bad','--bad']]
      .forEach(function(x){var v=gv(x[1]);if(v)C[x[0]]=v})}catch(e){}
  /* đổi các mã màu viết sẵn trong file thí nghiệm sang màu giao diện */
  var SWAP=[['#4F46E5','main'],['#C7D2FE','obj'],['#818CF8','obj2'],['#E0DCF5','grid'],['#D9D4F5','line']];
  function th(svg){SWAP.forEach(function(w){if(C[w[1]]&&C[w[1]].toUpperCase()!==w[0])svg=svg.split(w[0]).join(C[w[1]]).split(w[0].toLowerCase()).join(C[w[1]])});return svg}
  function F(x,d){return window.fmtNum(x,d)}
  function eq(a,b){return Math.abs(a-b)<1e-6}
  function T(x,y,s,o){o=o||{};return '<text x="'+x+'" y="'+y+'" font-size="'+(o.fs||13)+'" fill="'+(o.fill||C.ink)+'" text-anchor="'+(o.anchor||'middle')+'" style="paint-order:stroke;stroke:'+((o.fill=='#fff'||o.nostroke)?'none':C.paper)+';stroke-width:3.5px;stroke-linejoin:round"'+(o.w?' font-weight="700"':'')+'>'+s+'</text>'}
  function arrow(x1,y1,x2,y2,col,w){
    w=w||4;var dx=x2-x1,dy=y2-y1,L=Math.sqrt(dx*dx+dy*dy);
    if(!(L>=5))return '<circle cx="'+x1+'" cy="'+y1+'" r="4" fill="'+col+'"/>';
    var ux=dx/L,uy=dy/L,hx=x2-ux*13,hy=y2-uy*13,nx=-uy*6.5,ny=ux*6.5;
    return '<line x1="'+x1+'" y1="'+y1+'" x2="'+hx+'" y2="'+hy+'" stroke="'+col+'" stroke-width="'+w+'" stroke-linecap="round"/><polygon points="'+x2+','+y2+' '+(hx+nx)+','+(hy+ny)+' '+(hx-nx)+','+(hy-ny)+'" fill="'+col+'" stroke="'+col+'" stroke-width="1.5" stroke-linejoin="round"/>'}
  function line(x1,y1,x2,y2,col,w,dash){return '<line x1="'+x1+'" y1="'+y1+'" x2="'+x2+'" y2="'+y2+'" stroke="'+col+'" stroke-width="'+(w||2)+'"'+(dash?' stroke-dasharray="'+dash+'"':'')+' stroke-linecap="round"/>'}
  function circle(x,y,r,fill,stroke,sw){return '<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+fill+'"'+(stroke?' stroke="'+stroke+'" stroke-width="'+(sw||2)+'"':'')+'/>'}
  function rect(x,y,w,h,fill,stroke,rx){return '<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+(rx||0)+'" fill="'+fill+'"'+(stroke?' stroke="'+stroke+'"':'')+'/>'}
  function panel(x,y,w,h){return rect(x,y,w,h,C.paper,C.line,12)}
  function svg(inner,vb){return '<svg viewBox="'+(vb||'0 0 640 400')+'" xmlns="http://www.w3.org/2000/svg" role="img">'+inner+'</svg>'}
  function out(rows){return rows.map(function(r){return '<div>'+r[0]+'<b>'+r[1]+'</b></div>'}).join('')}
  function nice(span,maxn){var c=[.01,.02,.05,.1,.2,.25,.5,1,2,5,10,20,25,50,100,200,250,500,1000,2000,5000];for(var i=0;i<c.length;i++){if(span/c[i]<=maxn)return c[i]}return 10000}
  function num(x){return Math.round(x*1000)/1000}
  /* đồ thị: o={L,T,R,B, x:[min,max], y:[min,max], xl, yl, nx, ny} */
  function plot(o){
    var xs=nice(o.x[1]-o.x[0],o.nx||8),ys=nice(o.y[1]-o.y[0],o.ny||6);
    var X=function(v){return o.L+(o.R-o.L)*(v-o.x[0])/(o.x[1]-o.x[0])},Y=function(v){return o.B-(o.B-o.T)*(v-o.y[0])/(o.y[1]-o.y[0])};
    var s='',k;
    for(k=Math.ceil(o.x[0]/xs-1e-9);k*xs<=o.x[1]+1e-9;k++){var xv=num(k*xs);s+=line(X(xv),o.T,X(xv),o.B,C.grid,.9)+T(X(xv),o.B+15,F(xv,xs<1?2:0),{fs:11,fill:C.mute})}
    for(k=Math.ceil(o.y[0]/ys-1e-9);k*ys<=o.y[1]+1e-9;k++){var yv=num(k*ys);s+=line(o.L,Y(yv),o.R,Y(yv),C.grid,.9)+T(o.L-5,Y(yv)+4,F(yv,ys<1?2:0),{fs:11,anchor:'end',fill:C.mute})}
    if(o.y[0]<0&&o.y[1]>0)s+=line(o.L,Y(0),o.R,Y(0),C.mute,1.6);
    if(o.x[0]<0&&o.x[1]>0)s+=line(X(0),o.T,X(0),o.B,C.mute,1.6);
    s+=T(o.R,o.B+30,o.xl||'',{fs:12,anchor:'end',fill:C.mute})+T(o.L+2,o.T-6,o.yl||'',{fs:12,anchor:'start',fill:C.mute});
    return {X:X,Y:Y,svg:s};
  }
  function path(pts,X,Y,col,w){return '<polyline fill="none" stroke="'+col+'" stroke-width="'+(w||3.5)+'" stroke-linejoin="round" stroke-linecap="round" points="'+pts.map(function(p){return X(p[0])+','+Y(p[1])}).join(' ')+'"/>'}
  /* câu kiểm tra lại: gen() trả {t, good, bad:[3 chuỗi], tr:[bẫy cho từng bad hoặc -1], h, e} */
  function rt(gen){
    for(var i=0;i<80;i++){
      var g=gen(),all=[g.good].concat(g.bad);
      if(new Set(all).size<4)continue;
      var idx=[0,1,2,3].sort(function(){return Math.random()-.5}),trs=[-1].concat(g.tr||[-1,-1,-1]);
      return {t:g.t,o:idx.map(function(j){return all[j]}),c:idx.indexOf(0),tr:idx.map(function(j){return trs[j]}),h:g.h,e:g.e}}
    throw new Error('retest không sinh được đề')}
  function ri(a,b){return a+Math.floor(Math.random()*(b-a+1))}
  function pick(a){return a[Math.floor(Math.random()*a.length)]}
  /* thanh dưới cùng: bảng lưu ý g */
  var G=10;
  return {C:C,th:th,F:F,eq:eq,T:T,arrow:arrow,line:line,circle:circle,rect:rect,panel:panel,svg:svg,out:out,nice:nice,plot:plot,path:path,rt:rt,ri:ri,pick:pick,G:G};
})();
