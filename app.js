/* شركة مستر محمود — نسخة ستاتيك تشتغل لوحدها على أي استضافة */
(function () {
  'use strict';

  var SCENE = { w: 390, h: 684, dy: 124 };

  var shared = [
    { keys: ['سعر', 'أسعار', 'تمن', 'كام', 'تكلفة', 'فلوس'], text: 'السعر بيختلف على حسب الشغل نفسه يا مستر محمود. هو بيبعتلك عرض سعر مكتوب بعد ما يشوف الطلب، ومفيش أي مبلغ بيتأكد غير لما توافق عليه.' },
    { keys: ['مين المسؤول', 'مسؤول عن', 'مين بيعمل', 'مين يعمل'], text: 'كل قسم ومسؤوله مكتوبين على مكتبه: التصميم مع ريهام، والبرمجة مع أمنية، والحسابات مع سارة، والمتابعة مع ندا، والأفكار مع غزل، وتأجير السيارات مع شروق، والتنظيم مع ياسمين. والكلام الأخير لمستر محمود.' },
    { keys: ['مين في الشركة', 'الشغل', 'الأقسام', 'اقسام', 'فريق'], text: 'إحنا تمانية هنا: مستر محمود المدير، وياسمين في الإدارة، وشروق في تأجير السيارات، وغزل في الأفكار، وندا في المتابعة، وسارة في الحسابات، وريهام في التصميم، وأمنية في البرمجة.' },
    { keys: ['وقت', 'امتى', 'مدة', 'ميعاد'], text: 'المواعيد بتتظبط مع ياسمين على حسب حجم الشغل، وأي ميعاد بتسمعه هنا مبدئي لحد ما يتأكد في عرض السعر.' }
  ];

  var emps = [
    { id: 'mahmoud', name: 'مستر محمود', dept: 'المدير',
      role: 'أنا صاحب الشركة والمدير. بستقبل الطلبات، بوزّعها على الأقسام، وبمراجع الشغل قبل ما يتسلّم.',
      work: ['مراجعة طلبين جداد النهاردة', 'عرض سعر لتأجير سيارات', 'متابعة تسليم مشروع البرمجة'],
      box: { x: 218.4, y: 619, w: 58.1, h: 171 } },
    { id: 'yasmin', name: 'ياسمين', dept: 'الإدارة',
      role: 'بظبط المواعيد والاجتماعات والعقود والفواتير، وبخلي كل قسم عارف اللي عليه.',
      work: ['جدول اجتماعات الأسبوع', 'متابعة عقدين مع العملاء', 'ترتيب الفواتير الشهرية'],
      box: { x: 26.3, y: 619, w: 52.4, h: 171 } },
    { id: 'shorouk', name: 'شروق', dept: 'تأجير السيارات',
      role: 'شغلتي تأجير السيارات: الحجز، والأسعار اليومية، ومواعيد التسليم والاستلام.',
      work: ['تأكيد حجزين للويك إند', 'مراجعة أسعار الأسبوع', 'تسليم عربية بكرة الصبح'],
      box: { x: 261.9, y: 411.8, w: 48.2, h: 148.2 } },
    { id: 'ghazal', name: 'غزل', dept: 'الأفكار',
      role: 'بطلع أفكار الحملات والكلام اللي بيتكتب في الإعلانات، وبفكر في زاوية مختلفة لكل عميل.',
      work: ['أفكار حملة لمحل ملابس', 'كتابة كلام إعلانين', 'مراجعة هوية صوت الشركة'],
      box: { x: 134.2, y: 411.8, w: 43.6, h: 148.2 } },
    { id: 'nada', name: 'ندا', dept: 'المتابعة',
      role: 'أتابع العميل من أول سؤال لحد ما يستلم، وبفكّره بكل خطوة.',
      work: ['متابعة ثلاث عملاء جدد', 'تذكير بمراجعة تصميم', 'تجميع ملاحظات العملاء'],
      box: { x: 4.6, y: 411.8, w: 42.1, h: 148.2 } },
    { id: 'sara', name: 'سارة', dept: 'الحسابات',
      role: 'أنا على الحسابات والفواتير والمرتبات، وبظبط كل قرش داخل وخارج.',
      work: ['فواتير الشهر', 'مراجعة مصاريف التشغيل', 'كشف حساب عميل'],
      box: { x: 340.7, y: 225.5, w: 39.3, h: 134.5 } },
    { id: 'reham', name: 'ريهام', dept: 'التصميم',
      role: 'أنا على التصميم: الشعارات والبوستات وهوية الشركة، وبخلي الشكل يقول الكلام من غير حروف.',
      work: ['شعار لعميل جديد', 'ست بوستات لسوشيال', 'تعديلات على هوية محل'],
      box: { x: 210.4, y: 225.5, w: 39.9, h: 134.5 } },
    { id: 'omnia', name: 'أمنية', dept: 'البرمجة',
      role: 'أنا على البرمجة: المواقع والتطبيقات، من أول الشاشة لحد ما يبقى شغال على الموبايل.',
      work: ['صفحة هبوط لعميل', 'مراجعة سرعة موقع', 'تجربة الموقع على الموبايل'],
      box: { x: 75.2, y: 225.5, w: 50.4, h: 134.5 } }
  ];

  function norm(s) {
    return String(s || '').toLowerCase()
      .replace(/[إأآ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه');
  }

  function reply(emp, q) {
    var t = norm(q);
    var own = [
      { keys: ['بتعملي ايه', 'بتعمل ايه', 'شغلك', 'شغل', 'بتعملوا ايه', 'دورك'], text: 'شغلي هنا يا مستر محمود. ' + emp.role + ' واللي شايلاه دلوقتي: ' + emp.work.join('، ') + '.' },
      { keys: ['اسمك', 'مين انت', 'انتي مين', 'انت مين'], text: 'أنا ' + emp.name + '، ' + emp.dept + ' في شركة مستر محمود. تحت أمرك.' },
      { keys: ['سلام', 'اهلا', 'هاي', 'صباح', 'مساء'], text: 'أهلاً يا مستر محمود. أنا ' + emp.name + ' من ' + emp.dept + '. اسألني عن القسم أو عن الشغل اللي ماشي دلوقتي وأنا أقولك.' }
    ];
    var all = own.concat(shared);
    for (var i = 0; i < all.length; i++) {
      for (var j = 0; j < all[i].keys.length; j++) {
        if (t.indexOf(norm(all[i].keys[j])) !== -1) return all[i].text;
      }
    }
    return 'أنا ' + emp.name + '، ' + emp.dept + '. ' + emp.role + ' اسألني عن القسم، أو الأسعار، أو مين مسؤول عن إيه يا مستر محمود.';
  }

  function byId(id) {
    for (var i = 0; i < emps.length; i++) if (emps[i].id === id) return emps[i];
    return null;
  }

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
    var work = e.work.map(function (w) { return '<li>' + w + '</li>'; }).join('');
    return '<div class="hq-app">' +
      '<button type="button" class="hq-back" data-back="1">→ كل المكاتب</button>' +
      '<div class="hq-emp">' +
      '<div class="hq-photo"><img src="photos/' + e.id + '.webp" alt="' + e.name + '، ' + e.dept + '" /></div>' +
      '<div class="hq-plate"><span class="hq-plate-name">' + e.name + '</span><span class="hq-plate-dept">' + e.dept + '</span></div>' +
      '</div>' +
      '<div class="hq-block">' +
      '<h2 class="hq-h2">' + (e.id === 'mahmoud' ? 'شغله الحالي' : 'شغلها الحالي') + '</h2>' +
      '<ul class="hq-work">' + work + '</ul>' +
      '<p class="hq-role">' + e.role + '</p>' +
      '</div>' +
      '<div class="hq-block">' +
      '<h2 class="hq-h2">اتكلم مع ' + e.name + '</h2>' +
      '<div class="hq-talk">' +
      '<button type="button" class="hq-mic" data-mic="1"><span class="hq-mic-dot" aria-hidden="true"></span><span data-mic-label>اتكلم معايا</span></button>' +
      '<p class="hq-note" data-note hidden></p>' +
      '<p class="hq-heard" data-heard hidden></p>' +
      '<div class="hq-answer" data-answer hidden>' +
      '<span class="hq-who">' + e.name + '</span>' +
      '<p data-answer-text></p>' +
      '<button type="button" class="hq-again" data-again="1">قول تاني</button>' +
      '</div>' +
      '<div class="hq-write">' +
      '<input data-input type="text" placeholder="أو اكتب سؤالك هنا" aria-label="اكتب سؤالك" />' +
      '<button type="button" data-send="1">ابعت</button>' +
      '</div>' +
      '<p class="hq-honest">الردود من كارت مكتوب عندنا، مش من موديل ذكاء اصطناعي. ' + (e.id === 'mahmoud' ? 'الموظف بيرد على اللي يعرفه عن قسمه وشغله.' : 'الموظفة بترد على اللي تعرفه عن قسمها وشغلها.') + '</p>' +
      '</div>' +
      '</div>' +
      '</div>';
  }

  function speak(text, onState) {
    var synth = window.speechSynthesis;
    if (!synth) {
      if (onState) onState('no-tts');
      return;
    }
    try {
      synth.cancel();
      var u = new SpeechSynthesisUtterance(text);
      u.lang = 'ar-EG';
      u.rate = 0.98;
      var voices = synth.getVoices ? synth.getVoices() : [];
      var arVoice = null;
      for (var i = 0; i < voices.length; i++) {
        var lang = (voices[i].lang || '').toLowerCase();
        if (lang.indexOf('ar') !== 0) continue;
        if (lang.indexOf('ar-eg') === 0 || lang.indexOf('ar_eg') === 0) { arVoice = voices[i]; break; }
        if (!arVoice) arVoice = voices[i];
      }
      if (arVoice) u.voice = arVoice;
      u.onstart = function () { if (onState) onState('speaking'); };
      u.onend = function () { if (onState) onState('done'); };
      u.onerror = function () { if (onState) onState('done'); };
      synth.speak(u);
    } catch (err) {
      if (onState) onState('no-tts');
    }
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

    var note = app.querySelector('[data-note]');
    var heard = app.querySelector('[data-heard]');
    var ansBox = app.querySelector('[data-answer]');
    var ansText = app.querySelector('[data-answer-text]');
    var micBtn = app.querySelector('[data-mic]');
    var micLabel = app.querySelector('[data-mic-label]');
    var input = app.querySelector('[data-input]');
    var again = app.querySelector('[data-again]');
    var listening = false;

    function setNote(t) {
      if (!t) { note.hidden = true; note.textContent = ''; return; }
      note.hidden = false;
      note.textContent = t;
    }

    function answerFor(q) {
      var text = reply(emp, q);
      ansBox.hidden = false;
      ansText.textContent = text;
      speak(text, function (state) {
        speaking = state === 'speaking';
        again.disabled = speaking;
        again.textContent = speaking ? 'بتكلم…' : 'قول تاني';
        if (state === 'no-tts') setNote('جهازك مش بيدعم النطق من المتصفح، الرد مكتوب تحت.');
      });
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

    app.querySelector('[data-send]').addEventListener('click', sendTyped);
    input.addEventListener('keydown', function (ev) {
      if (ev.key === 'Enter') { ev.preventDefault(); sendTyped(); }
    });
    again.addEventListener('click', function () {
      answerFor2();
    });
    function answerFor2() {
      var text = ansText.textContent || '';
      if (text) speak(text, function (state) {
        speaking = state === 'speaking';
        again.disabled = speaking;
        again.textContent = speaking ? 'بتكلم…' : 'قول تاني';
      });
    }
  }

  window.addEventListener('hashchange', render);
  render();
})();
