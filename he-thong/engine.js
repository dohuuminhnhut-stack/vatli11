/* Engine dùng chung cho bộ bài học Vật lí 11 tương tác. Không phụ thuộc thư viện. */
(function(){
'use strict';
/* Ghép bài = phần mã (he-thong/thi-nghiem/bai-XX.js → window.LESSON) + phần chữ (noi-dung/bai-XX.js → window.NOI_DUNG).
   Chữ trong noi-dung/ ghi đè lên chữ dự phòng trong file mã. ?xemthu=1: dùng bản nháp từ trang soạn nội dung (chỉ máy này thấy). */
var L=(function(){
  var C=window.LESSON||{},ND=window.NOI_DUNG;
  try{if(ND&&/[?&]xemthu=1/.test(location.search)){var pv=localStorage.getItem('vl11:xemthu:'+ND.id);if(pv){ND=JSON.parse(pv);window.__xemthu=1}}}catch(e){}
  function mg(a,b){Object.keys(b).forEach(function(k){var x=b[k],y=a[k];
    if(x&&typeof x==='object'&&y&&typeof y==='object'&&Array.isArray(x)===Array.isArray(y)){
      if(Array.isArray(x)){y.length=x.length;x.forEach(function(v,i){if(v&&typeof v==='object'&&y[i]&&typeof y[i]==='object'&&!Array.isArray(v))mg(y[i],v);else y[i]=v})}
      else mg(y,x)}
    else a[k]=x});return a}
  if(ND){var id=C.id;mg(C,ND);if(id)C.id=id}
  return C;
})();
var MINTH=L.MINTH||9, PKEY='vl11:profile', NKEY='vl11:notes:'+L.id;
var CONF=[{k:'high',e:'😎',t:'Khỏi phải bàn'},{k:'mid',e:'😅',t:'Hơi rén nhẹ'},{k:'low',e:'🥲',t:'Bị yếu nghề'}];
function $(s,r){return (r||document).querySelector(s)}
function el(tag,cls,html){var e=document.createElement(tag);if(cls)e.className=cls;if(html!=null)e.innerHTML=html;return e}
function now(){return performance.now()}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function shuffle(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1));var t=a[i];a[i]=a[j];a[j]=t}return a}
function store(k,v){try{if(v===undefined)return localStorage.getItem(k);localStorage.setItem(k,v)}catch(e){return null}}
var REDUCED=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
function fmt(x,d){d=d==null?1:d;var s=(Math.round(x*Math.pow(10,d))/Math.pow(10,d)).toFixed(d);s=s.replace(/\.0+$/,'').replace(/(\.\d*?)0+$/,'$1');if(s==='-0')s='0';return s.replace('-','−').replace('.',',')}
window.fmtNum=fmt;

/* ---- chỉ số dưới / mũ: v_0 -> v<sub>0</sub>, v_{tb}, t^2 ---- */
var SUBRE=/([A-Za-zđĐΔωα-ω])_(?:\{([^}]{1,6})\}|([0-9A-Za-zđ∞]+))|([A-Za-z0-9)])\^(?:\{(-?[0-9]{1,2})\}|(-?[0-9]))/;
function subst(root){
  if(!root||root.nodeType===3&&!root.parentNode)return;
  var w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,{acceptNode:function(n){
    var p=n.parentNode;if(!p)return 2;
    if(/^(SCRIPT|STYLE|TEXTAREA|INPUT|CODE)$/.test(p.nodeName))return 2;
    if(p.closest&&p.closest('svg,.nosub'))return 2;
    return SUBRE.test(n.nodeValue)?1:2}});
  var list=[];while(w.nextNode())list.push(w.currentNode);
  list.forEach(function(n){
    var s=n.nodeValue,re=new RegExp(SUBRE.source,'g'),m,last=0,f=document.createDocumentFragment();
    while((m=re.exec(s))){
      if(m[1]){f.append(s.slice(last,m.index)+m[1]);var sb=document.createElement('sub');sb.textContent=m[2]||m[3];f.append(sb)}
      else{f.append(s.slice(last,m.index)+m[4]);var sp=document.createElement('sup');sp.textContent=m[5]||m[6];f.append(sp)}
      last=m.index+m[0].length}
    f.append(s.slice(last));n.parentNode.replaceChild(f,n)});
}
var mo=new MutationObserver(function(ms){ms.forEach(function(m){m.addedNodes.forEach(function(n){if(n.nodeType===1)subst(n);else if(n.nodeType===3&&n.parentNode)subst(n.parentNode)});if(m.type==='characterData'&&m.target.parentNode)subst(m.target.parentNode)})});

/* ---- sao nổi khối ---- */
var SYM='<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>'+
'<linearGradient id="sg1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff2a8"/><stop offset=".45" stop-color="#ffc928"/><stop offset="1" stop-color="#e08a00"/></linearGradient>'+
'<linearGradient id="sg0" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9d96c4"/><stop offset="1" stop-color="#5d5688"/></linearGradient>'+
'<symbol id="st-on" viewBox="0 0 24 24"><path d="M12 2.2l2.9 6.2 6.8.8-5 4.7 1.3 6.7L12 17.1 5.9 20.6l1.3-6.7-5-4.7 6.8-.8z" fill="url(#sg1)" stroke="#b86e00" stroke-width="1" stroke-linejoin="round"/><path d="M12 4.6l1.9 4.1 4.4.5-2.2 2.1" fill="none" stroke="#fffbe0" stroke-width="1.1" stroke-linecap="round" opacity=".85"/></symbol>'+
'<symbol id="st-off" viewBox="0 0 24 24"><path d="M12 2.2l2.9 6.2 6.8.8-5 4.7 1.3 6.7L12 17.1 5.9 20.6l1.3-6.7-5-4.7 6.8-.8z" fill="url(#sg0)" stroke="#3f3a63" stroke-width="1" stroke-linejoin="round"/></symbol></defs></svg>';
function star(on,cls){return '<svg class="stsvg '+(on?'':'off ')+(cls||'')+'" viewBox="0 0 24 24"><use href="#'+(on?'st-on':'st-off')+'"/></svg>'}

/* ---- trạng thái ---- */
var S={profile:null,R:{},order:[],cur:-1,startedAt:Date.now(),moves:0,finished:false,trapsRead:false};
var items=[],app;
function toast(msg,ms){var t=el('div','toast',msg);document.body.append(t);setTimeout(function(){t.remove()},ms||3500)}
function scrollTo(e){try{e.scrollIntoView({behavior:REDUCED?'auto':'smooth',block:'start'})}catch(x){e.scrollIntoView()}}

/* ---- khối trắc nghiệm ---- */
function mcBlock(box,q,o){
  o=o||{};
  var order=shuffle(q.o.map(function(_,i){return i}));
  var rec={attempts:[],ok1:null,tFirst:null,conf:null,flags:[],traps:[],t0:now()};
  var locked=false,done=false,sel=null,btns={};
  box.append(el('div','qtext',q.t));
  var wrap=el('div','opts');box.append(wrap);
  order.forEach(function(i){var b=el('button','opt',q.o[i]);b.type='button';b.dataset.i=i;b.onclick=function(){pick(i)};wrap.append(b);btns[i]=b});
  var conf=el('div','conf glock','<div class="lbl">Em tự tin cỡ nào? Chọn xong mới biết đáp án.</div>');
  CONF.forEach(function(c){var b=el('button',null,c.e+' '+c.t);b.type='button';b.dataset.conf=c.k;b.onclick=function(){rec.conf=c.k;submit(sel)};conf.append(b)});
  box.append(conf);
  var fb=el('div');box.append(fb);
  var hintBtn=null;
  // o.lost: lần trước đã sai câu này rồi tải lại trang -> làm lại để hiểu, nhưng không còn sao
  if(o.lost){rec.ok1=false;rec.flags.push('tải lại trang sau khi sai');
    fb.append(el('div','fb hint','Lần trước em đã chọn sai câu này nên câu này không còn sao. Em vẫn làm lại để hiểu bài.'))}
  function pick(i){
    if(locked||done)return;
    if(rec.tFirst==null)rec.tFirst=(now()-rec.t0)/1000;
    if(rec.attempts.length===0&&!o.noConf&&!o.lost){
      sel=i;Object.keys(btns).forEach(function(k){btns[k].classList.toggle('sel',+k===i)});
      conf.classList.remove('glock');return}
    submit(i)}
  function lock(sec){
    locked=true;var note=el('div','cool-note');fb.append(note);
    Object.keys(btns).forEach(function(k){if(!btns[k].disabled)btns[k].classList.add('cool')});
    var n=sec;note.textContent='Đọc gợi ý đã, mở lại sau '+n+' giây…';
    var iv=setInterval(function(){n--;if(n<=0){clearInterval(iv);locked=false;note.remove();Object.keys(btns).forEach(function(k){btns[k].classList.remove('cool')})}else note.textContent='Đọc gợi ý đã, mở lại sau '+n+' giây…'},1000)}
  function submit(i){
    rec.attempts.push(i);
    var ok=i===q.c,first=rec.attempts.length===1&&!o.lost;
    if(first&&!ok&&o.onLost)o.onLost();
    if(first){rec.ok1=ok;conf.classList.add('glock');
      if(rec.conf==='high'&&!ok)rec.flags.push('tự tin nhưng sai');
      if(rec.tFirst<MINTH&&!o.isReason)rec.flags.push('trả lời quá nhanh')}
    if(rec.attempts.length>=3&&rec.flags.indexOf('thử từng đáp án')<0)rec.flags.push('thử từng đáp án');
    Object.keys(btns).forEach(function(k){btns[k].classList.remove('sel')});
    fb.innerHTML='';
    if(ok){
      done=true;btns[i].classList.add('good');
      Object.keys(btns).forEach(function(k){btns[k].disabled=true});
      rec.tTotal=(now()-rec.t0)/1000;
      if(q.r&&!o.isReason){
        fb.append(el('div','fb good','<b>Đúng rồi.</b> Giờ trả lời thêm: vì sao?'));
        var sub=el('div','rsn');box.append(sub);
        mcBlock(sub,q.r,{isReason:true,noConf:true,onLost:o.onLost,onDone:function(r){rec.reason=r;if(!r.ok1)rec.flags.push('sai lí do');fin()}});
      } else fin();
    } else {
      btns[i].classList.add('bad');btns[i].disabled=true;
      if(q.tr&&q.tr[i]!=null&&q.tr[i]>=0)rec.traps.push(q.tr[i]);
      fb.append(el('div','fb hint','<b>Chưa đúng.</b> Gợi ý: '+(q.h||'đọc lại đề thật chậm.')+(first?'<br><small>Câu này không còn sao, nhưng vẫn làm tiếp để hiểu bài.</small>':'')));
      lock(4)}
  }
  function fin(){
    rec.star=!!rec.ok1&&(!rec.reason||!!rec.reason.ok1);
    fb.append(el('div','fb good','<b>Giải thích:</b> '+q.e));
    if(o.onDone)o.onDone(rec)}
  return rec;
}

/* ---- khối đúng/sai ---- */
function tfBlock(box,tf,o){
  var rec={flags:[],t0:now(),answers:[],tFirst:null,wrong:0};
  box.append(el('div','qtext',tf.t));
  var ans=new Array(tf.s.length),rows=[];
  tf.s.forEach(function(s,i){
    var r=el('div','tfi');r.append(el('div','tt',(i+1)+'. '+s.t));
    var tb=el('div','tb'),bt=el('button',null,'Đúng'),bf=el('button',null,'Sai');bt.type=bf.type='button';
    function set(v){if(r.dataset.lock)return;if(rec.tFirst==null)rec.tFirst=(now()-rec.t0)/1000;ans[i]=v;bt.classList.toggle('sel',v===true);bf.classList.toggle('sel',v===false);chk.disabled=ans.some(function(a){return a==null})}
    bt.onclick=function(){set(true)};bf.onclick=function(){set(false)};
    tb.append(bt,bf);r.append(tb);box.append(r);rows.push({r:r,bt:bt,bf:bf})});
  var chk=el('button',null,'Chốt câu này');chk.type='button';chk.disabled=true;box.append(chk);
  var fb=el('div');box.append(fb);
  chk.onclick=function(){
    var good=0;rec.tTotal=(now()-rec.t0)/1000;
    tf.s.forEach(function(s,i){
      var ok=ans[i]===s.v;if(ok)good++;rows[i].r.dataset.lock=1;
      rows[i].bt.disabled=rows[i].bf.disabled=true;
      var right=s.v?rows[i].bt:rows[i].bf;right.classList.remove('sel');right.classList.add('good');
      if(!ok){var w=s.v?rows[i].bf:rows[i].bt;w.classList.remove('sel');w.classList.add('bad')}
      var ex=(s.e||'').replace(/^(Đúng|Sai)[.:]?\s*/,'');
      rows[i].r.append(el('div','fb '+(ok?'good':'bad'),ok?('✔ Đúng rồi, ý này '+(s.v?'đúng':'sai')+'.'+(ex?' '+ex:'')):('✘ Chưa đúng: ý này '+(s.v?'ĐÚNG':'SAI')+'.'+(ex?' '+ex:''))))});
    rec.answers=ans.slice();rec.wrong=tf.s.length-good;
    if(ans.every(function(a){return a===ans[0]}))rec.flags.push('chọn cùng một đáp án cho cả 4 ý');
    if(rec.tFirst!=null&&rec.tTotal<2*MINTH)rec.flags.push('trả lời quá nhanh');
    rec.star=good>=3;chk.remove();
    fb.append(el('div','fb '+(rec.star?'good':'hint'),rec.star?'<b>Được sao</b> (đúng '+good+'/'+tf.s.length+' ý).':'<b>Chưa đủ 3/4 ý</b> (đúng '+good+'/'+tf.s.length+'), câu này không có sao.'));
    o.onDone(rec)};
  return rec;
}

/* ---- phòng thí nghiệm ----
   Dữ liệu lớp 11: svg(s) trả phần bên trong khung (viewBox lấy từ cfg.vb), out(s) trả mảng [nhãn, giá trị].
   cfg.anim: hoạt ảnh chạy liên tục theo s.tt (0 → 4 s rồi lặp); kéo thanh trượt thì dừng ở t = 0, thả tay chạy tiếp. */
var lab={st:{},raf:0,ta:0,timer:0};
function buildLab(){
  var cfg=typeof L.lab==='function'?L.lab():L.lab;lab.cfg=cfg;
  /* Bàn thí nghiệm: hình + số liệu (khung dính) | đề nhiệm vụ đang làm + thanh trượt.
     Nhiệm vụ đang làm luôn nằm sát thanh trượt; nhiệm vụ đã xong dồn xuống dưới bàn. */
  var wrap=el('div','labwrap glock');
  var stage=el('div','lab-stage'),side=el('div','lab-side');
  var fr=el('div','graphframe'),gs=el('div','gsvg');fr.append(gs);stage.append(fr);
  var out=el('div','readout');stage.append(out);
  var task=el('div','lab-task'),done=el('div','lab-done');
  side.append(task);wrap.append(stage,side,done);
  cfg.sliders.forEach(function(s){lab.st[s.k]=s.val});
  var ctrls=el('div','ctrls'),hold=0,paused=false,last=0;
  cfg.sliders.forEach(function(s){
    var row=el('div','srow'),sl=el('div','sl','<span>'+s.label+'</span>');
    var o=el('output',null,s.fmt?s.fmt(s.val):String(s.val));sl.append(o);
    var inp=document.createElement('input');inp.type='range';inp.min=s.min;inp.max=s.max;inp.step=s.step;inp.value=s.val;inp.dataset.k=s.k;
    inp.setAttribute('aria-label',String(s.label).replace(/<[^>]+>/g,''));
    function upd(){lab.st[s.k]=parseFloat(inp.value);o.textContent=s.fmt?s.fmt(lab.st[s.k]):inp.value;if(cfg.anim){lab.st.tt=0;hold=Infinity}draw()}
    function rel(){hold=now()/1000+0.8}
    inp.addEventListener('input',upd);
    inp.addEventListener('change',function(){upd();if(cfg.anim)rel();S.moves++;if(lab.onMove)lab.onMove();if(cfg.onchange){cfg.onchange(lab.st);draw()}});
    if(cfg.anim){['pointerdown','touchstart'].forEach(function(ev){inp.addEventListener(ev,function(){lab.st.tt=0;hold=Infinity},{passive:true})});
      ['pointerup','pointercancel','touchend','touchcancel','blur'].forEach(function(ev){inp.addEventListener(ev,rel,{passive:true})})}
    row.append(sl,inp);ctrls.append(row);s.el=inp});
  side.append(ctrls);
  if(cfg.anim&&!REDUCED){
    var pz=el('button','ghost','⏸ Tạm dừng hoạt ảnh');pz.type='button';side.append(pz);
    pz.onclick=function(){paused=!paused;pz.textContent=paused?'▶ Chạy tiếp':'⏸ Tạm dừng hoạt ảnh'};
    var loop=function(ms){var n=ms/1000,dt=Math.min(.1,n-last);last=n;if(!paused&&n>hold){lab.st.tt=((lab.st.tt||0)+dt)%4;draw()}lab.raf=requestAnimationFrame(loop)};
    requestAnimationFrame(function(ms){last=ms/1000;loop(ms)})}
  side.append(el('div','rot','Xoay ngang điện thoại để hình to hơn.'));
  lab.gs=gs;lab.out=out;lab.wrap=wrap;lab.stage=stage;lab.task=task;lab.done=done;
  function draw(){
    var inner=cfg.svg(lab.st,lab.ta);
    inner=/^\s*<svg/.test(inner)?inner:'<svg viewBox="'+(cfg.vb||'0 0 520 220')+'" xmlns="http://www.w3.org/2000/svg" role="img" class="l11">'+inner+'</svg>';
    gs.innerHTML=window.K&&K.th?K.th(inner):inner;
    var r=cfg.out(lab.st);
    out.innerHTML=Array.isArray(r)?r.map(function(p){return '<div>'+p[0]+'<b>'+p[1]+'</b></div>'}).join(''):r}
  lab.draw=draw;draw();
  return wrap;
}
/* đưa thẻ nhiệm vụ lên bàn (sát thanh trượt) / trả về chỗ cũ trong danh sách đã xong */
function labTake(it){
  if(!it.inLab||!lab.task||it.card.parentNode===lab.task)return;
  it.home=document.createComment(it.id);it.card.before(it.home);
  lab.task.append(it.card)}
function labRelease(it){
  if(!it.home)return;it.home.replaceWith(it.card);it.home=null}
/* cuộn sao cho đề nhiệm vụ nằm ngay dưới khung hình đang dính (điện thoại) hoặc cả bàn vào khung (máy tính) */
function labFocus(){
  var two=matchMedia('(min-width:900px)').matches;
  var pv=lab.wrap.previousElementSibling,tgt=two?(pv&&pv.classList.contains('sec')?pv:lab.wrap):lab.task;
  var st=getComputedStyle(lab.stage).position==='sticky'&&!two?lab.stage.getBoundingClientRect().height:0;
  var y=tgt.getBoundingClientRect().top+window.scrollY-st-8;
  try{window.scrollTo({top:Math.max(0,y),behavior:REDUCED?'auto':'smooth'})}catch(x){window.scrollTo(0,y)}}


/* ---- nhiệm vụ ---- */
function missionBlock(box,m,o){
  var rec={flags:[],t0:now(),tFirst:null,wrong:0,hint:false,startMoves:S.moves};
  box.append(el('div','goal',m.t.charAt(0).toUpperCase()+m.t.slice(1)));
  var hb=el('button','ghost','💡 Gợi ý (mất sao)');hb.type='button';
  var cb=el('button',null,'Chốt kết quả');cb.type='button';
  var mv=el('span','moves');
  var row=el('div','row');row.append(cb,hb,mv);box.append(row);
  var fb=el('div');box.append(fb);
  function upd(){var n=S.moves-rec.startMoves;mv.textContent='Số lần chỉnh: '+n+' (quá 20 lần thì mất sao)'}
  upd();
  if(o.lost){rec.lostPrev=o.lost;fb.append(el('div','fb hint','Lần trước em đã '+(o.lost==='hint'?'dùng gợi ý':'chỉnh quá 20 lần')+' ở nhiệm vụ này nên nhiệm vụ không còn sao. Em vẫn làm để hiểu bài.'))}
  lab.onMove=function(){if(rec.tFirst==null)rec.tFirst=(now()-rec.t0)/1000;upd();
    if(S.moves-rec.startMoves>20&&!rec.lostSent&&o.onLost){rec.lostSent=1;o.onLost('moves')}};
  hb.onclick=function(){rec.hint=true;if(o.onLost&&!rec.lostSent){rec.lostSent=1;o.onLost('hint')}fb.append(el('div','fb hint','<b>Gợi ý:</b> '+m.h))};
  cb.onclick=function(){
    if(m.ok(lab.st)){
      rec.tTotal=(now()-rec.t0)/1000;rec.moves=S.moves-rec.startMoves;
      if(rec.tFirst==null)rec.tFirst=rec.tTotal;
      if(rec.moves>20)rec.flags.push('chỉnh mò');
      rec.star=!rec.hint&&rec.moves<=20&&!rec.lostPrev;
      cb.disabled=hb.disabled=true;lab.onMove=null;
      fb.innerHTML='';
      var why=rec.hint?'em đã dùng gợi ý':rec.moves>20?'em chỉnh quá 20 lần':'lần trước em đã '+(rec.lostPrev==='hint'?'dùng gợi ý':'chỉnh quá 20 lần');
      fb.append(el('div','fb good','<b>Đúng rồi.</b> '+m.d+(rec.star?'':'<br><small>Câu này không có sao vì '+why+'.</small>')));
      fb.append(el('div','keep','<b>Ghi nhớ:</b> '+m.k));
      o.onDone(rec)}
    else{rec.wrong++;fb.innerHTML='';fb.append(el('div','fb bad','Chưa khớp đề. Đọc lại yêu cầu rồi chỉnh tiếp (nhìn đồ thị và các ô số liệu để kiểm tra).'))}};
  return rec;
}

/* ---- khung các bước ---- */
function build(){
  app=$('#app');window.MS=L.MS;window.mi=0;
  L.total=L.Q.length+L.MS.length+1+(L.TF?L.TF.length:0);
  document.body.insertAdjacentHTML('afterbegin',SYM);
  app.innerHTML='';
  var hero=el('div','hero');
  hero.className='hero herocard';
  hero.innerHTML='<div class="htext"><div class="kicker"><span>Vật lí 11</span>'+esc(L.chapter||'')+'</div><h1>'+L.title+'</h1><p>'+(L.intro||'')+'</p>'+
   '<div class="steps"><span><i>1</i>Đoán</span><span><i>2</i>Thí nghiệm</span><span><i>3</i>Tự kiểm tra</span><span class="mx">Tối đa '+L.total+' sao</span></div></div>'+
   '<div class="hart nosub" aria-hidden="true">'+heroArt(L.chapter)+'</div>';
  app.append(hero);
  var prof=el('div','card profile');app.append(prof);
  var prog=el('div','progress');app.append(prog);
  var cont=el('div','steps');app.append(cont);
  // profile
  var P=null;try{P=JSON.parse(store(PKEY)||'null')}catch(e){}
  prof.innerHTML=(P&&P.name?'<h3>Chào lại '+esc(P.name)+'!</h3>':'<h3>Bước 0 · Em là ai?</h3>')+
   '<p class="cool-note">Thầy/cô cần biết bài này của ai. Thông tin được lưu trên máy em và gửi cho thầy/cô khi em bấm Nộp bài.</p>'+
   '<label class="f">Họ và tên<input type="text" id="pn" autocomplete="name" value="'+esc(P?P.name||'':'')+'"></label>'+
   '<label class="f">Lớp<input type="text" id="pc" value="'+esc(P?P.cls||'':'')+'"></label>'+
   '<label class="f">Trường<input type="text" id="ps" value="'+esc(P?P.school||'':'')+'"></label>'+
   '<button type="button" id="go">Bắt đầu làm bài</button> <span class="cool-note" id="pe"></span>';
  // items
  var QS=L.Q;
  items.push({id:'q0',kind:'q',q:QS[0],title:'Đoán trước',sec:'1 · Đoán trước khi thí nghiệm'});
  L.MS.forEach(function(m,k){items.push({id:'m'+(k+1),kind:'ms',m:m,title:'Nhiệm vụ '+(k+1),sec:k===0?'2 · Phòng thí nghiệm':null,inLab:true})});
  for(var i=1;i<QS.length;i++)items.push({id:'q'+i,kind:'q',q:QS[i],title:'Thử sức '+i,sec:i===1?'3 · Thử sức':null});
  items.push({id:'rt',kind:'q',q:L.retest(),title:'Kiểm tra lại (đổi số)',sec:'4 · Kiểm tra lại',retest:true});
  L.TF.forEach(function(tf,k){items.push({id:'tf'+(k+1),kind:'tf',tf:tf,title:'Đúng hay sai '+(k+1),sec:k===0?'5 · Đúng hay sai?':null})});
  var labwrap=null;
  items.forEach(function(it,n){
    it.n=n;
    if(it.sec){it.secEl=el('div','sec glock',it.sec);cont.append(it.secEl);
      if(it.id==='q1'&&L.CARDS&&L.CARDS.length){it.extra=el('div','card fcards glock','<h3>📌 Công thức bỏ túi</h3><div class="cards">'+L.CARDS.map(function(c){return '<div class="c"><div class="ct">'+c[0]+'</div><div class="f">'+c[1]+'</div><div class="cd">'+c[2]+'</div></div>'}).join('')+'</div>');cont.append(it.extra)}}
    if(it.inLab&&!labwrap){labwrap=buildLab();cont.append(labwrap);it.labFirst=true}
    it.labwrap=it.inLab?labwrap:null;
    var card=el('div','card step glock');card.dataset.id=it.id;
    var head=el('div','qhead',star(false,'st')+'<div class="qt">'+it.title+'<span class="tag">'+(it.kind==='ms'?'Nhiệm vụ kéo thanh trượt':it.kind==='tf'?'4 ý, đúng ít nhất 3 ý thì được sao':'1 câu hỏi')+'</span></div>');
    card.append(head);var body=el('div','body');card.append(body);it.card=card;it.body=body;it.head=head;
    (it.inLab?lab.done:cont).append(card)});
  items.forEach(function(it){S.R[it.id]={id:it.id,pending:true}});
  renderProgress(prog);
  S.prog=prog;S.cont=cont;
  // bài đang làm dở (lưu trên máy)
  var G=progLoad(),nd=G?Object.keys(G.R).length:0,has=G&&(nd>0||Object.keys(G.lost).length>0);
  if(has){
    var gst=Object.keys(G.R).filter(function(k){return G.R[k].star}).length;
    var box=el('div','resume');
    box.innerHTML='<p class="fb hint"><b>'+(nd>=items.length?'Em đã làm xong bài này':'Em đang làm dở bài này')+'</b> ('+esc(G.name)+'): xong '+nd+'/'+items.length+' mục, được '+gst+' sao.</p>';
    var bc=el('button',null,nd>=items.length?'Xem lại kết quả':'Làm tiếp');bc.type='button';bc.id='go';
    var bn=el('button','ghost','Làm lại từ đầu');bn.type='button';
    bn.onclick=function(){if(!confirm('Làm lại từ đầu? Kết quả đang lưu của bài này sẽ bị xoá.'))return;progClear();location.reload()};
    var oldGo=$('#go');oldGo.replaceWith(box);box.append(bc,document.createTextNode(' '),bn,$('#pe'));
  }
  $('#go').onclick=function(){
    var n=$('#pn').value.trim(),c=$('#pc').value.trim(),s=$('#ps').value.trim();
    if(!n||!c||!s){$('#pe').textContent='Điền đủ họ tên, lớp, trường nhé.';return}
    S.profile={name:n,cls:c,school:s};store(PKEY,JSON.stringify(S.profile));
    prof.innerHTML='<div class="row"><b>'+esc(n)+'</b><span class="pill">Lớp '+esc(c)+'</span><span class="pill">'+esc(s)+'</span></div>';
    if(has&&G.name===n){resume(G);return}
    if(has){progClear();toast('Tên khác với bài đang lưu nên em bắt đầu bài mới.')}
    S.startedAt=Date.now();progSave();unlock(0)};
}

/* ---- lưu tiến độ trên máy: tải lại trang không mất sao ---- */
var PFX=PKEY.split(':')[0]+':',GKEY=PFX+'prog:'+L.id,SKEY=PFX+'scores';
function progLoad(){
  var g=null;try{g=JSON.parse(store(GKEY)||'null')}catch(e){}
  if(!g||g.v!==1||g.n!==items.length||!g.R)return null;
  Object.keys(g.R).forEach(function(k){if(!items.some(function(it){return it.id===k}))delete g.R[k]});
  g.lost=g.lost||{};return g}
function progClear(){try{localStorage.removeItem(GKEY)}catch(e){}}
function progSave(){
  if(!S.profile)return;
  var R={};items.forEach(function(it){var r=S.R[it.id];if(r&&!r.pending)R[it.id]=r});
  var g={v:1,n:items.length,name:S.profile.name,startedAt:S.startedAt,moves:S.moves,R:R,lost:S.lost||{},lq:S.lostQ||{},at:Date.now()};
  try{store(GKEY,JSON.stringify(g))}catch(e){}
  // điểm tóm tắt cho trang mục lục
  var sc={};try{sc=JSON.parse(store(SKEY)||'{}')||{}}catch(e){}
  var st=0,nd=0;Object.keys(R).forEach(function(k){nd++;if(R[k].star)st++});
  var PG=(location.pathname.split('/').pop()||'').replace(/\.html$/,'')||L.id,old=sc[PG]||{};
  var seq=items.map(function(it){var r=R[it.id];return r?(r.star?'1':'0'):'-'}).join('');
  sc[PG]={seq:seq,stars:st,done:nd,n:items.length,total:L.total,best:Math.max(old.best||0,nd===items.length?st:0),at:Date.now()};
  store(SKEY,JSON.stringify(sc))}
function markLost(it,why){S.lost=S.lost||{};S.lostQ=S.lostQ||{};
  if(!S.lost[it.id]){S.lost[it.id]=why||1;if(it.kind==='q')S.lostQ[it.id]=it.q;progSave()}}
function resume(g){
  S.startedAt=g.startedAt||Date.now();S.moves=g.moves||0;S.lost=g.lost||{};S.lostQ=g.lq||{};
  var next=-1;
  items.forEach(function(it){var r=g.R[it.id];
    if(r){if(r.qsnap)it.q=r.qsnap;S.R[it.id]=r;showDone(it,r)}
    else if(next<0)next=it.n});
  renderProgress(S.prog);
  if(next>=0)unlock(next);else finish();
}
function showDone(it,r){
  if(it.secEl)it.secEl.classList.remove('glock');
  if(it.extra)it.extra.classList.remove('glock');
  if(it.labwrap)it.labwrap.classList.remove('glock');
  it.card.classList.remove('glock');
  it.head.querySelector('svg').outerHTML=star(!!r.star,'st');
  var h='<p class="cool-note">Em đã làm mục này '+(r.star?'và được sao.':'nhưng không có sao.')+'</p>';
  if(it.kind==='q'){var q=it.q;h+='<div class="qtext">'+q.t+'</div><div class="fb good"><b>Đáp án:</b> '+q.o[q.c]+(q.r?'. <b>Vì:</b> '+q.r.o[q.r.c]:'')+'<br><b>Giải thích:</b> '+q.e+'</div>'}
  else if(it.kind==='ms'){h+='<div class="goal">'+it.m.t+'</div><div class="fb good">'+it.m.d+'</div><div class="keep"><b>Ghi nhớ:</b> '+it.m.k+'</div>'}
  else{h+='<div class="qtext">'+it.tf.t+'</div>'+it.tf.s.map(function(s,i){var ok=r.answers&&r.answers[i]===s.v;return '<div class="fb '+(ok?'good':'bad')+'">'+(i+1)+'. '+s.t+' → <b>'+(s.v?'Đúng':'Sai')+'</b></div>'}).join('')}
  it.body.innerHTML=h}
function renderProgress(prog){
  prog.innerHTML='';var stars=0,done=0;
  items.forEach(function(it){var r=S.R[it.id];var cls='pc';var on=false;
    if(r&&!r.pending){done++;if(r.star){stars++;on=true}else cls+=' skip'}else cls+=' pend';
    prog.insertAdjacentHTML('beforeend',star(on,cls))});
  prog.append(el('span','cnt','Sao: <b>'+stars+'</b>/'+L.total+' · Xong '+done+'/'+items.length));
}
function unlock(n){
  var it=items[n];S.cur=n;it.t0=now();
  if(it.secEl)it.secEl.classList.remove('glock');
  if(it.extra)it.extra.classList.remove('glock');
  if(it.labwrap)it.labwrap.classList.remove('glock');
  it.card.classList.remove('glock');
  var lost=S.lost&&S.lost[it.id],onLost=function(why){markLost(it,why)};
  if(it.kind==='q'){
    if(lost&&S.lostQ&&S.lostQ[it.id])it.q=S.lostQ[it.id];
    it.rec=mcBlock(it.body,it.q,{lost:!!lost,onLost:onLost,onDone:function(rec){
      if(it.retest&&!rec.ok1)rec.flags.push('sai khi đổi số');
      complete(it,rec)}})}
  else if(it.kind==='tf'){it.rec=tfBlock(it.body,it.tf,{onDone:function(rec){complete(it,rec)}})}
  else if(it.kind==='ms'){labTake(it);window.mi=+it.id.slice(1)-1;lab.draw();it.rec=missionBlock(it.body,it.m,{lost:lost,onLost:onLost,onDone:function(rec){complete(it,rec)}})}
  if(it.inLab)labFocus();
  else scrollTo(it.secEl&&!it.secEl.classList.contains('glock')?it.secEl:it.card);
}
function complete(it,rec){
  rec.id=it.id;rec.kind=it.kind;rec.pending=false;S.R[it.id]=rec;
  if(it.kind==='q')rec.qsnap=it.q; // giữ đúng đề (câu đổi số sinh ngẫu nhiên) để xem lại
  progSave();
  var on=!!rec.star;it.head.querySelector('svg').outerHTML=star(on,'st'+(on?' pop':''));
  renderProgress(S.prog);
  var nxt=items[it.n+1];
  var bar=el('div','nextbar');var b=el('button',null,nxt?'Tiếp: '+nxt.title+' →':'Xong! Xem bẫy tư duy →');b.type='button';
  b.onclick=function(){bar.remove();labRelease(it);if(nxt)unlock(nxt.n);else finish()};
  bar.append(b);it.card.append(bar);
  if(!nxt)setTimeout(function(){bar.scrollIntoView({block:'center'})},50);
}

/* ---- kết thúc: bẫy + tổng kết ---- */
function totals(){var st=0,fl={},sec=0,wrong=0;items.forEach(function(it){var r=S.R[it.id];if(r.star)st++;(r.flags||[]).forEach(function(f){fl[f]=(fl[f]||0)+1});sec+=(r.tTotal||0)});return{stars:st,flags:fl,time:sec}}
function hitTraps(){var h={};items.forEach(function(it){var r=S.R[it.id];(r.traps||[]).forEach(function(t){(h[t]=h[t]||[]).push(it.title)});if(r.reason&&r.reason.traps)r.reason.traps.forEach(function(t){(h[t]=h[t]||[]).push(it.title)})});return h}
function finish(){
  S.finished=true;var T=totals();
  var sum=el('div','card summary');
  sum.innerHTML='<div class="sumhead"><div><h2>Tổng kết</h2><div class="row"><b>'+esc(S.profile.name)+'</b><span class="pill">Lớp '+esc(S.profile.cls)+'</span><span class="pill">'+esc(S.profile.school)+'</span></div></div></div>'+
   '<div class="bigstars">'+items.map(function(it){return star(!!S.R[it.id].star)}).join('')+'</div><h3 style="margin:.4em 0 0">'+T.stars+'/'+L.total+' sao</h3>';
  var lockBox=el('div','lockbox','🔒 Nhận xét của em sẽ mở sau khi đọc hết các bẫy tư duy ở trên.');
  sum.append(lockBox);
  var tr=el('div','card trapsec');tr.append(el('h2',null,'Bẫy tư duy'));
  tr.append(el('p','cool-note','Mỗi bẫy phải đọc ít nhất 5 giây mới mở bẫy tiếp theo.'));
  S.cont.append(tr);S.cont.append(sum);
  var hits=hitTraps(),k=0;
  function showTrap(){
    if(k>=L.TRAPS.length){revealSummary(sum,lockBox);return}
    var t=L.TRAPS[k],box=el('div','trap');
    box.innerHTML=(typeof t==='string'?'<h3>Bẫy '+(k+1)+'/'+L.TRAPS.length+'</h3><div class="bait">'+t+'</div>':'<h3>Bẫy '+(k+1)+': '+t.t+'</h3><div class="bait"><b>Cái bẫy:</b> '+t.w+'</div><div class="fix"><b>Cách tránh:</b> '+t.f+'</div>')+
      (hits[k]?'<div class="fb hint"><b>Em từng sa vào bẫy này</b> ở: '+hits[k].join(', ')+'.</div>':'');
    var b=el('button',null,'Đã đọc (5)');b.type='button';b.disabled=true;box.append(b);tr.append(box);
    if(k===0)scrollTo(tr);
    var n=5;var iv=setInterval(function(){n--;if(n<=0){clearInterval(iv);b.disabled=false;b.textContent=k+1<L.TRAPS.length?'Đã đọc, bẫy tiếp theo':'Đã đọc hết, xem nhận xét'}else b.textContent='Đã đọc ('+n+')'},1000);
    b.onclick=function(){b.remove();k++;showTrap()}}
  showTrap();
  if(T.stars===L.total)celebrate(T.stars);else toast('Xong bài! Em được '+T.stars+'/'+L.total+' sao. Đọc bẫy để xem nhận xét.',4500);
}
function flagText(f,n){
  var M={
   'trả lời quá nhanh':'Có '+n+' câu em chọn chưa đầy '+MINTH+' giây. Đọc đề chậm thêm một nhịp sẽ đỡ sai vặt.',
   'thử từng đáp án':'Có '+n+' câu em bấm thử nhiều đáp án liên tiếp. Thử thế chỉ giúp qua câu, không giúp hiểu bài.',
   'tự tin nhưng sai':'Có '+n+' câu em chọn "Khỏi phải bàn" mà vẫn sai. Đây là chỗ hiểu nhầm chắc nịch, nên ôn kĩ nhất.',
   'sai lí do':'Có '+n+' câu em chọn đúng đáp án nhưng sai lí do. Có thể đã đoán trúng.',
   'sai khi đổi số':'Khi đổi số ở câu kiểm tra lại, em làm sai. Em nhớ kết quả chứ chưa nắm cách làm.',
   'chỉnh mò':'Có '+n+' nhiệm vụ em kéo thanh trượt hơn 20 lần. Hãy tính trước bằng công thức rồi mới đặt số.',
   'chọn cùng một đáp án cho cả 4 ý':'Có '+n+' câu đúng/sai em chọn cùng một đáp án cho cả 4 ý. Hiếm khi cả 4 ý cùng đúng hoặc cùng sai.'};
  return M[f]||f}
function revealSummary(sum,lockBox){
  lockBox.remove();var T=totals(),hits=hitTraps();
  var good=[],bad=[];items.forEach(function(it){(S.R[it.id].star?good:bad).push(it)});
  var cm=T.stars===L.total?'Trọn '+L.total+' sao, gọn gàng! Đừng vì thế mà bỏ qua các bẫy ở trên, đề kiểm tra thích đặt chúng lắm.':
         T.stars>=8?'Rất tốt, chỉ lệch một hai chỗ nhỏ. Xem thẻ "Chỗ cần ôn" bên dưới là xong.':
         T.stars>=5?'Nền đã có, nhưng còn vài chỗ hổng. Chỗ cần ôn bên dưới đáng để dành 10 phút.':
         'Chưa ổn, nhưng em đã làm đến cuối bài, như vậy là đủ để biết mình hổng chỗ nào. Ôn các thẻ bên dưới rồi làm lại.';
  var cm2=cm+' '+(L.END||'');
  var h='<div class="fb good">'+cm+'</div><div class="punch">'+(L.END||'')+'</div>';
  var nflag=Object.keys(T.flags).length;
  h+='<div class="tiles"><div><b>'+good.length+'</b>làm chắc</div><div><b>'+bad.length+'</b>cần ôn</div><div><b>'+nflag+'</b>thói quen</div></div>';
  if(good.length)h+='<h3>Làm chắc</h3><ul class="solid">'+good.map(function(it){return '<li>'+it.title+': '+(it.kind==='q'?shortT(it.q.t):it.kind==='ms'?shortT(it.m.t):shortT(it.tf.t))+'</li>'}).join('')+'</ul>';
  if(bad.length){h+='<h3>Chỗ cần ôn</h3>';bad.forEach(function(it){h+=review(it)})}
  h+='<h3>Thói quen làm bài</h3>';
  h+=nflag?'<ul>'+Object.keys(T.flags).map(function(f){return '<li>'+flagText(f,T.flags[f])+'</li>'}).join('')+'</ul>':'<p>Chưa thấy thói quen đáng lo. Em đọc đề chậm và chắc.</p>';
  var trh=Object.keys(hits);if(trh.length)h+='<p>Em đã sa vào: '+trh.map(function(i){var t=L.TRAPS[i];return '<b>'+(typeof t==='string'?'bẫy '+(+i+1):t.t)+'</b>'}).join('; ')+'.</p>';
  var more=L.MORE?'<details><summary>Biết thêm</summary><div>'+L.MORE+'</div></details>':'';
  var holder=el('div',null,h+more);sum.append(holder);
  // ghi nhớ từng nhiệm vụ
  var notes=el('div',null,'<h3>Sổ ghi chép của em</h3><textarea id="note" placeholder="Em muốn nhớ điều gì từ bài này?"></textarea>');
  var ta=notes.querySelector('textarea');ta.value=store(NKEY)||'';ta.oninput=function(){store(NKEY,ta.value)};sum.append(notes);
  // bảng chi tiết cho giáo viên
  var rows=items.map(function(it){var r=S.R[it.id];return '<tr><td>'+it.title+'</td><td>'+(r.star?'★':'–')+'</td><td>'+f1(r.tFirst)+'</td><td>'+f1(r.tTotal)+'</td><td>'+(r.attempts?r.attempts.length-1:(r.wrong||0))+'</td><td>'+((r.flags||[]).join('; ')||'')+'</td></tr>'}).join('');
  sum.append(el('details',null,'<summary>Bảng số liệu chi tiết (cho thầy/cô)</summary><table class="dt"><tr><th>Mục</th><th>Sao</th><th>Nghĩ (s)</th><th>Tổng (s)</th><th>Số sai</th><th>Cờ</th></tr>'+rows+'</table>'));
  // nộp bài
  var code=makeCode(T);
  var sid=L.id+'-'+Date.now().toString(36)+Math.random().toString(36).slice(2,6);
  var sub=el('div','card submitcard',null);
  sub.innerHTML='<h3>Nộp bài cho thầy/cô</h3><p>Bấm <b>Nộp bài</b> để gửi kết quả cho thầy/cô. Chờ đến khi hiện dòng chữ xanh “Đã nộp thành công”.</p>'+
    '<button type="button" class="sendbtn">📤 Nộp bài</button><div class="sendst" aria-live="polite"></div>'+
    '<details class="fallback"><summary>Không nộp được? Dùng mã nộp bài</summary><p>Sao chép mã này và gửi cho thầy/cô qua Zalo.</p><textarea class="code nosub" readonly id="code"></textarea></details>';
  sub.querySelector('textarea').value=code;
  var sb=sub.querySelector('.sendbtn'),st=sub.querySelector('.sendst');
  function setSt(cls,msg){st.className='sendst '+cls;st.innerHTML=msg}
  if(!window.SUBMIT_URL){sb.disabled=true;setSt('bad','Thầy/cô chưa cài địa chỉ nhận bài. Em mở mục “Không nộp được?” bên dưới để lấy mã nộp.')}
  sb.onclick=function(){
    sb.disabled=true;sb.textContent='Đang gửi…';setSt('wait','Đang gửi bài, em đừng đóng trang…');
    queueAdd({sid:sid,code:code});
    sendCode(sid,code,function(ok){
      if(ok){queueDel(sid);sb.textContent='✅ Đã nộp';setSt('good','Đã nộp thành công lúc '+new Date().toLocaleTimeString('vi-VN',{hour:'2-digit',minute:'2-digit'})+'. Thầy/cô đã nhận được bài của em.')}
      else{sb.disabled=false;sb.textContent='📤 Gửi lại';setSt('bad','Chưa gửi được (mạng yếu hoặc mất mạng). Em bấm “Gửi lại”. Bài đã được lưu trên máy, lần sau mở trang có mạng sẽ tự gửi. Nếu vẫn lỗi, dùng mã nộp bên dưới.');sub.querySelector('.fallback').open=true}
    })};
  var row=el('div','row');
  var bc=el('button',null,'📋 Sao chép mã');bc.type='button';
  bc.onclick=function(){var t=$('#code');t.select();var okc=false;try{navigator.clipboard.writeText(code);okc=true}catch(e){}if(!okc){try{document.execCommand('copy')}catch(e){}}toast('Đã sao chép mã nộp bài')};
  row.append(bc);
  if(navigator.share){var bs=el('button','ghost','Chia sẻ');bs.type='button';bs.onclick=function(){navigator.share({title:'Bài làm '+L.title,text:code}).catch(function(){})};row.append(bs)}
  var bd=el('button','ghost','Tải file');bd.type='button';bd.onclick=function(){var a=document.createElement('a');a.href=URL.createObjectURL(new Blob([code],{type:'text/plain'}));a.download='ma-nop-'+L.id+'.txt';a.click()};row.append(bd);
  var br=el('button','ghost','Làm lại từ đầu');br.type='button';br.onclick=function(){if(!confirm('Làm lại từ đầu? Kết quả đang lưu của bài này sẽ bị xoá (điểm cao nhất vẫn giữ).'))return;progClear();location.reload()};
  sub.querySelector('.fallback').append(row);sub.append(br);sum.append(sub);
  scrollTo(sum);
}
function f1(x){return x==null?'':(Math.round(x*10)/10).toString().replace('.',',')}
function shortT(t){t=String(t).replace(/<[^>]+>/g,'');return t.length>90?t.slice(0,87)+'…':t}
function review(it){
  var r=S.R[it.id],h='<div class="review"><b>'+it.title+'</b><br>';
  if(it.kind==='q'){
    var q=it.q;h+=shortT(q.t)+'<br>Em chọn lần đầu: <b>'+(r.attempts&&r.attempts[0]!=null?q.o[r.attempts[0]]:'?')+'</b><br>Đáp án đúng: <b>'+q.o[q.c]+'</b><br>Vì sao: '+q.e;
    if(r.reason&&!r.reason.ok1)h+='<br>Phần lí do: đúng là <b>'+q.r.o[q.r.c]+'</b>.'}
  else if(it.kind==='ms'){h+=shortT(it.m.t)+'<br>'+(r.moves>20?'Em chỉnh '+r.moves+' lần.':'')+(r.hint?' Em đã dùng gợi ý.':'')+'<br>Ghi nhớ: '+it.m.k}
  else{h+=shortT(it.tf.t);it.tf.s.forEach(function(s,i){if(r.answers[i]!==s.v)h+='<br>• '+s.t+' → <b>'+(s.v?'Đúng':'Sai')+'</b>. '+s.e})}
  return h+'</div>'}
function b64(s){return btoa(unescape(encodeURIComponent(s)))}
/* ---- gửi bài về Google Sheet (JSONP để biết chắc đã nhận; chạy được trên Safari iPhone/iPad) ---- */
var QKEY='vl11:pending';
function queueGet(){try{return JSON.parse(store(QKEY)||'[]')}catch(e){return []}}
function queueAdd(it){var q=queueGet().filter(function(x){return x.sid!==it.sid});q.push(it);store(QKEY,JSON.stringify(q.slice(-20)))}
function queueDel(sid){store(QKEY,JSON.stringify(queueGet().filter(function(x){return x.sid!==sid})))}
function sendCode(sid,code,cb){
  var done=false,cbn='__vlcb'+Math.random().toString(36).slice(2),s=document.createElement('script');
  function fin(ok){if(done)return;done=true;clearTimeout(tm);try{delete window[cbn]}catch(e){window[cbn]=undefined}s.remove();
    if(!ok){try{fetch(window.SUBMIT_URL,{method:'POST',mode:'no-cors',headers:{'Content-Type':'text/plain'},body:JSON.stringify({sid:sid,code:code})}).catch(function(){})}catch(e){}}
    cb(ok)}
  window[cbn]=function(r){fin(!!(r&&r.ok))};
  var u=window.SUBMIT_URL+(window.SUBMIT_URL.indexOf('?')<0?'?':'&')+'lid='+encodeURIComponent(sid)+'&code='+encodeURIComponent(code)+'&callback='+cbn;
  s.src=u;s.async=true;s.onerror=function(){fin(false)};
  var tm=setTimeout(function(){fin(false)},20000);
  document.head.append(s)}
function flushQueue(){
  if(!window.SUBMIT_URL||navigator.onLine===false)return;
  queueGet().forEach(function(it){sendCode(it.sid,it.code,function(ok){if(ok){queueDel(it.sid);toast('Bài nộp trước đó (chưa gửi được) nay đã gửi xong.')}})})}
function makeCode(T){
  var o={v:2,lesson:L.id,title:L.title,name:S.profile.name,cls:S.profile.cls,school:S.profile.school,stars:T.stars,total:L.total,at:new Date().toISOString(),
   mins:Math.round((Date.now()-S.startedAt)/600)/100,
   items:items.map(function(it){var r=S.R[it.id];return {id:it.id,star:r.star?1:0,think:r.tFirst==null?null:Math.round(r.tFirst*10)/10,total:r.tTotal==null?null:Math.round(r.tTotal*10)/10,wrong:r.attempts?r.attempts.length-1:(r.wrong||0),conf:r.conf||null,flags:r.flags||[]}})};
  return 'VL11.'+b64(JSON.stringify(o))}
/* ---- ăn mừng ---- */
function celebrate(stars){
  var ov=el('div','celeb');var cv=document.createElement('canvas');ov.append(cv);
  ov.append(el('div','big','👍 <span id="cn">0</span>'));ov.append(el('div','sub','Đủ '+stars+'/'+L.total+' sao! Triệu like cho '+esc(S.profile.name)));
  var b=el('button',null,'Xem tổng kết');b.type='button';ov.append(b);document.body.append(ov);
  b.onclick=function(){ov.remove();cancelAnimationFrame(raf)};
  var cn=$('#cn',ov),target=1000000,t0=now(),raf=0;
  if(REDUCED){cn.textContent=target.toLocaleString('vi-VN');return}
  var ctx=cv.getContext('2d');function rs(){cv.width=innerWidth;cv.height=innerHeight}rs();
  var P=[],lastBoom=0;
  function boom(){var x=cv.width*(.15+Math.random()*.7),y=cv.height*(.15+Math.random()*.4),h=Math.random()*360;
    for(var i=0;i<60;i++){var a=Math.random()*6.283,s=2+Math.random()*4;P.push({x:x,y:y,vx:Math.cos(a)*s,vy:Math.sin(a)*s,l:1,h:h})}}
  (function loop(){
    var t=now()-t0;cn.textContent=Math.min(target,Math.round(target*(1-Math.pow(1-Math.min(1,t/2800),3)))).toLocaleString('vi-VN');
    ctx.fillStyle='rgba(10,6,30,.25)';ctx.fillRect(0,0,cv.width,cv.height);
    if(t-lastBoom>350){boom();lastBoom=t}
    P=P.filter(function(p){return p.l>0});
    P.forEach(function(p){p.x+=p.vx;p.y+=p.vy;p.vy+=.06;p.vx*=.985;p.l-=.014;ctx.fillStyle='hsla('+p.h+',100%,65%,'+Math.max(0,p.l)+')';ctx.fillRect(p.x,p.y,3,3)});
    raf=requestAnimationFrame(loop)})();
}
/* ---- hình minh hoạ đầu bài theo chương (Vật lí 11) ---- */
function heroArt(ch){
  var n=+((String(ch||'').match(/Chương\s*(\d+)/)||[])[1]||0);
  var cs=getComputedStyle(document.documentElement),cv=function(n,d){return (cs.getPropertyValue(n)||'').trim()||d};
  var M=cv('--main','#4F46E5'),A=cv('--accent','#F59E0B'),V=cv('--vc','#0369A1'),G=cv('--line','#C7C2EE'),W=cv('--paper','#fff'),R=cv('--bad','#DC2626'),AS=cv('--accent-soft','#FDE68A'),ML=cv('--lab-obj','#A5B4FC');
  var mk=function(id,c){return '<marker id="'+id+'" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="4" markerHeight="4" orient="auto"><path d="M1 1 L8 5 L1 9" fill="none" stroke="'+c+'" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></marker>'};
  var defs='<defs>'+mk('haM',M)+mk('haA',A)+mk('haV',V)+
    '<radialGradient id="hb" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="'+AS+'"/><stop offset="1" stop-color="'+A+'"/></radialGradient>'+
    '<radialGradient id="hm" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="'+ML+'"/><stop offset="1" stop-color="'+M+'"/></radialGradient>'+
    '<radialGradient id="hr" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#FCA5A5"/><stop offset="1" stop-color="'+R+'"/></radialGradient></defs>';
  var t='font-family="system-ui,-apple-system,Segoe UI,sans-serif" font-weight="700" font-size="15"';
  var arr=function(x1,y1,x2,y2,c){return '<line x1="'+x1+'" y1="'+y1+'" x2="'+x2+'" y2="'+y2+'" stroke="'+c+'" stroke-width="3" stroke-linecap="round" marker-end="url(#ha'+(c===A?'A':c===V?'V':'M')+')"/>'};
  var sine=function(x0,x1,y0,a,lam,ph){var d='',i,x;for(i=0;i<=60;i++){x=x0+(x1-x0)*i/60;d+=(i?'L':'M')+x.toFixed(1)+' '+(y0-a*Math.sin(2*Math.PI*(x-x0)/lam+(ph||0))).toFixed(1)}return d};
  var b='';
  if(n===1){ // lò xo + vật nặng, đồ thị x(t)
    var z='M14 46';for(var i=0;i<9;i++)z+=' L'+(22+i*7)+' '+(i%2?38:54);z+=' L92 46';
    b='<line x1="10" y1="22" x2="10" y2="66" stroke="'+G+'" stroke-width="5" stroke-linecap="round"/>'+
      '<path d="'+z+'" fill="none" stroke="'+M+'" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>'+
      '<rect x="92" y="28" width="38" height="36" rx="6" fill="url(#hb)"/><text x="104" y="52" fill="#7C2D12" '+t+'>m</text>'+
      '<line x1="10" y1="68" x2="190" y2="68" stroke="'+G+'" stroke-width="3" stroke-linecap="round"/>'+
      '<line x1="20" y1="104" x2="190" y2="104" stroke="'+G+'" stroke-width="2"/><line x1="20" y1="80" x2="20" y2="134" stroke="'+G+'" stroke-width="2"/>'+
      '<path d="'+sine(20,186,104,24,84,Math.PI/2)+'" fill="none" stroke="'+V+'" stroke-width="3" stroke-linecap="round"/>'+
      '<text x="26" y="92" fill="'+V+'" '+t+'>x</text><text x="176" y="124" fill="'+V+'" '+t+'>t</text>'+arr(136,46,170,46,A);
  }else if(n===2){ // sóng ngang lan truyền
    b='<path d="'+sine(10,190,62,26,80)+'" fill="none" stroke="'+M+'" stroke-width="4" stroke-linecap="round"/>'+
      '<path d="'+sine(10,190,62,26,80,-0.9)+'" fill="none" stroke="#A5B4FC" stroke-width="2" stroke-dasharray="4 5" stroke-linecap="round"/>'+
      '<line x1="10" y1="62" x2="190" y2="62" stroke="'+G+'" stroke-width="2"/>'+
      '<circle cx="30" cy="36" r="7" fill="url(#hb)"/><circle cx="110" cy="36" r="7" fill="url(#hb)"/>'+
      '<line x1="30" y1="110" x2="110" y2="110" stroke="'+V+'" stroke-width="2"/><line x1="30" y1="102" x2="30" y2="118" stroke="'+V+'" stroke-width="2"/><line x1="110" y1="102" x2="110" y2="118" stroke="'+V+'" stroke-width="2"/>'+
      '<text x="64" y="132" fill="'+V+'" '+t+'>λ</text>'+arr(130,116,180,116,A)+'<text x="150" y="108" fill="'+A+'" '+t+'>v</text>';
  }else if(n===3){ // hai điện tích trái dấu, đường sức
    var ls='';[-34,-18,0,18,34].forEach(function(k){ls+='<path d="M56 70 Q100 '+(70+k*2.2)+' 144 70" fill="none" stroke="'+G+'" stroke-width="2.5"/>'});
    b=ls+arr(96,70+(-34*2.2+0)/2+0.5,104,70+(-34*2.2)/2+0.5,M)+arr(96,70,106,70,M)+arr(96,70+(34*2.2)/2-0.5,104,70+(34*2.2)/2-0.5,M)+
      '<circle cx="50" cy="70" r="20" fill="url(#hr)"/><text x="43" y="76" fill="#fff" '+t+' font-size="20">+</text>'+
      '<circle cx="150" cy="70" r="20" fill="url(#hm)"/><text x="144" y="76" fill="#fff" '+t+' font-size="20">−</text>'+
      '<text x="94" y="28" fill="'+M+'" '+t+'>E</text>';
  }else if(n===4){ // mạch điện: pin + bóng đèn
    b='<rect x="24" y="22" width="152" height="96" rx="10" fill="none" stroke="'+M+'" stroke-width="3"/>'+
      '<rect x="18" y="56" width="14" height="28" fill="'+W+'" stroke="none"/>'+
      '<line x1="12" y1="58" x2="38" y2="58" stroke="'+R+'" stroke-width="4" stroke-linecap="round"/><line x1="18" y1="70" x2="32" y2="70" stroke="'+V+'" stroke-width="4" stroke-linecap="round"/>'+
      '<text x="42" y="62" fill="'+R+'" '+t+' font-size="12">+</text>'+
      '<circle cx="176" cy="70" r="16" fill="url(#hb)" stroke="'+A+'" stroke-width="2"/><path d="M168 74 L172 64 L176 74 L180 64 L184 74" fill="none" stroke="#7C2D12" stroke-width="1.8"/>'+
      '<g stroke="'+A+'" stroke-width="2.5" stroke-linecap="round"><line x1="196" y1="70" x2="200" y2="70"/><line x1="190" y1="52" x2="194" y2="48"/><line x1="190" y1="88" x2="194" y2="92"/></g>'+
      arr(80,22,120,22,A)+'<text x="94" y="14" fill="'+A+'" '+t+'>I</text>'+
      '<text x="84" y="76" fill="'+V+'" '+t+'>R, U</text>';
  }else{
    b='<circle cx="100" cy="70" r="40" fill="url(#hm)"/>';
  }
  return '<svg viewBox="0 0 200 140" role="presentation">'+defs+b+'</svg>'}
/* ---- khởi động ---- */
function init(){
  if(window.__xemthu){var xb=el('div','xemthu','BẢN XEM THỬ từ trang soạn nội dung · chỉ máy này thấy · học sinh vẫn thấy bản cũ');document.body.prepend(xb)}
  build();subst(document.body);mo.observe(document.body,{childList:true,subtree:true,characterData:true});
  window.__vl={S:S,items:items,lab:lab,L:L,finish:finish};
  setTimeout(flushQueue,1500);window.addEventListener('online',flushQueue);
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
