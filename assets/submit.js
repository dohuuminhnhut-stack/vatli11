'use strict';

function submitResult(result, button, status) {
  let url;
  try {
    url = new URL(window.SUBMIT_URL);
    if (url.origin !== 'https://script.google.com' ||
        !/^\/macros\/s\/[A-Za-z0-9_-]+\/exec$/.test(url.pathname)) throw new Error();
  } catch {
    status.textContent = 'Địa chỉ nộp bài chưa đúng. Em có thể sao chép mã để gửi cho thầy cô.';
    return;
  }
  const nonce = newId();
  const frame = document.createElement('iframe');
  frame.name = 'vl11-submit-'+nonce;
  frame.hidden = true;
  frame.title = 'Xác nhận nộp bài';
  const form = document.createElement('form');
  form.method = 'POST';
  form.action = url.href;
  form.target = frame.name;
  form.hidden = true;
  for (const [name,value] of [['nonce',nonce],['result',JSON.stringify(result)]]) {
    const field = document.createElement('input');
    field.type = 'hidden';
    field.name = name;
    field.value = value;
    form.append(field);
  }

  function finish(confirmed, message) {
    clearTimeout(timer);
    window.removeEventListener('message', receive);
    form.remove();
    frame.remove();
    button.disabled = confirmed;
    status.textContent = message;
  }

  function receive(event) {
    const d = event.data;
    if (!d || d.type !== 'vl11:receipt' || d.nonce !== nonce ||
        !/^https:\/\/(script\.google\.com|([a-z0-9-]+\.)*googleusercontent\.com)$/.test(event.origin)) return;
    // Apps Script can send from a sandbox inside the submitted form's target.
    let sender = event.source;
    while (sender && sender !== window && sender !== frame.contentWindow) {
      const parent = sender.parent;
      if (sender === parent) return;
      sender = parent;
    }
    if (sender !== frame.contentWindow) return;
    if (d.ok === true && d.id === result.id) finish(true,'Google Sheet đã xác nhận nhận bài.');
    else if (d.ok === false) finish(false,'Google Sheet báo chưa ghi được bài. Hãy thử lại hoặc gửi mã.');
  }

  const timer = setTimeout(function () {
    finish(false,'Chưa nhận được xác nhận. Em có thể thử lại hoặc sao chép mã gửi cho thầy cô.');
  }, 18000);
  button.disabled = true;
  status.textContent = 'Đang chờ Google Sheet xác nhận…';
  window.addEventListener('message', receive);
  document.body.append(frame,form);
  try{form.submit()}catch(e){finish(false,'Chưa gửi được bài. Em có thể sao chép mã để gửi cho thầy cô.')}
}
