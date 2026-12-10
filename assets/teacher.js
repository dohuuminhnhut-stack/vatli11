'use strict';

const $ = selector => document.querySelector(selector);
const label = {
  q0: 'Câu dự đoán', q1: 'Câu 1', q2: 'Câu 2', q3: 'Câu 3', rt: 'Câu đổi số',
  m0: 'Nhiệm vụ 1', m1: 'Nhiệm vụ 2', m2: 'Nhiệm vụ 3',
  tf1: 'Đúng/sai 1', tf2: 'Đúng/sai 2'
};
const isText = value => typeof value === 'string' && value.trim().length > 0 && value.length <= 120;
const count = (value, max) => Number.isInteger(value) && value >= 0 && value <= max;
const duration = value => value == null || (typeof value === 'number' && Number.isFinite(value) && value >= 0);
const isMission = key => key.startsWith('m');
const isTF = key => key.startsWith('tf');
const isMC = key => key.startsWith('q') || key === 'rt';

function decode(line) {
  if (!/^VL11\.[A-Za-z0-9+/]+={0,2}$/.test(line) || line.length > 30000) throw new Error('Mã sai định dạng');
  const bytes = Uint8Array.from(atob(line.slice(5)), c => c.charCodeAt(0));
  const o = JSON.parse(new TextDecoder('utf-8', {fatal: true}).decode(bytes));
  if (!o || ![2, 3].includes(o.v) || !/^bai-(0[1-9]|1[0-9]|2[0-6])$/.test(o.l) ||
      !isText(o.n) || !isText(o.c) || !isText(o.sc) || !count(o.s, 10) || !Array.isArray(o.i)) {
    throw new Error('Hồ sơ thiếu dữ liệu');
  }
  if (![8, 10].includes(o.i.length) || (o.v === 3 && o.i.length !== 10)) {
    throw new Error('Hồ sơ thiếu mục');
  }
  const keys = new Set();
  for (const r of o.i) {
    if (!r || !Object.hasOwn(label, r.k) || keys.has(r.k) || !duration(r.th) || !duration(r.tt) ||
        !count(r.w, isTF(r.k) ? 4 : (o.v === 3 ? 1 : 20)) ||
        !(r.rw == null || count(r.rw, o.v === 3 ? 1 : 20)) ||
        (isMission(r.k) && (!count(r.h, 1) || !count(r.mv, Number.MAX_SAFE_INTEGER))) ||
        (o.v === 3 && typeof r.star !== 'boolean')) {
      throw new Error('Mục làm bài thiếu dữ liệu');
    }
    keys.add(r.k);
  }
  if (o.i.length === 8 && o.i.some(r => isTF(r.k))) throw new Error('Hồ sơ cũ thiếu mục');
  if (o.v === 3 && (!/^[a-z0-9-]{12,90}$/i.test(o.id) || typeof o.id !== 'string' ||
      !Number.isSafeInteger(o.date) || o.date <= 0 || o.date > 8640000000000000 ||
      o.i.filter(r => r.star).length !== o.s)) throw new Error('Lượt làm không hợp lệ');
  return o;
}

function importResults(text) {
  const records = new Map();
  const invalid = [];
  let duplicates = 0;
  text.split(/\r?\n/).forEach((value, index) => {
    const line = value.trim();
    if (!line) return;
    try {
      const o = decode(line);
      const id = o.v === 3 ? 'attempt:'+o.id : 'legacy:'+line;
      if (records.has(id)) duplicates++;
      else records.set(id, o);
    } catch {
      invalid.push(index + 1);
    }
  });
  return {rows: [...records.values()], invalid, duplicates};
}

function table(container, headings, rows) {
  const t = document.createElement('table');
  const header = t.createTHead().insertRow();
  for (const title of headings) {
    const th = document.createElement('th');
    th.scope = 'col';
    th.textContent = title;
    header.append(th);
  }
  const body = t.createTBody();
  for (const values of rows) {
    const row = body.insertRow();
    for (const value of values) row.insertCell().textContent = value;
  }
  container.replaceChildren(t);
}

function fraction(items, correct, withPercent = false) {
  if (!items.length) return '—';
  const n = items.filter(correct).length;
  return n+'/'+items.length+(withPercent ? ' ('+Math.round(100*n/items.length)+'%)' : '');
}
function reasons(o) {
  return o.v === 3 ? o.i.filter(r => isMC(r.k) && r.rw != null) : [];
}
function avgTime(list) {
  const times = list.map(r => r.tt).filter(t => t != null);
  return times.length ? (times.reduce((a,b) => a+b,0)/times.length).toFixed(1) : '—';
}

function renderResults(rows) {
  rows.sort((a,b) => (b.date || 0)-(a.date || 0));
  table($('#st'), ['Họ tên','Lớp','Trường','Bài','Lượt làm','Sao','Đúng đáp án','Đúng lí do',
    'Câu đổi số','Ý đúng Đ/S','Nhiệm vụ dùng gợi ý'], rows.map(o => {
    const mc = o.i.filter(r => isMC(r.k));
    const rt = mc.find(r => r.k === 'rt');
    const tf = o.i.filter(r => isTF(r.k));
    return [o.n,o.c,o.sc,o.l,o.date ? new Date(o.date).toLocaleString('vi-VN') : 'Mã cũ',
      o.s+'/'+o.i.length, fraction(mc,r=>r.w===0), fraction(reasons(o),r=>r.rw===0),
      rt ? (rt.w===0 ? 'Đúng' : 'Sai') : '—', tf.length ? tf.reduce((s,r)=>s+4-r.w,0)+'/'+(4*tf.length) : '—',
      fraction(o.i.filter(r=>isMission(r.k)),r=>r.h!==0)];
  }));

  const groups = new Map();
  for (const o of rows) {
    for (const r of o.i) {
      const dimensions = [o.sc,o.c,o.l,r.k];
      const key = JSON.stringify(dimensions);
      if (!groups.has(key)) groups.set(key,{dimensions, all: [], reason: []});
      const g = groups.get(key);
      g.all.push(r);
      if (o.v === 3 && isMC(r.k) && r.rw != null) g.reason.push(r);
    }
  }
  table($('#it'), ['Trường','Lớp','Bài','Mục','Số lượt','Đúng đáp án lần đầu','Đúng lí do',
    'Ý đúng Đ/S','Dùng gợi ý','Thời gian TB (giây)'], [...groups.values()]
    .sort((a,b)=>a.dimensions.join(' ').localeCompare(b.dimensions.join(' '),'vi'))
    .map(({dimensions:[school,cls,lesson,key], all, reason}) => [
      school,cls,lesson,label[key],all.length,
      isMC(key) ? fraction(all,r=>r.w===0,true) : '—',
      fraction(reason,r=>r.rw===0,true),
      isTF(key) ? all.reduce((s,r)=>s+4-r.w,0)+'/'+(4*all.length) : '—',
      isMission(key) ? fraction(all,r=>r.h!==0,true) : '—',
      avgTime(all)
    ]));
}

$('#go').onclick = function () {
  const {rows, invalid, duplicates} = importResults($('#in').value);
  const notes = [rows.length+' lượt hợp lệ'];
  if (duplicates) notes.push(duplicates+' mã trùng đã bỏ qua');
  if (invalid.length) notes.push('Dòng không hợp lệ: '+invalid.join(', '));
  $('#er').textContent = notes.join(' · ');
  $('#o').hidden = !rows.length;
  if (rows.length) renderResults(rows);
};
