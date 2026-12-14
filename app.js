/* شركة مستر محمود — نسخة ستاتيك تشتغل لوحدها على أي استضافة */
(function () {
  'use strict';

  var SCENE = HQ.SCENE, emps = HQ.emps, reply = HQ.reply, byId = HQ.byId;

  var app = document.getElementById('app');
  var rec = null;
  var speaking = false;
  function homeHTML() {
    var spots = emps.map(function (e) {
      var left = (e.box.x / SCENE.w) * 100;
      var top = ((e.box.y - SCENE.dy) / SCENE.h) * 100;
      var width = (e.box.w / SCENE.w) * 100;
      var height = (e.box.h / SCENE.h) * 100;
      return '<button type="button" class="hq-spot" aria-label="افتح مكتب ' + e.name + '، ' + e.dept + '"' +
        ' data-go="' + e.id + '"' +
        ' style="left:' + left.toFixed(3) + '%;top:' + top.toFixed(3) + '%;width:' + width.toFixed(3) + '%;height:' + height.toFixed(3) + '%"></button>';
    }).join('');

    var cards = emps.map(function (e) {
      return '<button type="button" class="hq-card" data-go="' + e.id + '">' +
        '<span class="hq-card-name">' + e.name + '</span>' +
        '<span class="hq-card-dept">' + e.dept + '</span>' +
        '</button>';
    }).join('');

    return '<div class="hq-app">' +
      '<header class="hq-head">' +
      '<h1 class="hq-h1">شركة مستر محمود</h1>' +
      '<p class="hq-sub">تمانِية مكاتب. دوس على مكتب أي واحدة تفتح صفحتها، وتتكلم معاها بالصوت.</p>' +
      '</header>' +
      '<div class="hq-scene">' +
      '<img src="photos/scene.jpg" alt="مشهد مكاتب الشركة وموظفيها" />' +
      spots +
      '</div>' +
      '<div class="hq-grid">' + cards + '</div>' +
      '<p class="hq-close">الصفحة دي عرض للشركة. مفيش طلب بيتنفذ ومفيش فلوس بتتحرك من هنا.</p>' +
      '</div>';
  }

  function empHTML(e) {
    var work = e.work.map(function (w) {
      if (typeof w === 'string') return '<li>' + w + '</li>';
      var link = w.href ? ' <a class="hq-work-link" href="' + esc(w.href) + '" target="_blank" rel="noopener">' + esc(w.label || 'افتح') + '</a>' : '';
      return '<li>' + esc(w.text) + link + '</li>';
    }).join('');
    if (!work) work = '<li class="hq-empty">' + (e.id === 'mahmoud' ? 'لسه مفيش شغل مطلوب منه.' : 'لسه مفيش شغل مطلوب منها.') + '</li>';
    return '<div class="hq-app">' +
      '<button type="button" class="hq-back" data-back="1">→ كل المكاتب</button>' +
      '<div class="hq-emp">' +
      '<div class="hq-photo"><img src="photos/' + e.id + '.webp" alt="' + e.name + '، ' + e.dept + '" /></div>' +
      '<div class="hq-plate"><span class="hq-plate-name">' + e.name + '</span><span class="hq-plate-dept">' + e.dept + '</span></div>' +
      '</div>' +
      '<div class="hq-block">' +
      '<h2 class="hq-h2">' + (e.id === 'mahmoud' ? 'شغله الحالي' : 'شغلها الحالي') + '</h2>' +
      '<ul class="hq-work">' + work + '</ul>' +
      '<p class="hq-role">' + e.title + '. ' + e.desc + '</p>' +
      '</div>' +
      '<div class="hq-block">' +
      '<h2 class="hq-h2">اتكلم مع ' + e.name + '</h2>' +
      '<div class="hq-talk">' +
      '<button type="button" class="hq-mic" data-mic="1"><span class="hq-mic-dot" aria-hidden="true"></span><span data-mic-label>اتكلم معايا</span></button>' +
      '<button type="button" class="hq-voicetest" data-voicetest="1">اسمع الصوت</button>' +
      '<p class="hq-note" data-note hidden></p>' +
      '<p class="hq-heard" data-heard hidden></p>' +
      '<div class="hq-answer" data-answer hidden>' +
      '<span class="hq-who">' + e.name + '</span>' +
      '<p data-answer-text></p>' +
      '<button type="button" class="hq-again" data-again="1">قول تاني</button>' +
      '</div>' +
      '<div class="hq-order" data-order hidden>' +
      '<p class="hq-order-text" data-order-text></p>' +
      '<button type="button" class="hq-share" data-share="1">ابعته لمستر محمود</button>' +
      '</div>' +
      '<div class="hq-write">' +
      '<input data-input type="text" placeholder="أو اكتب سؤالك هنا" aria-label="اكتب سؤالك" />' +
      '<button type="button" data-send="1">ابعت</button>' +
      '</div>' +
      '<p class="hq-honest">الردود من كارت مكتوب عندنا، مش من موديل ذكاء اصطناعي. ' + (e.id === 'mahmoud' ? 'الموظف بيرد على اللي يعرفه عن قسمه وشغله.' : 'الموظفة بترد على اللي تعرفه عن قسمها وشغلها.') + '</p>' +
      '</div>' +
      '<div class="hq-block hq-orders" data-orders data-orders-emp="' + e.id + '" hidden>' +
      '<h2 class="hq-h2">' + (e.id === 'mahmoud' ? 'الأوامر اللي جاتله' : 'الأوامر اللي جاتلك') + '</h2>' +
      '<div data-orders-list></div>' +
      '</div>' +
      '</div>' +
      '</div>';
  }

  var ordersPromise = null;

  function esc(t) {
    return String(t == null ? '' : t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function fmtWhen(ts) {
    var d = new Date(ts);
    if (isNaN(d.getTime())) return '';
    try {
      return new Intl.DateTimeFormat('ar-EG', { timeZone: 'Africa/Cairo', day: 'numeric', month: 'long', year: 'numeric', hour: 'numeric', minute: '2-digit' }).format(d);
    } catch (err) {
      return d.toISOString().slice(0, 16).replace('T', ' ');
    }
  }

  function loadOrders() {
    if (ordersPromise) return ordersPromise;
    ordersPromise = fetch('orders.json?v=19', { cache: 'no-store' })
      .then(function (r) { return r.ok ? r.json() : null; })
      .catch(function () { return null; });
    return ordersPromise;
  }

  function fillOrders(emp) {
    loadOrders().then(function (list) {
      if (!list || !list.length) return;
      var box = app.querySelector('[data-orders]');
      if (!box || box.getAttribute('data-orders-emp') !== emp.id) return;
      var mine = list.filter(function (o) { return o && o.emp === emp.id && o.order && o.reply; });
      if (!mine.length) return;
      mine.sort(function (a, b) { return new Date(b.ts).getTime() - new Date(a.ts).getTime(); });
      var host = box.querySelector('[data-orders-list]');
      if (!host) return;
      host.innerHTML = mine.map(function (o) {
        return '<article class="hq-order-item">' +
          '<p class="hq-order-q">' + esc(o.order) + '</p>' +
          '<p class="hq-order-a"><span class="hq-who">' + esc(emp.name) + '</span>' + esc(o.reply) + '</p>' +
          '<p class="hq-order-t">' + esc(fmtWhen(o.ts)) + '</p>' +
          '</article>';
      }).join('');
      box.hidden = false;
    });
  }

  function stopMic() {
    try { if (rec) rec.stop(); } catch (e) { /* noop */ }
    rec = null;
  }

  function render() {
    stopMic();
    try { if (window.speechSynthesis) window.speechSynthesis.cancel(); } catch (e) { /* noop */ }
    speaking = false;

    var m = (location.hash || '').match(/^#\/e\/([a-z]+)$/);
    var emp = m ? byId(m[1]) : null;
    app.innerHTML = emp ? empHTML(emp) : homeHTML();

    var back = app.querySelector('[data-back]');
    if (back) back.addEventListener('click', function () {
      if (history.length > 1) history.back();
      else location.hash = '';
    });

    Array.prototype.forEach.call(app.querySelectorAll('[data-go]'), function (b) {
      b.addEventListener('click', function () {
        location.hash = '#/e/' + b.getAttribute('data-go');
      });
    });

    if (!emp) return;

    fillOrders(emp);

    var note = app.querySelector('[data-note]');
    var heard = app.querySelector('[data-heard]');
    var ansBox = app.querySelector('[data-answer]');
    var ansText = app.querySelector('[data-answer-text]');
    var micBtn = app.querySelector('[data-mic]');
    var micLabel = app.querySelector('[data-mic-label]');
    var input = app.querySelector('[data-input]');
    var again = app.querySelector('[data-again]');
    var orderBox = app.querySelector('[data-order]');
    var orderText = app.querySelector('[data-order-text]');
    var shareBtn = app.querySelector('[data-share]');
    var orderValue = '';
    var listening = false;

    function setNote(t) {
      if (!t) { note.hidden = true; note.textContent = ''; return; }
      note.hidden = false;
      note.textContent = t;
    }

    var current = { text: '', key: '' };
    var player = null;

    function setSpeaking(on) {
      speaking = on;
      again.disabled = on;
      again.textContent = on ? 'بتكلم…' : 'قول تاني';
    }

    function playFile() {
      if (!current.key) return;
      var a = new Audio('audio/' + current.key + '.mp3?v=17');
      player = a;
      a.onplay = function () { setSpeaking(true); };
      a.onended = function () { setSpeaking(false); };
      a.onerror = function () { setSpeaking(false); };
      var pr = a.play();
      if (pr && pr.catch) pr.catch(function () { setSpeaking(false); });
    }

    function playCurrent() {
      if (!current.text) return;
      try { if (player) { player.pause(); player = null; } } catch (e) { /* noop */ }
      if (!current.key) { setNote('الرد ده لسه مفيهوش تسجيل.'); return; }
      setNote('');
      playFile();
    }

    function showOrder(q) {
      orderValue = q;
      orderText.textContent = 'ل' + emp.name + ': ' + q;
      orderBox.hidden = false;
    }

    function fallbackCopy(text) {
      try {
        var t = document.createElement('textarea');
        t.value = text;
        document.body.appendChild(t);
        t.select();
        document.execCommand('copy');
        document.body.removeChild(t);
      } catch (e) { /* noop */ }
    }

    function copyOrder(text, ok) {
      if (ok) {
        setNote('اتنسخ، افتح انستينكت والزقه.');
        try { window.open('instinct://', '_blank'); } catch (e) { /* noop */ }
      } else {
        setNote('انسخ النص اللي فوق بإيدك وابعته في انستينكت.');
      }
    }

    function shareOrder() {
      if (!orderValue) return;
      var text = 'ل' + emp.name + ': ' + orderValue;
      if (navigator.share) {
        navigator.share({ text: text }).catch(function () {
          if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(text).then(function () { copyOrder(text, true); }, function () { fallbackCopy(text); copyOrder(text, false); });
          } else {
            fallbackCopy(text);
            copyOrder(text);
          }
        });
        return;
      }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(function () { copyOrder(text, true); }, function () { fallbackCopy(text); copyOrder(text, false); });
      } else {
        fallbackCopy(text);
        copyOrder(text);
      }
    }

    function answerFor(q) {
      var res = reply(emp, q);
      current = { text: res.text, key: res.key };
      ansBox.hidden = false;
      if (res.key === emp.id + '-fallback') {
        // دي طلبية مش سؤال: الموظفة تأكد الاستلام بتسجيل، والطلب يتبعت لمستر محمود
        var ack = 'تحت أمرك يا مستر محمود، الطلب وصلني وببدأ فيه.';
        current = { text: ack, key: 'order-ack' };
        ansText.textContent = ack;
        showOrder(q);
        playCurrent();
        return;
      }
      orderBox.hidden = true;
      orderValue = '';
      ansText.textContent = res.text;
      playCurrent();
    }

    function sendTyped() {
      var q = (input.value || '').trim();
      if (!q) return;
      input.value = '';
      heard.hidden = false;
      heard.textContent = 'سمعتك بتقول: «' + q + '»';
      answerFor(q);
    }

    function startMic() {
      var SR = window.SpeechRecognition || window.webkitSpeechRecognition;
      if (!SR) {
        setNote('المتصفح ده مش فيه تحويل كلام لنص. اكتب سؤالك تحت وأنا أرد بصوت.');
        return;
      }
      try {
        var r = new SR();
        rec = r;
        r.lang = 'ar-EG';
        r.interimResults = true;
        r.continuous = false;
        r.maxAlternatives = 1;
        heard.hidden = true;
        ansBox.hidden = true;
        setNote('بتكلم… اتكلم عادي.');
        r.onstart = function () {
          listening = true;
          micBtn.classList.add('is-on');
          micLabel.textContent = 'سيب المايك';
        };
        r.onresult = function (ev) {
          var txt = '';
          for (var i = ev.resultIndex; i < ev.results.length; i++) txt += ev.results[i][0].transcript;
          heard.hidden = false;
          heard.textContent = 'سمعتك بتقول: «' + txt + '»';
          if (ev.results[ev.results.length - 1].isFinal) answerFor(txt);
        };
        r.onerror = function (ev) {
          listening = false;
          micBtn.classList.remove('is-on');
          micLabel.textContent = 'اتكلم معايا';
          var code = (ev && ev.error) ? ev.error : '';
          if (code === 'not-allowed' || code === 'service-not-allowed') setNote('المتصفح منع المايك. اسمح للموقع بالمايك من إعدادات كروم، أو اكتب سؤالك تحت وأنا أرد بصوت.');
          else if (code === 'no-speech') setNote('مسعتش حاجة. جرّب تاني أو اكتب سؤالك.');
          else if (code === 'network') setNote('المايك محتاج إنترنت ومش لاقي. اكتب سؤالك تحت.');
          else setNote('المايك ماشتغلش (' + code + '). اكتب سؤالك تحت.');
        };
        r.onend = function () {
          listening = false;
          micBtn.classList.remove('is-on');
          micLabel.textContent = 'اتكلم معايا';
          rec = null;
        };
        r.start();
      } catch (err) {
        listening = false;
        setNote('المايك مش متاح هنا. اكتب سؤالك تحت وأنا أرد بصوت.');
      }
    }

    micBtn.addEventListener('click', function () {
      if (listening) { stopMic(); setNote(''); } else startMic();
    });

    var voiceTest = app.querySelector('[data-voicetest]');
    voiceTest.addEventListener('click', function () {
      try { if (player) { player.pause(); player = null; } } catch (e) { /* noop */ }
      setNote('');
      var a = new Audio('audio/' + emp.id + '-work.mp3?v=17');
      player = a;
      a.onplay = function () { setSpeaking(true); };
      a.onended = function () { setSpeaking(false); };
      a.onerror = function () { setSpeaking(false); setNote('التسجيل مش موجود.'); };
      var pr = a.play();
      if (pr && pr.catch) pr.catch(function () { setSpeaking(false); });
    });

    shareBtn.addEventListener('click', shareOrder);
    app.querySelector('[data-send]').addEventListener('click', sendTyped);
    input.addEventListener('keydown', function (ev) {
      if (ev.key === 'Enter') { ev.preventDefault(); sendTyped(); }
    });
    again.addEventListener('click', function () {
      playCurrent();
    });
  }

  window.addEventListener('hashchange', render);
  render();
})();
