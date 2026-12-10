var CONF=[['c','Rất tự tin'],['p','Khá tự tin'],['d','Chưa chắc']],DN={},NOTES=[];
var $=function(s){return document.querySelector(s)}, L=LESSON, Q=L.Q, MS=L.MS;
var S=new Set(), mi=0, paused=false, tt=0, last=0, hold=0, R={};
function readLocal(key){try{return JSON.parse(localStorage.getItem(key))}catch(e){return null}}
function writeLocal(key,value){try{localStorage.setItem(key,JSON.stringify(value));return true}catch(e){return false}}
function newId(){
 if(window.crypto&&crypto.randomUUID)return crypto.randomUUID();
 return Date.now().toString(36)+'-'+Math.random().toString(36).slice(2)+'-'+Math.random().toString(36).slice(2);
}
var PROF=readLocal('vl11:profile');
if(!PROF||!PROF.n||!PROF.c||!PROF.s)PROF={n:'',c:'',s:''};
function profileKey(){return JSON.stringify([PROF.s,PROF.c,PROF.n])}
var draftKey='vl11:draft:v3:'+L.id+':'+profileKey();
var draft=PROF.n?readLocal(draftKey):null;
if(!draft||!Array.isArray(draft.actions)||!Number.isInteger(draft.seed)||!draft.id){
 draft={id:newId(),seed:Math.floor(Math.random()*0x100000000),actions:[]};
}
var questionSeed=draft.seed, replaying=false, replayAction=null;
var clockOffset=draft.actions.length?draft.actions[draft.actions.length-1].at:0;
var clockStart=performance.now()/1000;
function nw(){return replaying?replayAction.at:clockOffset+performance.now()/1000-clockStart}
// Reconstruct a draft by replaying its committed controls with the original question order.
function remember(selector,value){
 if(replaying)return;
 var action={selector:selector,value:value,at:nw(),date:Date.now()};
 draft.actions.push(action);
 if(!writeLocal(draftKey,draft)&&$('#save-status'))$('#save-status').textContent='Trình duyệt đang chặn lưu tiến độ.';
}
function questionRandom(){
 questionSeed=(Math.imul(questionSeed,1664525)+1013904223)>>>0;
 return questionSeed/0x100000000;
}
function rec(k){
 return R[k]||(R[k]={k:k,w:0,rw:null,th:null,tt:null,c:'',t0:null,moves:0,h:0});
}
var LB={q0:'Câu đoán',q1:'Câu 1',q2:'Câu 2',q3:'Câu 3',rt:'Kiểm tra lại',m0:'Nhiệm vụ 1',m1:'Nhiệm vụ 2',m2:'Nhiệm vụ 3',tf1:'Đúng/sai 1',tf2:'Đúng/sai 2'};
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function qh(k,label,on){return '<div class="qh"><i class="st st3'+(on?'':' off')+'" id="sb_'+k+'"></i><span>'+(label||LB[k])+'</span></div>'}
function strip(h){var d=document.createElement('div');d.innerHTML=h;return d.textContent.replace(/\s+/g,' ').trim()}
function short(h,n){var t=strip(h);return t.length>n?t.slice(0,n-1)+'…':t}
function pr(k){var m=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;return m}
var STEPS=[];
function stepDone(s){return s.keys.every(function(k){return DN[k]})}
function glock(){STEPS.forEach(function(s,i){if(i>0){s.el.classList.add('glock');s.el.dataset.msg='🔒 Làm xong «'+STEPS[i-1].name+'» để mở.'}})}
function unlock(){STEPS.forEach(function(s,i){if(i==0||!s.el.classList.contains('glock'))return;var p=STEPS[i-1],ok=true,j;for(j=0;j<i;j++)if(!stepDone(STEPS[j]))ok=false;
 if(!ok)return;s.el.classList.remove('glock');
 if(p.host&&!p.host.querySelector('.go')){var g=document.createElement('button');g.className='btn go';g.textContent='Tiếp: '+s.name+' ↓';g.onclick=function(){g.remove();s.el.scrollIntoView({behavior:pr()?'auto':'smooth',block:'start'})};p.host.append(g)}})}
function award(k,star){
 DN[k]=1;
 if(star){
  var badge=$('#sb_'+k);
  if(badge){badge.classList.remove('off');if(!replaying)badge.classList.add('pop')}
  S.add(k);
 }
 $('#stars').innerHTML='<i class="st"></i> '+S.size+' / '+L.total;
 unlock();
 chkdone();
}
function chkdone(){
 if(!STEPS.every(stepDone)||!$('#done').hidden)return;
 $('#done').hidden=false;
 if(TRS)TRS.classList.remove('glock');
 report();
 if(!replaying){$('#done').scrollIntoView({behavior:pr()?'auto':'smooth'});celebrate()}
}
function confidenceButtons(){
 return '<div class="chips"><span>Mức độ tự tin của em:</span>'+CONF.map(function(x){
  return '<button class="chip" data-cf="'+x[0]+'" aria-pressed="false">'+x[1]+'</button>';
 }).join('')+'</div>';
}
function chooseConfidence(el,b,r){
 if(r.t0==null)r.t0=nw();
 r.c=b.dataset.cf;
 el.querySelectorAll('.chip').forEach(function(x){
  x.classList.toggle('sel',x===b);
  x.setAttribute('aria-pressed',String(x===b));
 });
}
function markOptions(el,attribute,chosen,correct){
 el.querySelectorAll('[data-'+attribute+']').forEach(function(x){
  x.disabled=true;
  var n=Number(x.dataset[attribute]);
  if(n===correct)x.classList.add('ok');
  else if(n===chosen)x.classList.add('no');
 });
}
function mk(el,q,k){
 var r=rec(k),answer=null,reason=null;
 r.title=short(q.t,120);
 r.ct=q.o[q.c];
 r.ex=q.e;
 if(q.r)r.rct=q.r.o[q.r.c];
 el.innerHTML=qh(k)+'<p><b>'+q.t+'</b></p>'+confidenceButtons()
  +'<div class="opts">'+q.o.map(function(o,i){return '<button disabled data-o="'+i+'">'+o+'</button>'}).join('')+'</div>'
  +'<div class="rs"></div><p class="fb" aria-live="polite"></p>';
 el.onclick=function(e){
  var b=e.target.closest('button');
  if(!b||b.disabled||DN[k])return;
  if(b.dataset.cf){
   remember('#'+k+' [data-cf="'+b.dataset.cf+'"]');
   chooseConfidence(el,b,r);
   el.querySelectorAll('[data-o]').forEach(function(x){x.disabled=false});
   return;
  }
  if(b.dataset.o!=null){
   remember('#'+k+' [data-o="'+b.dataset.o+'"]');
   answer=Number(b.dataset.o);
   r.th=+(nw()-r.t0).toFixed(1);
   el.querySelectorAll('[data-o],.chip').forEach(function(x){x.disabled=true});
   b.classList.add('picked');
   if(q.r){
    el.querySelector('.rs').innerHTML='<p><b>Vì sao?</b> '+q.r.t.replace(/^\s*Vì sao\s*\??\s*/i,'')
     +'<div class="opts">'+q.r.o.map(function(o,i){return '<button data-r="'+i+'">'+o+'</button>'}).join('')+'</div>';
    return;
   }
  }else if(b.dataset.r!=null){
   remember('#'+k+' [data-r="'+b.dataset.r+'"]');
   reason=Number(b.dataset.r);
  }else return;
  r.w=Number(answer!==q.c);
  r.rw=q.r?Number(reason!==q.r.c):null;
  r.tt=+(nw()-r.t0).toFixed(1);
  markOptions(el,'o',answer,q.c);
  if(q.r)markOptions(el,'r',reason,q.r.c);
  var star=!r.w&&!r.rw;
  el.querySelector('.fb').innerHTML=(r.w?'❌ Đáp án chưa đúng. ':'✅ Đúng đáp án. ')
   +(q.r?(r.rw?'Lí do chưa đúng. ':'Đúng lí do. '):'')+q.e
   +(q.r?'<br><b>Lí do đúng:</b> '+r.rct:'')
   +(star?' <span class="star y"><i class="st"></i> +1</span>':'');
  award(k,star);
 };
}
function report(){
 var keys=Object.keys(LB).filter(function(k){return DN[k]}), rows='', gaps='';
 var mc=keys.filter(function(k){return /^q|^rt$/.test(k)});
 var reasons=mc.filter(function(k){return R[k].rw!==null});
 var missions=keys.filter(function(k){return k[0]==='m'});
 keys.forEach(function(k){
  var r=R[k], gap='';
  if(k[0]==='m'){
   if(r.h)gap='<p>💡 Em đã dùng gợi ý. <b>Ghi nhớ:</b> '+r.k2+'</p>';
  }else if(k.indexOf('tf')===0){
   r.tfw.forEach(function(x){
    gap+='<p>❌ «'+esc(x.t)+'» · Đáp án: <b>'+(x.v?'Đúng':'Sai')+'</b>. '+x.e+'</p>';
   });
  }else{
   if(r.w)gap+='<p>❌ Đáp án đúng: '+r.ct+'. '+r.ex+'</p>';
   if(r.rw)gap+='<p>❌ Lí do đúng: '+r.rct+'</p>';
  }
  if(gap)gaps+='<div class="rc gap"><b>'+LB[k]+'</b> · '+esc(r.title)+gap+'</div>';
  rows+='<tr><td>'+LB[k]+'</td><td>'+(S.has(k)?'★':'–')+'</td><td>'+(r.th==null?'–':r.th+' s')
   +'</td><td>'+r.tt+' s</td><td>'+(k[0]==='m'?r.moves+' lần chỉnh'+(r.h?', có gợi ý':''):r.w+' sai'+(r.rw?', '+r.rw+' sai lí do':''))+'</td></tr>';
 });
 var O=resultData(keys);
 saveResult(O);
 $('#done>h2').textContent='Hồ sơ làm bài của '+PROF.n;
 $('#rp').innerHTML='<p class="who2">Lớp '+esc(PROF.c)+' · '+esc(PROF.s)+'</p>'
  +'<p class="big2">✅ Hoàn thành <span class="pill"><i class="st"></i> '+S.size+'/'+L.total+'</span></p>'
  +'<details><summary>Cách tính sao</summary><p>Mỗi câu trắc nghiệm được một sao khi đúng đáp án và đúng lí do (nếu có). Mỗi câu đúng/sai được một sao khi đúng ít nhất 3/4 ý. Mỗi nhiệm vụ được một sao khi hoàn thành mà không dùng gợi ý.</p></details>'
  +'<ul><li>Đúng đáp án trắc nghiệm: '+mc.filter(function(k){return !R[k].w}).length+'/'+mc.length+'</li>'
  +'<li>Đúng lí do: '+reasons.filter(function(k){return !R[k].rw}).length+'/'+reasons.length+'</li>'
  +'<li>Câu đổi số: '+(R.rt.w?'Cần ôn lại':'Đúng')+'</li>'
  +'<li>Nhiệm vụ dùng gợi ý: '+missions.filter(function(k){return R[k].h}).length+'/'+missions.length+'</li></ul>'
  +(gaps?'<h3>Chỗ cần ôn</h3>'+gaps:'<p>Em đã hoàn thành các mục mà không cần gợi ý hoặc sửa lỗi.</p>')
  +'<details><summary>Chi tiết từng mục</summary><p>Thời gian tính từ lúc chọn độ tự tin hoặc bắt đầu thao tác. Đây là số liệu tham khảo.</p>'
  +'<div style="overflow-x:auto"><table><tr><th>Mục</th><th>Sao</th><th>Đến lựa chọn đầu</th><th>Thời gian ghi nhận</th><th>Chi tiết</th></tr>'+rows+'</table></div></details>'
  +'<h3>Nộp cho thầy cô</h3><textarea id="cd" rows="3" readonly aria-label="Mã nộp bài"></textarea>'
  +(window.SUBMIT_URL?'<button class="btn" id="sb">📤 Nộp bài</button>':'')
  +'<button class="btn g" id="cp">📋 Sao chép mã</button>'+(navigator.share?'<button class="btn g" id="sh">↗ Chia sẻ mã</button>':'')
  +'<button class="btn g" id="dl">⬇ Tải file</button><button class="btn g" id="rs">🔄 Làm lại bài này</button><p id="cpm" role="status"></p>';
 window.LASTO=O;
 $('#cd').value='VL11.'+btoa(unescape(encodeURIComponent(JSON.stringify(O))));
 $('#rs').onclick=function(){
  try{localStorage.removeItem(draftKey)}catch(e){}
  location.reload();
 };
 $('#cp').onclick=async function(){
  var t=$('#cd'),copied=false;
  try{await navigator.clipboard.writeText(t.value);copied=true}catch(e){
   t.focus();t.select();
   try{copied=document.execCommand('copy')}catch(e){}
  }
  $('#cpm').textContent=copied?'Đã sao chép mã.':'Hãy chọn và sao chép mã trong ô phía trên.';
 };
 if($('#sh'))$('#sh').onclick=function(){navigator.share({title:'Kết quả '+L.id,text:$('#cd').value}).catch(function(){})};
 $('#dl').onclick=function(){
  var a=document.createElement('a');
  var url=URL.createObjectURL(new Blob([$('#cd').value],{type:'text/plain'}));
  a.href=url;
  a.download='ketqua-'+L.id+'.txt';
  document.body.append(a);
  a.click();
  a.remove();
  setTimeout(function(){URL.revokeObjectURL(url)},1000);
 };
 if($('#sb'))$('#sb').onclick=function(){submitResult(O,$('#sb'),$('#cpm'))};
}
function resultData(keys){
 var action=replayAction||draft.actions[draft.actions.length-1];
 return {v:3,id:draft.id,date:action.date,l:L.id,n:PROF.n,c:PROF.c,sc:PROF.s,s:S.size,
  i:keys.map(function(k){
   var r=R[k];
   return {k:k,th:r.th,tt:r.tt,w:r.w,rw:r.rw,c:r.c,mv:r.moves,h:r.h,star:S.has(k)};
  })};
}
function saveResult(result){
 var key='vl11:results:'+L.id+':'+profileKey();
 var previous=readLocal(key);
 if(previous&&previous.latest.id===result.id)return;
 var oldStars=Math.max(0,Math.min(L.total,Number(readLocal('vl11:'+L.id))||0));
 var best=Math.max(previous?previous.best:oldStars,result.s);
 var latest=previous&&previous.latest.date>result.date?previous.latest:result;
 writeLocal(key,{best:best,latest:latest});

}
function traps(){
 var box=$('#tr'),i=0,button=document.createElement('button');
 button.className='btn y';
 button.textContent='⚠️ Mở bẫy đầu tiên';
 box.append(button);
 button.onclick=function(){
  var card=document.createElement('div');
  card.className='warn';
  card.innerHTML='<h3>⚠️ Bẫy '+(i+1)+'/'+L.TRAPS.length+'</h3><p>'+L.TRAPS[i]+'</p>';
  box.insertBefore(card,button);
  i++;
  if(i<L.TRAPS.length)button.textContent='Mở bẫy tiếp theo →';
  else{
   button.remove();
   var more=document.createElement('div');
   more.className='c';
   more.innerHTML=L.MORE;
   box.append(more);
  }
 };
}

function gcd(a,b){return b?gcd(b,a%b):a}
function pi(d){if(!d)return '0';var g=gcd(Math.abs(d),180),n=d/g,m=180/g;return (n<0?'−':'')+(Math.abs(n)==1?'':Math.abs(n))+'π'+(m==1?'':'/'+m)}
function PATH(f,a,b,n,X,Y){var s='',i,t;for(i=0;i<=n;i++){t=a+(b-a)*i/n;s+=(i?'L':'M')+X(t).toFixed(1)+' '+Y(f(t)).toFixed(1)}return s}
function rnd(a){return a[Math.floor(questionRandom()*a.length)]}
function shq(q){var ix=q.o.map(function(_,i){return i}),i,j,x;for(i=ix.length-1;i>0;i--){j=Math.floor(questionRandom()*(i+1));x=ix[i];ix[i]=ix[j];ix[j]=x}q.o=ix.map(function(i){return q.o[i]});q.c=ix.indexOf(q.c);return q}
function MC(t,good,bad,e,h){var q=shq({o:[good].concat(bad),c:0});return {t:t,o:q.o,c:q.c,e:e,h:h}}
function N(n,d){d=d||0;return n.toLocaleString('vi-VN',{maximumFractionDigits:d,minimumFractionDigits:d}).replace('-','−').replace(/^−(0(,0+)?)$/,'$1')}
function SG(v,u){return (v>0?'+':v<0?'−':'')+Math.abs(v)+(u||'')}
function near(a,b){return Math.abs(a-b)<=Math.abs(b)*0.01+1e-9}
var MK='<defs><marker id="ah" viewBox="0 0 10 10" refX="7.5" refY="5" markerUnits="userSpaceOnUse" markerWidth="11" markerHeight="11" orient="auto"><path d="M1 1.2L9 5L1 8.8Z" fill="#4f46e5" stroke="#4f46e5" stroke-width="1.2" stroke-linejoin="round"/></marker></defs>';
function arr(x,y,l,d,c){if(!l)return '';var e=x+d*l,h=Math.min(13,l*.7);return '<line x1="'+x+'" y1="'+y+'" x2="'+(e-d*h*.55)+'" y2="'+y+'" stroke="'+c+'" stroke-width="3.5" stroke-linecap="round"/><path d="M'+e+' '+y+'L'+(e-d*h)+' '+(y-h*.52)+'L'+(e-d*h)+' '+(y+h*.52)+'Z" fill="'+c+'" stroke="'+c+'" stroke-width="1.6" stroke-linejoin="round"/>'}
function arrV(x,y,l,d,c){if(!l)return '';var e=y+d*l,h=Math.min(13,l*.7);return '<line x1="'+x+'" y1="'+y+'" x2="'+x+'" y2="'+(e-d*h*.55)+'" stroke="'+c+'" stroke-width="3.5" stroke-linecap="round"/><path d="M'+x+' '+e+'L'+(x-h*.52)+' '+(e-d*h)+'L'+(x+h*.52)+' '+(e-d*h)+'Z" fill="'+c+'" stroke="'+c+'" stroke-width="1.6" stroke-linejoin="round"/>'}
function PL(m){var y=function(h){return 190-h*14},hf=function(v){return v+' cm'};
 return {sliders:[{k:'q',label:'Điện tích q',min:-4,max:4,step:1,val:2,fmt:function(v){return SG(v,' μC')}},{k:'hM',label:'M cách bản âm',min:0,max:10,step:1,val:2,fmt:hf},{k:'hN',label:'N cách bản âm',min:0,max:10,step:1,val:2,fmt:hf}],
 svg:function(s){var h=MK+'<rect x="60" y="34" width="400" height="10" fill="#dc3a68"/><rect x="60" y="190" width="400" height="10" fill="#0e92b3"/><text x="66" y="28">Bản dương (+)</text><text x="66" y="214">Bản âm (−), mốc</text>',i;
  for(i=0;i<3;i++)h+='<line x1="'+(100+i*40)+'" y1="50" x2="'+(100+i*40)+'" y2="170" stroke="#4f46e5" stroke-width="1.5" opacity=".45" marker-end="url(#ah)"/>';
  h+='<text x="82" y="112">E</text><text x="250" y="28">E = 1 000 V/m (cho trước)</text>';
  [['M',190,s.hM,'#dc3a68'],['N',340,s.hN,'#0a9b7a']].forEach(function(p){var v=m=='W'?'W = '+N(10*s.q*p[2])+' μJ':'V = '+N(10*p[2])+' V';h+='<line x1="'+p[1]+'" y1="'+y(p[2])+'" x2="'+p[1]+'" y2="190" stroke="currentColor" opacity=".3" stroke-dasharray="4 4"/><circle cx="'+p[1]+'" cy="'+y(p[2])+'" r="8" fill="'+p[3]+'"/><text x="'+(p[1]+12)+'" y="'+(y(p[2])-8)+'" style="font-weight:800">'+p[0]+': '+v+'</text>'});
  return h+'<line x1="190" y1="'+y(s.hM)+'" x2="340" y2="'+y(s.hN)+'" stroke="#dc3a68" stroke-dasharray="6 4"/>'},
 out:function(s){var WM=10*s.q*s.hM,WN=10*s.q*s.hN,U=10*(s.hM-s.hN);return m=='W'?[['W_M = qEh',N(WM)+' μJ'],['W_N = qEh',N(WN)+' μJ'],['A_MN = W_M − W_N',N(WM-WN)+' μJ']]:[['V_M = Eh_M',N(10*s.hM)+' V'],['U_MN = V_M − V_N',N(U)+' V'],['A_MN = qU_MN',N(s.q*U)+' μJ']]}}}
var cur={}, redrawLab;
function notebook(){var nb=$('#nb');if(!nb){nb=document.createElement('div');nb.id='nb';nb.className='mis full';$('#ms').after(nb)}nb.innerHTML='<b>📒 Sổ ghi chép của em</b><ol>'+NOTES.map(function(n){return '<li>'+n.t+'</li>'}).join('')+'</ol>'}
function mission(){var b=$('#ms'),r=rec('m'+mi);r.title=short(MS[mi].t,120);b.classList.remove('win');
 redrawLab();
 b.innerHTML=qh('m'+mi,'Nhiệm vụ '+(mi+1)+'/3')+'<span>'+MS[mi].t+'</span>'+'<br><button class="btn g" id="ht">💡 Gợi ý (mất <i class="st"></i>)</button><span id="hh" style="color:var(--mut)"></span>';
 $('#ht').onclick=function(){remember('#ht');r.h=1;if(r.t0==null)r.t0=nw();$('#hh').textContent=' '+MS[mi].h;$('#ht').disabled=true}}
function check(){var b=$('#ms');if(!b||b.classList.contains('win')||!MS[mi]||!rec('m'+mi).moves||!MS[mi].ok(cur))return;var r=rec('m'+mi),nt=MS[mi].k||MS[mi].d||'';if(r.t0==null)r.t0=nw();r.tt=+(nw()-r.t0).toFixed(1);r.k2=nt;var st=!r.h;b.classList.add('win');
 NOTES.push({k:'m'+mi,t:nt});
 b.innerHTML=qh('m'+mi,'Nhiệm vụ '+(mi+1)+'/3',st)+'<b>🎉 Chuẩn rồi!'+(st?' +1 <i class="st"></i>':'')+'</b> '+(MS[mi].d||'')+(st?'':'<p class="star n">Nhiệm vụ này chưa tính <i class="st"></i> vì '+'em đã dùng gợi ý'+'. Đọc kĩ ghi nhớ để hiểu cách làm nhé.</p>')+'<div class="note">📝 <b>Ghi nhớ:</b> '+nt+'</div>'+(mi<2?'<button class="btn" id="nx">Nhiệm vụ tiếp →</button>':'<b>Hết nhiệm vụ!</b>');
 if($('#nx'))$('#nx').onclick=function(){remember('#nx');mi++;mission()};notebook();if(st&&!replaying)spark();award('m'+mi,st)}
function lab(){var D=typeof L.lab=='function'?L.lab():L.lab,sl='';if(D.vb)$('#gr').setAttribute('viewBox',D.vb);
 D.sliders.forEach(function(x){sl+='<div class="sl"><b>'+x.label+'</b><output id="o_'+x.k+'"></output><input id="s_'+x.k+'" type="range" min="'+x.min+'" max="'+x.max+'" step="'+x.step+'" value="'+x.val+'"></div>'});
 if(D.anim)sl+='<span style="color:var(--mut);font-size:14px">Khi em kéo thanh trượt, vật tự dừng ở t = 0; thả tay là chạy tiếp.</span><br><button class="btn g" id="pz">⏯ Tạm dừng</button>';
 $('#sls').innerHTML=sl;
 function draw(){$('#gr').innerHTML=D.svg(cur);$('#ro').innerHTML=D.out(cur).map(function(p){return '<span>'+p[0]+'<b>'+p[1]+'</b></span>'}).join('')}
 redrawLab=draw;
 function upd(){D.sliders.forEach(function(x){cur[x.k]=+$('#s_'+x.k).value;$('#o_'+x.k).textContent=x.fmt?x.fmt(cur[x.k]):cur[x.k]});draw()}
 D.sliders.forEach(function(x){var el=$('#s_'+x.k),rel=function(){hold=nw()+0.8};
  el.oninput=function(){if(D.anim){tt=0;cur.tt=0;hold=Infinity}upd()};
  if(D.anim){var dn=function(){tt=0;hold=Infinity};el.onpointerdown=dn;el.onpointerup=rel;el.onpointercancel=rel;el.onblur=rel;el.addEventListener('touchstart',dn,{passive:true});el.addEventListener('touchend',rel,{passive:true});el.addEventListener('touchcancel',rel,{passive:true})}
  el.onchange=function(){
   if(D.anim)rel();
   if($('#done').hidden)remember('#s_'+x.k,el.value);
   upd();
   if(!$('#ms').classList.contains('win')){
    var r=rec('m'+mi);
    if(r.t0==null)r.t0=nw();
    r.moves++;
   }
   if(D.onchange){D.onchange(cur);draw()}
   check();
  }});
 upd();
 if(D.anim){$('#pz').onclick=function(){paused=!paused;$('#pz').textContent=paused?'▶ Chạy tiếp':'⏯ Tạm dừng'};
  var loop=function(ms){var n=ms/1000,dt=n-last;last=n;if(!paused&&nw()>hold&&!$('#gp').closest('.glock')&&!document.hidden){tt=(tt+dt)%4;cur.tt=tt;draw()}requestAnimationFrame(loop)};requestAnimationFrame(function(ms){last=ms/1000;loop(ms)})}}
function tfmk(el,q,k){
 var r=rec(k), ans=q.s.map(function(){return null});
 r.title=short(q.t,120);
 r.tfw=[];
 var html=qh(k)+'<p><b>'+q.t+'</b></p>'+confidenceButtons();
 q.s.forEach(function(x,i){
  html+='<div class="tfr"><span>'+x.t+'</span><span class="tfb"><button disabled data-i="'+i+'" data-a="1">Đúng</button>'
   +'<button disabled data-i="'+i+'" data-a="0">Sai</button></span></div><p class="fb" id="'+k+'e'+i+'"></p>';
 });
 el.innerHTML=html+'<button class="btn" data-sub="1" disabled>Chốt đáp án</button><p class="fb" role="status"></p>';
 el.onclick=function(e){
  var b=e.target.closest('button');
  if(!b||b.disabled||DN[k])return;
  if(b.dataset.cf){
   remember('#'+k+' [data-cf="'+b.dataset.cf+'"]');
   chooseConfidence(el,b,r);
   el.querySelectorAll('.tfb button').forEach(function(x){x.disabled=false});
   return;
  }
  if(b.dataset.a!=null){
   var i=Number(b.dataset.i);
   remember('#'+k+' [data-i="'+i+'"][data-a="'+b.dataset.a+'"]');
   if(r.th==null)r.th=+(nw()-r.t0).toFixed(1);
   ans[i]=Number(b.dataset.a);
   el.querySelectorAll('.tfb button[data-i="'+i+'"]').forEach(function(x){x.classList.toggle('sel',x===b)});
   el.querySelector('[data-sub]').disabled=ans.includes(null);
   return;
  }
  if(!b.dataset.sub)return;
  remember('#'+k+' [data-sub]');
  r.w=0;
  q.s.forEach(function(x,i){
   var ok=ans[i]===Number(x.v);
   if(!ok){r.w++;r.tfw.push({t:strip(x.t),v:x.v,e:x.e})}
   el.querySelector('#'+k+'e'+i).innerHTML=(ok?'✅ ':'❌ ')+'<b>'+(x.v?'Đúng':'Sai')+'.</b> '+x.e;
   el.querySelectorAll('.tfb button[data-i="'+i+'"]').forEach(function(y){
    if(Number(y.dataset.a)===Number(x.v))y.classList.add('ok');
    else if(y.classList.contains('sel'))y.classList.add('no');
   });
  });
  el.querySelectorAll('button').forEach(function(x){x.disabled=true});
  r.tt=+(nw()-r.t0).toFixed(1);
  var correct=q.s.length-r.w,star=correct>=3;
  el.querySelector('[role="status"]').textContent='Đúng '+correct+'/'+q.s.length+' ý. '+(star?'+1 sao.':'Cần đúng ít nhất 3 ý để được sao.');
  award(k,star);
 };
}
Q.forEach(function(q,k){shq(q);if(q.r)shq(q.r);mk($('#q'+k),q,'q'+k)});window.RT=L.retest();mk($('#rt'),RT,'rt');
lab();traps();mission();
if(L.TF){var h3=document.createElement('h3'),prev;h3.style.margin='18px 0 4px';h3.innerHTML='Đúng hay sai? Hai câu cuối để lên '+L.total+' <i class="st"></i>';$('#rt').after(h3);prev=h3;L.TF.forEach(function(q,i){var d=document.createElement('div');d.id='tf'+(i+1);d.style.marginTop='10px';prev.after(d);prev=d;tfmk(d,q,'tf'+(i+1))})}

STEPS=[{el:$('#q0'),keys:['q0'],name:'Câu đoán',host:$('#q0')},{el:$('#gp').closest('section'),keys:['m0','m1','m2'],name:'Phòng thí nghiệm',host:$('#ms')},{el:$('#q1'),keys:['q1'],name:'Câu 1',host:$('#q1')},{el:$('#q2'),keys:['q2'],name:'Câu 2',host:$('#q2')},{el:$('#q3'),keys:['q3'],name:'Câu 3',host:$('#q3')},{el:$('#rt'),keys:['rt'],name:'Kiểm tra lại',host:$('#rt')}];
if(L.TF)L.TF.forEach(function(q,i){var e=$('#tf'+(i+1));STEPS.push({el:e,keys:['tf'+(i+1)],name:'Đúng/sai '+(i+1),host:e})});
glock();
(function(){var RX=/([A-Za-zđĐξπΔφωλ])_([A-Za-z0-9đ∞]+)/g,SV='http://www.w3.org/2000/svg';
 function conv(t){var p=t.parentNode,s=t.nodeValue,m,i=0,parts=[],sv,out;if(!p||/^(script|style|textarea)$/i.test(p.nodeName))return;RX.lastIndex=0;
  while((m=RX.exec(s))){parts.push([s.slice(i,m.index+1),m[2]]);i=m.index+m[0].length}if(!parts.length)return;parts.push([s.slice(i),null]);sv=p.namespaceURI==SV;out=document.createDocumentFragment();
  parts.forEach(function(q){if(q[0])out.appendChild(document.createTextNode(q[0]));if(q[1]===null)return;if(sv){var a=document.createElementNS(SV,'tspan');a.setAttribute('dy','4');a.setAttribute('style','font-size:70%');a.textContent=q[1];out.appendChild(a);var b=document.createElementNS(SV,'tspan');b.setAttribute('dy','-4');b.textContent='\u200b';out.appendChild(b)}else{var u=document.createElement('sub');u.textContent=q[1];out.appendChild(u)}});p.replaceChild(out,t)}
 function walk(r){var w=document.createTreeWalker(r,NodeFilter.SHOW_TEXT,null),a=[],t;while((t=w.nextNode()))if(t.nodeValue.indexOf('_')>=0)a.push(t);a.forEach(conv)}
 new MutationObserver(function(ms){ms.forEach(function(m){if(m.type=='characterData'){if(m.target.nodeValue.indexOf('_')>=0)conv(m.target)}else m.addedNodes.forEach(function(n){if(n.nodeType==3){if(n.nodeValue.indexOf('_')>=0)conv(n)}else if(n.nodeType==1&&n.textContent.indexOf('_')>=0)walk(n)})})}).observe(document.body,{childList:true,subtree:true,characterData:true});walk(document.body)})();
$('#stars').innerHTML='<i class="st"></i> '+S.size+' / '+L.total;

function fireworks(ms,small){var c=document.createElement('canvas');c.className='fx';document.body.appendChild(c);var g=c.getContext('2d'),W=c.width=innerWidth,H=c.height=innerHeight,P=[],cols=['#f59e0b','#ffffff','#7c9bff','#0a9b7a','#ff6f95','#38c5e8'],t0=performance.now(),nb=0;
 function burst(x,y,n){var i,a,s,col=cols[Math.floor(Math.random()*6)];for(i=0;i<n;i++){a=Math.random()*6.283;s=1+Math.random()*5;P.push({x:x,y:y,px:x,py:y,vx:Math.cos(a)*s,vy:Math.sin(a)*s,l:60+Math.random()*40,c:col,g:.05,r:2})}}
 function rain(){for(var i=0;i<4;i++)P.push({x:Math.random()*W,y:-10,vx:(Math.random()-.5)*2,vy:2+Math.random()*3,l:260,c:cols[Math.floor(Math.random()*6)],g:.01,r:4,sq:1})}
 (function loop(now){var el=now-t0;g.clearRect(0,0,W,H);
  if(small){if(!nb){burst(W/2,H*.4,60);nb=1}}else if(el<ms-1500){rain();if(el>nb*600){burst(W*(.15+Math.random()*.7),H*(.15+Math.random()*.4),80);nb++}}
  P=P.filter(function(p){p.px=p.x;p.py=p.y;p.l--;p.x+=p.vx;p.y+=p.vy;p.vy+=p.g;g.globalAlpha=Math.max(0,Math.min(1,p.l/40));g.fillStyle=p.c;if(p.sq)g.fillRect(p.x,p.y,p.r*1.4,p.r*.7);else{g.strokeStyle=p.c;g.lineWidth=p.r;g.lineCap='round';g.beginPath();g.moveTo(p.px,p.py);g.lineTo(p.x,p.y);g.stroke()}return p.l>0&&p.y<H+20});
  if(el<ms)requestAnimationFrame(loop);else c.remove()})(t0)}
function spark(){if(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches)return;fireworks(1400,true)}
function celebrate(){var full=S.size==L.total;if(!full){var b2=document.createElement('div');b2.className='cel';b2.innerHTML='<div>✅ Em đã hoàn thành bài!</div><div class="big"><i class="st"></i> '+S.size+'/'+L.total+'</div><small>Bấm để đóng</small>';b2.onclick=function(){b2.remove()};document.body.appendChild(b2);setTimeout(function(){b2.remove()},7000);if(!pr())fireworks(1400,true);return}var bn=document.createElement('div'),t0=performance.now(),i,s,still=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
 bn.className='cel';bn.innerHTML='<div>🎉 '+(full?'Điểm tuyệt đối!':'Hoàn thành bài!')+'</div><div class="big"><span id="likes">'+(still?'1.000.000':'0')+'</span> 👍</div><small>lượt thích mô phỏng (bấm để đóng)</small>';bn.onclick=function(){bn.remove()};document.body.appendChild(bn);setTimeout(function(){bn.remove()},9000);
 if(still)return;
 (function tick(now){var p=Math.min(1,(now-t0)/2500),el=document.getElementById('likes');if(el)el.textContent=Math.round(1000000*(1-Math.pow(1-p,3))).toLocaleString('vi-VN');if(p<1)requestAnimationFrame(tick)})(t0);
 fireworks(5200,false);
 for(i=0;i<14;i++){s=document.createElement('span');s.className='lk';s.innerHTML=['👍','<i class="st"></i>'][i%2];s.style.left=(Math.random()*92)+'vw';s.style.animationDelay=(Math.random()*2.5)+'s';s.style.fontSize=(22+Math.random()*22)+'px';document.body.appendChild(s);setTimeout(function(x){x.remove()},7500,s)}}
(function(){var h=document.querySelector('.hero');if(!h)return;var d='M0 60',x,y,i;for(i=1;i<=160;i++){x=i*5;y=60-34*Math.sin(i/160*Math.PI*5);d+='L'+x+' '+y.toFixed(1)}
 var s=document.createElementNS('http://www.w3.org/2000/svg','svg');s.setAttribute('viewBox','0 0 800 120');s.setAttribute('preserveAspectRatio','none');s.setAttribute('class','hw');s.setAttribute('aria-hidden','true');
 s.innerHTML='<line x1="0" y1="60" x2="800" y2="60" stroke="rgba(255,255,255,.25)" stroke-width="1"/><path d="'+d+'" pathLength="1" class="hwp" fill="none" stroke="#f59e0b" stroke-width="3" stroke-linecap="round" vector-effect="non-scaling-stroke"/>';h.append(s)})();

var TRS=null;
/* ===== hồ sơ học sinh + khoá bẫy tư duy + chỗ đặt ô số liệu ===== */
(function(){var who=document.createElement('section'),m=$('main');who.className='sec';who.id='who';
 function start(scroll){draftKey='vl11:draft:v3:'+L.id+':'+profileKey();DN.who=1;unlock();if(scroll){var q=$('#q0');q.scrollIntoView({behavior:pr()?'auto':'smooth',block:'start'})}}
 function greet(){who.innerHTML='<h2><span class="n">0</span>Xin chào, '+esc(PROF.n)+'!</h2><p>Lớp '+esc(PROF.c)+' · '+esc(PROF.s)+'. <a href="#" id="chg">Không phải em? Đổi tên</a></p><p id="save-status"></p>';$('#chg').onclick=function(e){e.preventDefault();try{localStorage.removeItem('vl11:profile')}catch(x){}location.reload()}}
 who.innerHTML='<h2><span class="n">0</span>Em tên là gì?</h2><p>Điền để hồ sơ làm bài ghi đúng tên em.</p><div class="wf"><label>Họ và tên<input maxlength="120" type="text" id="pn" autocomplete="name"></label><label>Lớp<input maxlength="120" type="text" id="pc" autocomplete="off"></label><label>Trường<input maxlength="120" type="text" id="ps" autocomplete="off"></label></div><button class="btn" id="pgo" disabled>Bắt đầu</button>';
 m.insertBefore(who,m.firstChild);
 STEPS.unshift({el:who,keys:['who'],name:'Điền tên',host:null});glock();
 var ok=function(){return $('#pn').value.trim().length>=2&&$('#pc').value.trim().length>=1&&$('#ps').value.trim().length>=2};
 ['#pn','#pc','#ps'].forEach(function(s){$(s).oninput=function(){$('#pgo').disabled=!ok()}});
 $('#pgo').onclick=function(){PROF={n:$('#pn').value.trim(),c:$('#pc').value.trim(),s:$('#ps').value.trim()};if(writeLocal('vl11:profile',PROF)&&readLocal('vl11:draft:v3:'+L.id+':'+profileKey())){location.reload();return}greet();start(true)};
 TRS=$('#tr')?$('#tr').closest('section'):null;if(TRS){TRS.classList.add('glock');TRS.dataset.msg='🔒 Làm xong cả bài để mở bẫy tư duy.'}
 if(PROF.n){
  greet();
  start(false);
  if(draft.actions.length){
   replaying=true;
   try{
    draft.actions.forEach(function(action){
     replayAction=action;
     var target=$(action.selector);
     if(!target||target.disabled)throw new Error('Invalid draft action');
     if(action.value==null)target.click();
     else{
      target.value=action.value;
      target.dispatchEvent(new Event('change',{bubbles:true}));
     }
    });
    $('#save-status').textContent=$('#done').hidden?'Đã khôi phục tiến độ.':'Đã mở lại kết quả gần nhất.';
   }catch(e){
    try{localStorage.removeItem(draftKey)}catch(error){throw e}
    location.reload();
   }finally{replaying=false;replayAction=null}
  }
 }
 var ro=$('#ro'),gp=$('#gp');if(ro&&gp&&window.matchMedia){var mq=matchMedia('(max-width:819px)'),place=function(){if(mq.matches){if(ro.parentNode===gp)gp.after(ro)}else if(ro.parentNode!==gp)gp.append(ro)};place();if(mq.addEventListener)mq.addEventListener('change',place);else if(mq.addListener)mq.addListener(place)}
})();
