/* NPSim – steps-m2.js: Chặng 2 (Sinh hiệu P2-01..P2-05) + Chặng 3 (Soạn mâm dụng cụ P3-01..P3-03)
   Toàn bộ số liệu, ngưỡng, danh mục và mức cờ là [ĐX] – chờ Gói 2/Gói 3 xác nhận. */
(function () {
  'use strict';
  var U = window.NPSimUI;
  var E = window.NPSimEngine;
  var MG = window.MG;
  var S = window.NPSimSteps = window.NPSimSteps || {};
  var esc = U.esc;

  // ------------------------------------------------------------------ tiện ích
  function flagOf(state, id) { return E.findFlag(state, id); }
  function isOpen(state, id) { var f = flagOf(state, id); return !!(f && f.status === 'open'); }
  function parseBp(v) {
    var m = String(v == null ? '' : v).replace(/,/g, '.').match(/(\d{2,3})\s*[\/\-]\s*(\d{2,3})/);
    if (!m) return null;
    return { systolic: Number(m[1]), diastolic: Number(m[2]) };
  }
  function parseNum(v) {
    var m = String(v == null ? '' : v).replace(/,/g, '.').match(/-?\d+(\.\d+)?/);
    return m ? Number(m[0]) : null;
  }
  function normVal(v) {
    return String(v == null ? '' : v).trim().toLowerCase().replace(/\s+/g, '').replace(/,/g, '.');
  }
  function stageRail(stages, idx) {
    return '<div class="stage-rail" aria-label="Tiến độ các thao tác">' + stages.map(function (s, i) {
      var cls = i < idx ? 'is-done' : (i === idx ? 'is-current' : '');
      return '<span class="stage-chip ' + cls + '"><span class="sc-dot">' + (i < idx ? '✓' : (i + 1)) + '</span>' + esc(s.label) + '</span>' +
        (i < stages.length - 1 ? '<span class="stage-line' + (i < idx ? ' is-done' : '') + '"></span>' : '');
    }).join('') + '</div>';
  }

  // =====================================================================
  // P2-01 · Đo huyết áp (5 giai đoạn: tư thế → quấn băng → ống nghe → bơm/xả → đọc số)
  // =====================================================================
  S['P2-01'] = {
    render: function (ctx) {
      var step = ctx.step, state = ctx.state;
      var st = ctx.api.stepState('P2-01');
      if (typeof st.idx !== 'number') st.idx = 0;
      if (st.idx >= step.stages.length) st.idx = step.stages.length - 1;
      var idx = st.idx, stage = step.stages[idx];
      var open = isOpen(state, 'Y05');
      var f = flagOf(state, 'Y05');
      var choiceHtml = MG.choice(st, 'bp', {
        options: stage.options.map(function (o, i) { return { id: o.id, label: o.text, letter: String.fromCharCode(65 + i) }; }),
        action: 'bp-pick', idAttr: 'data-opt', label: stage.label
      });
      var flagHtml = '';
      if (open) {
        flagHtml = U.flagCard(state, 'Y05', {
          message: st.flagMsg || step.feedbackWrong,
          note: 'Cơ hội sửa (1 lần): chọn lại đáp án đúng cho thao tác hiện tại. Sai lần nữa hoặc bỏ qua → giữ cờ tới cuối màn (−1 điểm).',
          actionsHtml: '<button type="button" class="btn btn-ghost btn-sm" data-action="bp-skip">Bỏ qua – giữ cờ</button>'
        });
      } else if (f) {
        flagHtml = U.flagCard(state, 'Y05', { note: 'Cờ vàng đã ghi nhận – mỗi cờ vàng trừ 1 điểm.' });
      }
      var readingCard =
        '<div class="sim-panel">' +
          '<div class="sim-eyebrow">Huyết áp kế mô phỏng</div>' +
          '<div class="bp-gauge">' +
            '<svg viewBox="0 0 180 120" role="img" aria-label="Áp kế huyết áp mô phỏng">' +
              '<rect x="14" y="14" width="152" height="92" rx="14" fill="#faf8f2" stroke="#15222d" stroke-width="2.4"/>' +
              '<path d="M34 84 A56 56 0 0 1 146 84" fill="none" stroke="#d9d5cb" stroke-width="9" stroke-linecap="round"/>' +
              '<path d="M34 84 A56 56 0 0 1 ' + (idx === 4 ? '104 32' : '66 44') + '" fill="none" stroke="#0c6b68" stroke-width="9" stroke-linecap="round"/>' +
              '<circle cx="90" cy="84" r="7" fill="#15222d"/>' +
              '<path d="M90 84 L' + (idx === 4 ? '112 50' : '72 52') + '" stroke="#15222d" stroke-width="3" stroke-linecap="round"/>' +
            '</svg>' +
            '<div class="bp-readout">' + (idx === 4 ? '<b>110/70</b><span>mmHg</span>' : '<b>— —</b><span>chưa đọc</span>') + '</div>' +
          '</div>' +
          '<div class="sim-note">' + esc(idx === 4 ? 'Tiếng Korotkoff đầu tiên ở 110 → tiếng cuối mất ở 70.' : 'Thực hiện đúng kỹ thuật rồi đọc trị số ở bước cuối.') + '</div>' +
          '<div class="pending-chip">GIÁ TRỊ [ĐX] · CHỜ GÓI 2</div>' +
        '</div>';
      var html = '<div class="two-col">' +
        '<div class="sheet stack">' +
          stageRail(step.stages, idx) +
          '<div class="eyebrow">Thao tác ' + (idx + 1) + '/' + step.stages.length + ' · ' + esc(stage.label) + '</div>' +
          '<h2 class="sim-q">' + esc(stage.prompt) + '</h2>' +
          choiceHtml +
          flagHtml +
        '</div>' +
        readingCard +
      '</div>';
      return MG.rhythm(html, {
        guideTag: 'Đo huyết áp',
        guide: 'Thực hiện đúng 5 bước kỹ thuật đo huyết áp: tư thế → quấn băng → ống nghe → bơm/xả → đọc số.',
        feedback: st.fb,
        remember: 'Tư thế → quấn băng → ống nghe → bơm/xả → đọc số. Sai kỹ thuật → cờ vàng Y05.',
        hint: step.hint
      });
    },
    action: function (action, el, ctx) {
      var step = ctx.step, state = ctx.state;
      var st = ctx.api.stepState('P2-01');
      if (typeof st.idx !== 'number') st.idx = 0;
      var last = st.idx >= step.stages.length - 1;
      var stage = step.stages[st.idx];
      var f = flagOf(state, 'Y05');
      var r = MG.action(action, el, ctx, st, { bp: {} });
      if (r) {
        if (r.kind === 'choice') {
          var opt = null;
          stage.options.forEach(function (o) { if (o.id === r.item) opt = o; });
          if (!opt) return true;
          if (opt.correct) {
            if (f && f.status === 'open') {
              ctx.api.resolveYellow('Y05', 'bp-stage-' + (st.idx + 1));
              U.toast('Đã sửa cờ vàng Y05 (−1 điểm).', 'warn');
            }
            MG.reset(st, 'bp');
            if (last) {
              ctx.api.complete(step.feedbackDone);
            } else {
              st.idx += 1;
              st.fb = { kind: 'ok', text: 'Đúng thao tác ' + st.idx + '/5 — chuyển sang bước kế.' };
              ctx.api.refresh();
            }
          } else if (!f) {
            MG.reset(st, 'bp');
            st.flagMsg = step.feedbackWrong;
            st.fb = { kind: 'err', text: step.feedbackWrong };
            ctx.api.issueYellow('Y05');
            ctx.api.refresh();
            U.toast('Cờ vàng Y05: kỹ thuật đo huyết áp chưa đúng — bạn có 1 cơ hội sửa.', 'warn');
          } else if (f.status === 'open') {
            ctx.api.keepYellow('Y05', 'retry-failed');
            U.toast('Vẫn chưa đúng — giữ cờ vàng Y05 tới cuối màn (−1 điểm).', 'warn');
            MG.reset(st, 'bp');
            if (last) {
              ctx.api.complete();
            } else {
              st.idx += 1;
              st.fb = { kind: 'warn', text: 'Vẫn chưa đúng — giữ cờ vàng Y05. Chuyển sang thao tác kế.' };
              ctx.api.refresh();
            }
          } else {
            MG.reset(st, 'bp');
            if (last) {
              ctx.api.complete();
            } else {
              st.idx += 1;
              st.fb = { kind: 'warn', text: 'Chưa đúng thao tác — chuyển sang bước kế.' };
              ctx.api.refresh();
            }
          }
          return true;
        }
        return true;
      }
      if (action === 'bp-skip') {
        if (f && f.status === 'open') {
          ctx.api.keepYellow('Y05', 'skip');
          U.toast('Giữ cờ vàng Y05 tới cuối màn (−1 điểm).', 'warn');
          MG.reset(st, 'bp');
          if (last) {
            ctx.api.complete();
          } else {
            st.idx += 1;
            st.fb = { kind: 'warn', text: 'Đã bỏ qua cơ hội sửa — giữ cờ vàng Y05. Chuyển sang thao tác kế.' };
            ctx.api.refresh();
          }
        }
        return true;
      }
      return false;
    }
  };

  // =====================================================================
  // P2-02 · Đếm mạch (chọn vị trí + đếm 30 giây ×2 → nhập 86)
  // =====================================================================
  S['P2-02'] = {
    render: function (ctx) {
      var step = ctx.step, state = ctx.state;
      var st = ctx.api.stepState('P2-02');
      var open = isOpen(state, 'Y06');
      var f = flagOf(state, 'Y06');
      var siteHtml = MG.spot(st, 'site', {
        action: 'pulse-site', idAttr: 'data-id',
        hot: step.sites.map(function (s) { return { id: s.id, label: s.label }; })
      });
      var flagHtml = '';
      if (open) {
        flagHtml = U.flagCard(state, 'Y06', {
          message: st.flagMsg || step.feedbackWrong,
          note: 'Cơ hội sửa (1 lần): chọn đúng vị trí và tính đúng mạch trong 1 phút rồi ghi lại. Sai lần nữa hoặc bỏ qua → giữ cờ tới cuối màn (−1 điểm).',
          actionsHtml: '<button type="button" class="btn btn-ghost btn-sm" data-action="pulse-skip">Bỏ qua – giữ cờ</button>'
        });
      } else if (f) {
        flagHtml = U.flagCard(state, 'Y06', { note: 'Cờ vàng đã ghi nhận – mỗi cờ vàng trừ 1 điểm.' });
      }
      var prompt = step.count.prompt;
      var html = '<div class="two-col">' +
        '<div class="sheet stack">' +
          '<div class="eyebrow">A · Chọn vị trí đếm mạch</div>' +
          siteHtml +
          '<div class="eyebrow" style="margin-top:4px">B · Đếm mạch trong 30 giây rồi tính mạch/phút</div>' +
          '<div class="sim-inline">' +
            '<div class="clock-face" aria-hidden="true"><svg viewBox="0 0 64 64"><circle cx="32" cy="32" r="28" fill="#faf8f2" stroke="#15222d" stroke-width="2.4"/><path d="M32 32V16" stroke="#15222d" stroke-width="2.6" stroke-linecap="round"/><path d="M32 32l10 6" stroke="#b0213a" stroke-width="2.6" stroke-linecap="round"/><circle cx="32" cy="32" r="3" fill="#15222d"/></svg></div>' +
            '<p class="sim-q" style="margin:0">' + esc(prompt) + '</p>' +
          '</div>' +
          '<div class="row wrap">' +
            '<button type="button" class="btn btn-secondary" data-action="pulse-count">▶ Mô phỏng đếm 30 giây</button>' +
          '</div>' +
          '<div class="field" style="max-width:300px"><label for="f-pulseCount">Mạch trong 1 phút (lần/phút)</label>' +
            '<input id="f-pulseCount" type="text" inputmode="numeric" autocomplete="off" maxlength="12" data-step-input="pulseCount" placeholder="VD: 80" value="' + esc(st.answer || '') + '">' +
          '</div>' +
          flagHtml +
          '<div class="row wrap">' +
            '<button type="button" class="btn btn-primary" data-action="pulse-submit">Ghi kết quả →</button>' +
          '</div>' +
        '</div>' +
        '<div class="sim-panel">' +
          '<div class="sim-eyebrow">Đồng hồ kim giây (D08) · mô phỏng</div>' +
          '<div class="pulse-big"><b>43</b><span>nhịp</span></div>' +
          '<div class="pulse-sub">trong <b>' + step.count.seconds + ' giây</b> → mạch 1 phút = 43 × 2</div>' +
          '<div class="sim-note">Thực hiện đếm mạch theo trình tự: chọn vị trí → đếm 30 giây → tính mạch 1 phút.</div>' +
          '<div class="pending-chip">SỐ LIỆU [ĐX] · CHỜ GÓI 2</div>' +
        '</div>' +
      '</div>';
      return MG.rhythm(html, {
        guideTag: 'Đếm mạch',
        guide: 'Chọn vị trí đếm mạch, đếm 43 nhịp trong 30 giây rồi tính mạch 1 phút và ghi kết quả.',
        feedback: st.fb,
        remember: 'Đếm mạch tại động mạch quay (cổ tay) trong 30 giây rồi nhân 2.',
        hint: step.hint
      });
    },
    input: function (field, value, ctx) {
      if (field !== 'pulseCount') return false;
      var st = ctx.api.stepState('P2-02');
      st.answer = value;
      return true;
    },
    action: function (action, el, ctx) {
      var step = ctx.step, state = ctx.state;
      var st = ctx.api.stepState('P2-02');
      var f = flagOf(state, 'Y06');
      var r = MG.action(action, el, ctx, st, { site: {} });
      if (r) {
        if (r.kind === 'spot') {
          var picked = null;
          step.sites.forEach(function (s) { if (s.id === r.item) picked = s; });
          st.fb = { kind: 'info', text: 'Đã chọn vị trí: ' + (picked ? picked.label : r.item) + '.' };
          ctx.api.refresh();
          return true;
        }
        return true;
      }
      if (action === 'pulse-count') {
        st.counted = true;
        st.fb = { kind: 'info', text: 'Đã mô phỏng đếm 43 nhịp trong 30 giây — tự tính mạch 1 phút và ghi kết quả.' };
        ctx.api.refresh();
        return true;
      }
      if (action === 'pulse-submit') {
        var siteId = MG.comp(st, 'site').pick || null;
        var site = null;
        step.sites.forEach(function (s) { if (s.id === siteId) site = s; });
        var num = parseNum(st.answer);
        if (site && site.correct && num === step.count.expected) {
          if (f && f.status === 'open') {
            ctx.api.resolveYellow('Y06', 'pulse-fixed');
            U.toast('Đã sửa cờ vàng Y06 (−1 điểm).', 'warn');
          }
          ctx.api.complete(step.feedbackDone);
          return true;
        }
        var reason;
        if (!site) reason = 'Chưa chọn vị trí đếm mạch.';
        else if (!site.correct) reason = 'Vị trí “' + site.label + '” chưa đúng: ' + site.note;
        else if (num === null) reason = 'Chưa ghi kết quả mạch/phút.';
        else reason = 'Kết quả ' + st.answer + ' chưa đúng — đếm 43 nhịp trong 30 giây rồi nhân 2.';
        st.flagMsg = step.feedbackWrong + ' ' + reason;
        st.fb = { kind: 'err', text: reason };
        if (!f) {
          ctx.api.issueYellow('Y06');
          ctx.api.refresh();
          U.toast('Cờ vàng Y06: vị trí hoặc kết quả đếm mạch chưa đúng — bạn có 1 cơ hội sửa.', 'warn');
          return true;
        }
        if (f.status === 'open') {
          ctx.api.keepYellow('Y06', 'retry-failed');
          U.toast('Vẫn chưa đúng — giữ cờ vàng Y06 tới cuối màn (−1 điểm).', 'warn');
          ctx.api.complete();
          return true;
        }
        ctx.api.refresh();
        return true;
      }
      if (action === 'pulse-skip') {
        if (f && f.status === 'open') {
          ctx.api.keepYellow('Y06', 'skip');
          U.toast('Giữ cờ vàng Y06 tới cuối màn (−1 điểm).', 'warn');
          ctx.api.complete();
        }
        return true;
      }
      return false;
    }
  };

  // =====================================================================
  // P2-03 · Đo nhiệt độ (2 giai đoạn: đặt nhiệt kế → đọc 37,0 °C)
  // =====================================================================
  function tempChoice(st, stage, action, label) {
    return MG.choice(st, 'temp', {
      options: stage.options.map(function (o, i) { return { id: o.id, label: o.text, letter: String.fromCharCode(65 + i) }; }),
      action: action, idAttr: 'data-opt', label: label
    });
  }

  S['P2-03'] = {
    render: function (ctx) {
      var step = ctx.step, state = ctx.state;
      var st = ctx.api.stepState('P2-03');
      if (st.phase !== 'site' && st.phase !== 'hold' && st.phase !== 'read') st.phase = 'site';
      var phase = st.phase;
      var phaseIdx = phase === 'site' ? 0 : (phase === 'hold' ? 1 : 2);
      var open = isOpen(state, 'Y07');
      var f = flagOf(state, 'Y07');
      var stage0 = step.stages[0], stage1 = step.stages[1];
      var actionHtml;
      if (phase === 'site') {
        actionHtml = '<div class="eyebrow">Thao tác 1/3 · ' + esc(stage0.label) + '</div>' +
          '<h2 class="sim-q">' + esc(stage0.prompt) + '</h2>' +
          tempChoice(st, stage0, 'temp-pick', 'Cách đặt nhiệt kế');
      } else if (phase === 'hold') {
        actionHtml = '<div class="eyebrow">Thao tác 2/3 · Giữ 3–5 phút</div>' +
          '<h2 class="sim-q">Kẹp sát cánh tay và giữ nhiệt kế đủ 3–5 phút (hoặc đến khi có tiếng bíp) rồi mới đọc số.</h2>' +
          MG.hold(st, 'warm', {
            idleLabel: 'Giữ để kẹp nhiệt kế 3–5 phút (mô phỏng)',
            doneLabel: 'Đã giữ đủ 3–5 phút ✓',
            duration: 2400, action: 'temp-hold',
            hint: 'Giữ chuột / chạm hoặc giữ Space, Enter đến khi đủ.'
          });
      } else {
        actionHtml = '<div class="eyebrow">Thao tác 3/3 · ' + esc(stage1.label) + '</div>' +
          '<h2 class="sim-q">' + esc(stage1.prompt) + '</h2>' +
          tempChoice(st, stage1, 'temp-pick', 'Kết quả nhiệt độ');
      }
      var flagHtml = '';
      if (open) {
        flagHtml = U.flagCard(state, 'Y07', {
          message: step.feedbackWrong,
          note: 'Cơ hội sửa (1 lần): chọn lại cách đặt/đọc nhiệt kế đúng. Sai lần nữa hoặc bỏ qua → giữ cờ tới cuối màn (−1 điểm).',
          actionsHtml: '<button type="button" class="btn btn-ghost btn-sm" data-action="temp-skip">Bỏ qua – giữ cờ</button>'
        });
      } else if (f) {
        flagHtml = U.flagCard(state, 'Y07', { note: 'Cờ vàng đã ghi nhận – mỗi cờ vàng trừ 1 điểm.' });
      }
      var rail = stageRail([{ label: 'Đặt nhiệt kế' }, { label: 'Giữ 3–5 phút' }, { label: 'Đọc kết quả' }], phaseIdx);
      var doneRead = phase === 'read';
      var html = '<div class="two-col">' +
        '<div class="sheet stack">' +
          rail + actionHtml + flagHtml +
        '</div>' +
        '<div class="sim-panel">' +
          '<div class="sim-eyebrow">Nhiệt kế điện tử · mô phỏng</div>' +
          '<div class="thermo-wrap">' +
            '<svg viewBox="0 0 60 170" class="thermo-svg" role="img" aria-label="Nhiệt kế mô phỏng">' +
              '<rect x="22" y="12" width="16" height="118" rx="8" fill="#faf8f2" stroke="#15222d" stroke-width="2.4"/>' +
              '<circle cx="30" cy="140" r="15" fill="#faf8f2" stroke="#15222d" stroke-width="2.4"/>' +
              '<rect x="26" y="' + (doneRead ? '64' : '102') + '" width="8" height="' + (doneRead ? '54' : '20') + '" rx="4" fill="#b0213a"/>' +
              '<circle cx="30" cy="140" r="9" fill="#b0213a"/>' +
              '<path d="M44 48h8M44 66h11M44 84h8M44 102h11" stroke="#6b7780" stroke-width="2" stroke-linecap="round"/>' +
            '</svg>' +
            '<div class="thermo-readout">' + (doneRead ? '<b>37,0</b><span>°C</span>' : '<b>--,-</b><span>°C</span>') + '</div>' +
          '</div>' +
          '<div class="sim-note">' + esc(doneRead ? 'Đo ở hõm nách, kẹp sát cánh tay 3–5 phút (hoặc đến tiếng bíp).' : 'Đặt đúng vị trí và giữ đủ thời gian mới đọc kết quả.') + '</div>' +
          '<div class="pending-chip">GIÁ TRỊ [ĐX] · CHỜ GÓI 2</div>' +
        '</div>' +
      '</div>';
      return MG.rhythm(html, {
        guideTag: 'Đo nhiệt độ',
        guide: 'Chọn cách đặt nhiệt kế đúng, giữ đủ 3–5 phút rồi đọc kết quả trên màn hình.',
        feedback: st.fb,
        remember: 'Đặt ở hõm nách, kẹp sát cánh tay 3–5 phút (hoặc đến tiếng bíp) rồi mới đọc số.',
        hint: step.hint
      });
    },
    action: function (action, el, ctx) {
      var step = ctx.step, state = ctx.state;
      var st = ctx.api.stepState('P2-03');
      if (st.phase !== 'site' && st.phase !== 'hold' && st.phase !== 'read') st.phase = 'site';
      var f = flagOf(state, 'Y07');
      var r = MG.action(action, el, ctx, st, { temp: {}, warm: {} });
      if (r) {
        if (r.kind === 'hold') {
          st.phase = 'read';
          MG.reset(st, 'temp');
          st.fb = { kind: 'ok', text: 'Đã kẹp nhiệt kế đủ 3–5 phút — giờ đọc kết quả trên màn hình.' };
          ctx.api.refresh();
          return true;
        }
        if (r.kind === 'choice') {
          var where = st.phase;
          var stage = where === 'site' ? step.stages[0] : step.stages[1];
          var opt = null;
          stage.options.forEach(function (o) { if (o.id === r.item) opt = o; });
          if (!opt) return true;
          if (opt.correct) {
            if (f && f.status === 'open') {
              ctx.api.resolveYellow('Y07', 'temp-' + where);
              U.toast('Đã sửa cờ vàng Y07 (−1 điểm).', 'warn');
            }
            MG.reset(st, 'temp');
            if (where === 'site') {
              st.phase = 'hold';
              st.fb = { kind: 'ok', text: 'Đã đặt nhiệt kế đúng hõm nách — giữ đủ 3–5 phút để có kết quả.' };
              ctx.api.refresh();
            } else {
              ctx.api.complete(step.feedbackDone);
            }
            return true;
          }
          if (!f) {
            MG.reset(st, 'temp');
            st.fb = { kind: 'err', text: step.feedbackWrong };
            ctx.api.issueYellow('Y07');
            ctx.api.refresh();
            U.toast('Cờ vàng Y07: kỹ thuật đo nhiệt độ chưa đúng — bạn có 1 cơ hội sửa.', 'warn');
            return true;
          }
          if (f.status === 'open') {
            ctx.api.keepYellow('Y07', 'retry-failed');
            U.toast('Vẫn chưa đúng — giữ cờ vàng Y07 tới cuối màn (−1 điểm).', 'warn');
            MG.reset(st, 'temp');
            if (where === 'site') {
              st.phase = 'read';
              st.fb = { kind: 'warn', text: 'Vẫn chưa đúng — giữ cờ vàng Y07. Chuyển sang đọc kết quả nhiệt kế.' };
              ctx.api.refresh();
            } else {
              ctx.api.complete();
            }
            return true;
          }
          MG.reset(st, 'temp');
          if (where === 'site') {
            st.phase = 'read';
            st.fb = { kind: 'warn', text: 'Chưa đúng cách đặt — chuyển sang đọc kết quả nhiệt kế.' };
            ctx.api.refresh();
          } else {
            ctx.api.complete();
          }
          return true;
        }
        return true;
      }
      if (action === 'temp-skip') {
        if (f && f.status === 'open') {
          ctx.api.keepYellow('Y07', 'skip');
          U.toast('Giữ cờ vàng Y07 tới cuối màn (−1 điểm).', 'warn');
        }
        MG.reset(st, 'temp');
        if (st.phase === 'read') {
          ctx.api.complete(step.feedbackDone);
        } else {
          st.phase = 'read';
          st.fb = { kind: 'warn', text: 'Đã bỏ qua cơ hội sửa — chuyển sang đọc kết quả nhiệt kế.' };
          ctx.api.refresh();
        }
        return true;
      }
      return false;
    }
  };

  // =====================================================================
  // P2-04 · Hỏi và hỗ trợ tiểu tiện (tùy chọn – 0 điểm, không trừ điểm [ĐX])
  // =====================================================================
  S['P2-04'] = {
    render: function (ctx) {
      var step = ctx.step;
      var st = ctx.api.stepState('P2-04');
      var chosen = null;
      step.choices.forEach(function (c) { if (c.id === st.choice) chosen = c; });
      var cards = step.choices.map(function (c, i) {
        var on = st.choice === c.id;
        var cls = 'choice-card' + (on ? (c.correct ? ' is-chosen' : ' is-alt is-wrong') : '');
        return '<button type="button" class="' + cls + '" data-action="void-choose" data-id="' + esc(c.id) + '" ' + (st.choice === 'assist' ? 'disabled' : '') + '>' +
          '<span class="cc-icon">' + (i === 0 ? U.icon('hands') : U.icon('chat')) + '</span>' +
          '<span class="cc-title">' + esc(c.label) + '</span>' +
        '</button>';
      }).join('');
      var respHtml = '';
      if (chosen) {
        respHtml = '<div class="answer-box"><div class="ab-src">Ông Trịnh Văn B (hư cấu)</div><div class="ab-a">' + esc(chosen.response) + '</div>' +
          (chosen.correct ? '' : '<div class="small muted" style="margin-top:4px">Mục tùy chọn [ĐX] – không trừ điểm. Bạn có thể chọn lại cách hỗ trợ hoặc bỏ qua.</div>') +
          '</div>';
      }
      var finish = '';
      if (st.choice === 'assist') {
        finish = '<button type="button" class="btn btn-primary" data-action="void-finish">Hoàn tất mục tùy chọn ✓</button>';
      } else {
        finish = '<button type="button" class="btn btn-secondary" data-action="void-skip">' + esc(step.skipLabel) + '</button>';
      }
      var html = '<div class="two-col">' +
        '<div class="sheet stack">' +
          '<div class="eyebrow">Mục tùy chọn “nếu được” · 0 điểm · không trừ điểm [ĐX]</div>' +
          '<h2 class="sim-q">' + esc(step.prompt) + '</h2>' +
          '<div class="choice-grid">' + cards + '</div>' +
          respHtml +
          '<div class="row wrap">' + finish + '</div>' +
        '</div>' +
        '<div class="sim-panel">' +
          '<div class="sim-eyebrow">Vì sao nên hỏi trước khi truyền máu?</div>' +
          '<ul class="plain-list">' +
            '<li>Giúp ông B thoải mái, hạn chế nhu cầu đi tiểu trong lúc truyền máu kéo dài ~4 giờ.</li>' +
            '<li>Giảm nguy cơ tụt huyết áp, bồn chồn hoặc phải ngắt cữ truyền giữa chừng.</li>' +
            '<li>Mục này là <b>tùy chọn</b>: bỏ qua không bị trừ điểm [ĐX].</li>' +
          '</ul>' +
          '<div class="pending-chip">MẶC ĐỊNH [ĐX] · CHỜ GÓI 2/3</div>' +
        '</div>' +
      '</div>';
      return MG.rhythm(html, {
        guideTag: 'Mục tùy chọn',
        guide: 'Tùy chọn “nếu được” – 0 điểm, không trừ điểm. Chọn cách hỗ trợ ông B trước khi truyền máu.',
        feedback: st.fb,
        remember: 'Hỏi và hỗ trợ đi tiểu trước khi truyền giúp ông B thoải mái, hạn chế ngắt cữ truyền.',
        hint: step.hint
      });
    },
    action: function (action, el, ctx) {
      var st = ctx.api.stepState('P2-04');
      if (action === 'void-choose') {
        if (st.choice === 'assist') return true;
        var picked = el.getAttribute('data-id');
        st.choice = picked;
        st.fb = picked === 'assist'
          ? { kind: 'ok', text: 'Đã hỗ trợ ông B đi tiểu trước khi truyền máu ✓' }
          : { kind: 'info', text: 'Ông B nói hơi mắc tiểu — mục tùy chọn, bạn có thể chọn lại cách hỗ trợ hoặc bỏ qua.' };
        ctx.api.refresh();
        return true;
      }
      if (action === 'void-finish') {
        if (st.choice !== 'assist') return true;
        ctx.api.complete('Đã hỏi và hỗ trợ ông B đi tiểu trước khi truyền máu – mục tùy chọn ✓');
        return true;
      }
      if (action === 'void-skip') {
        ctx.api.complete('Bỏ qua mục tùy chọn tiêu tiểu – không trừ điểm [ĐX].');
        return true;
      }
      return false;
    }
  };

  // =====================================================================
  // P2-05 · Ghi sinh hiệu & so ngưỡng → lưu baseline (Y08)
  // =====================================================================
  function vitalsValid(step, values, baseline) {
    var invalid = [];
    var bp = parseBp(values.bp);
    if (!bp || bp.systolic !== baseline.systolic || bp.diastolic !== baseline.diastolic) invalid.push('bp');
    var pulse = parseNum(values.pulse);
    if (pulse !== baseline.pulse) invalid.push('pulse');
    var temp = parseNum(values.temp);
    if (temp === null || Math.abs(temp - baseline.temperature) > 0.001) invalid.push('temp');
    return invalid;
  }
  S['P2-05'] = {
    render: function (ctx) {
      var step = ctx.step, state = ctx.state, content = ctx.content;
      var st = ctx.api.stepState('P2-05');
      st.values = st.values || {};
      var open = isOpen(state, 'Y08');
      var f = flagOf(state, 'Y08');
      var invalid = st.invalid || [];
      var fields = step.fields.map(function (fd) {
        var err = invalid.indexOf(fd.id) !== -1;
        return '<div class="field' + (err ? ' is-error' : '') + '">' +
          '<label for="f-' + fd.id + '">' + esc(fd.label) + ' <span class="muted small">(' + esc(fd.unit) + ')</span></label>' +
          '<input id="f-' + fd.id + '" type="text" autocomplete="off" maxlength="20" data-step-input="' + fd.id + '" placeholder="' + esc(fd.placeholder || '') + '" value="' + esc(st.values[fd.id] || '') + '">' +
          (err ? '<span class="f-hint">Chưa đúng với giá trị đã đo – xem lại bước 1–3.</span>' : '') +
        '</div>';
      }).join('');
      var pickHtml = MG.pickItems(st, 'vval', {
        action: 'vit-place', cols: 3, label: 'Thẻ kết quả đo',
        items: step.fields.map(function (fd, i) {
          var th = step.thresholds[i];
          var used = normVal(st.values[fd.id]) === normVal(th.measured);
          return { id: fd.id, label: th.measured, sub: used ? '✓ Đã đặt · ' + th.label : fd.unit };
        })
      });
      var rowsHtml = step.fields.map(function (fd, i) {
        var th = step.thresholds[i];
        var val = st.values[fd.id] || '';
        var nv = normVal(val), nm = normVal(th.measured);
        var concl, cls;
        if (!nv) { concl = '—'; cls = 'is-muted'; }
        else if (nv === nm) { concl = '✓ Trong ngưỡng'; cls = ''; }
        else { concl = 'Chưa khớp'; cls = 'is-bad'; }
        var cell = MG.targetBtn({
          key: 'vval', id: fd.id, label: val || 'Chạm để đặt thẻ', action: 'vit-place',
          ariaLabel: 'Đặt kết quả đo cho ' + th.label
        });
        return '<tr>' +
          '<td class="dt-label">' + esc(th.label) + '</td>' +
          '<td class="dt-val">' + esc(th.range + ' ' + th.unit) + '</td>' +
          '<td class="dt-val">' + cell + '</td>' +
          '<td><span class="cr-mark' + (cls ? ' ' + cls : '') + '" data-vit-concl="' + esc(fd.id) + '">' + concl + '</span></td></tr>';
      }).join('');
      var tableHtml = '<table class="doc-table vitals-table"><thead><tr><th>Chỉ số</th><th>Ngưỡng bình thường [ĐX]</th><th>Kết quả đo</th><th>Kết luận</th></tr></thead><tbody>' + rowsHtml + '</tbody></table>';
      var flagHtml = '';
      if (open) {
        flagHtml = U.flagCard(state, 'Y08', {
          message: st.flagMsg || step.feedbackWrong,
          note: 'Cơ hội sửa (1 lần): nhập lại đủ 3 giá trị đã đo rồi bấm “So ngưỡng & lưu baseline”. Sai lần nữa hoặc bỏ qua → giữ cờ tới cuối màn (−1 điểm).',
          actionsHtml: '<button type="button" class="btn btn-ghost btn-sm" data-action="vitals-skip">Bỏ qua – giữ cờ</button>'
        });
      } else if (f) {
        flagHtml = U.flagCard(state, 'Y08', { note: 'Cờ vàng đã ghi nhận – mỗi cờ vàng trừ 1 điểm.' });
      }
      var html = '<div class="two-col">' +
        '<div class="sheet stack">' +
          '<div class="panel-title"><span class="num">5</span>Phiếu sinh hiệu · ghi giá trị đã đo</div>' +
          '<p class="small muted" style="margin-top:-6px">Đã đo ở bước 1–3 [ĐX]: HA 110/70 mmHg · Mạch 86 lần/phút · Nhiệt độ 37,0 °C. Ghi đủ 3 giá trị vào ô bên dưới.</p>' +
          '<div class="vitals-grid">' + fields + '</div>' +
          (invalid.length ? '<div class="inline-msg is-warn" role="status" aria-live="polite">⚠ Còn thiếu hoặc chưa đúng: ' + esc(invalid.map(function (k) { var f2 = step.fields.filter(function (x) { return x.id === k; })[0]; return f2 ? f2.label : k; }).join(' · ')) + '.</div>' : '') +
          flagHtml +
          '<div class="row wrap">' +
            '<button type="button" class="btn btn-primary" data-action="vitals-submit">So ngưỡng & lưu baseline →</button>' +
          '</div>' +
        '</div>' +
        '<div class="stack">' +
          '<div class="sheet stack">' +
            '<div class="panel-title"><span class="num">✓</span>So ngưỡng bình thường [ĐX]</div>' +
            '<div class="eyebrow">Thẻ kết quả đo · chọn thẻ rồi chạm dòng tương ứng</div>' +
            pickHtml +
            tableHtml +
            '<div class="inline-msg is-info">' + esc(content.vitals.compareNote) + '</div>' +
          '</div>' +
          '<div class="sheet stack">' +
            '<div class="panel-title"><span class="num">→</span>Baseline cho Chặng 4</div>' +
            '<p class="small muted">Sinh hiệu này được lưu làm baseline để bước T02 (xác nhận lại) và T19 (so sánh trong 15 phút đầu) dùng lại – không đo lại 3 lần [ĐX].</p>' +
            '<div class="pending-chip">BASELINE [ĐX] · CHỜ GÓI 2 (Q7)</div>' +
          '</div>' +
        '</div>' +
      '</div>';
      return MG.rhythm(html, {
        guideTag: 'Ghi sinh hiệu',
        guide: 'Ghi 3 giá trị đã đo vào phiếu, hoặc chọn thẻ kết quả đo rồi chạm vào dòng tương ứng trong bảng ngưỡng — hai cách tự đồng bộ nhau.',
        feedback: st.fb,
        remember: 'Đối chiếu đủ 3 giá trị đã đo với ngưỡng bình thường trước khi lưu baseline.',
        hint: step.hint
      });
    },
    input: function (field, value, ctx) {
      if (field.indexOf('mg:') === 0) return false;
      var step = ctx.step;
      var st = ctx.api.stepState('P2-05');
      st.values = st.values || {};
      var fd = null, th = null;
      step.fields.forEach(function (x, i) { if (x.id === field) { fd = x; th = step.thresholds[i]; } });
      if (!fd) return false;
      st.values[field] = value;
      if (st.invalid && st.invalid.indexOf(field) !== -1) st.invalid = st.invalid.filter(function (x) { return x !== field; });
      var fieldEl = document.getElementById('f-' + field);
      if (fieldEl && fieldEl.closest) {
        var wrap = fieldEl.closest('.field');
        if (wrap) {
          wrap.classList.remove('is-error');
          var fh = wrap.querySelector('.f-hint');
          if (fh) fh.remove();
        }
      }
      var target = document.querySelector('[data-mg="pick"][data-mg-id="vval"][data-mg-target="' + field + '"] .mg-target-label');
      if (target) target.textContent = value || 'Chạm để đặt thẻ';
      var concl = document.querySelector('[data-vit-concl="' + field + '"]');
      if (concl && th) {
        var nv = normVal(value), nm = normVal(th.measured);
        if (!nv) { concl.textContent = '—'; concl.className = 'cr-mark is-muted'; }
        else if (nv === nm) { concl.textContent = '✓ Trong ngưỡng'; concl.className = 'cr-mark'; }
        else { concl.textContent = 'Chưa khớp'; concl.className = 'cr-mark is-bad'; }
      }
      var card = document.querySelector('.mg-item[data-mg-id="vval"][data-mg-item="' + field + '"] .mg-item-sub');
      if (card && th) {
        var used = normVal(value) === normVal(th.measured);
        card.textContent = used ? '✓ Đã đặt · ' + th.label : fd.unit;
      }
      return true;
    },
    action: function (action, el, ctx) {
      var step = ctx.step, state = ctx.state, content = ctx.content;
      var st = ctx.api.stepState('P2-05');
      st.values = st.values || {};
      var f = flagOf(state, 'Y08');
      var r = MG.action(action, el, ctx, st, { vval: {} });
      if (r) {
        if (r.kind === 'pick' && r.mode === 'item') {
          var card = null;
          step.fields.forEach(function (fd, i) { if (fd.id === r.item) card = { fd: fd, th: step.thresholds[i] }; });
          st.fb = { kind: 'info', text: 'Đã chọn thẻ “' + (card ? card.th.measured : r.item) + '” — chạm vào dòng muốn đặt trong bảng ngưỡng.' };
          ctx.api.refresh();
          return true;
        }
        if (r.kind === 'pick' && r.mode === 'target') {
          if (!r.item) {
            st.fb = { kind: 'warn', text: 'Hãy chọn một thẻ kết quả đo ở trên trước.' };
            ctx.api.refresh();
            return true;
          }
          var cardTh = null, targetTh = null;
          step.fields.forEach(function (fd, i) {
            if (fd.id === r.item) cardTh = step.thresholds[i];
            if (fd.id === r.target) targetTh = step.thresholds[i];
          });
          if (cardTh && targetTh) {
            st.values[r.target] = cardTh.measured;
            if (st.invalid) st.invalid = st.invalid.filter(function (x) { return x !== r.target; });
            MG.reset(st, 'vval');
            st.fb = { kind: 'info', text: 'Đã đặt “' + cardTh.measured + '” vào dòng ' + targetTh.label + ' — có thể sửa bằng cách chọn thẻ khác hoặc gõ trực tiếp vào ô.' };
            ctx.api.refresh();
          }
          return true;
        }
        return true;
      }
      if (action === 'vitals-submit') {
        var baseline = (content.vitals && content.vitals.baseline) || { systolic: 110, diastolic: 70, pulse: 86, temperature: 37 };
        var invalid = vitalsValid(step, st.values, baseline);
        st.invalid = invalid;
        if (!invalid.length) {
          if (f && f.status === 'open') {
            ctx.api.resolveYellow('Y08', 'vitals-fixed');
            U.toast('Đã sửa cờ vàng Y08 (−1 điểm).', 'warn');
          }
          state.vitals = {
            bp: '110/70', pulse: '86', temp: '37,0', saved: true,
            systolic: baseline.systolic, diastolic: baseline.diastolic,
            pulseValue: baseline.pulse, temperature: baseline.temperature,
            optionalVoid: (state.steps && state.steps['P2-04'] && state.steps['P2-04'].choice) || 'skip'
          };
          ctx.api.complete(step.feedbackDone);
          return true;
        }
        st.flagMsg = step.feedbackWrong;
        st.fb = { kind: 'err', text: step.feedbackWrong };
        if (!f) {
          ctx.api.issueYellow('Y08');
          ctx.api.refresh();
          U.toast('Cờ vàng Y08: sinh hiệu ghi thiếu hoặc sai so với giá trị đã đo — bạn có 1 cơ hội sửa.', 'warn');
          return true;
        }
        if (f.status === 'open') {
          ctx.api.keepYellow('Y08', 'retry-failed');
          U.toast('Vẫn chưa đúng — giữ cờ vàng Y08 tới cuối màn (−1 điểm).', 'warn');
          ctx.api.complete();
          return true;
        }
        ctx.api.refresh();
        return true;
      }
      if (action === 'vitals-skip') {
        if (f && f.status === 'open') {
          ctx.api.keepYellow('Y08', 'skip');
          U.toast('Giữ cờ vàng Y08 tới cuối màn (−1 điểm).', 'warn');
          ctx.api.complete();
        }
        return true;
      }
      return false;
    }
  };

  // =====================================================================
  // P3-01 · Mang khẩu trang, rửa tay rồi vào soạn mâm (R08 nếu bỏ qua)
  // =====================================================================
  S['P3-01'] = {
    render: function (ctx) {
      var step = ctx.step;
      var st = ctx.api.stepState('P3-01');
      st.done = st.done || { mask: false, handwash: false };
      var cards = step.actions.map(function (a, i) {
        var done = !!st.done[a.id];
        return '<button type="button" class="hyg-card' + (done ? ' is-done' : '') + '" data-action="hyg-' + a.id + '" aria-pressed="' + done + '">' +
          '<span class="hyg-icon">' + U.icon(i === 0 ? 'mask' : 'hands') + '</span>' +
          '<span class="hyg-text"><b>' + esc(done ? a.doneLabel : a.label) + '</b><span>' + (done ? '✓ Đã thực hiện' : 'Bấm để thực hiện') + '</span></span>' +
        '</button>';
      }).join('');
      var html = '<div class="two-col">' +
        '<div class="sheet stack">' +
          '<div class="eyebrow">Vệ sinh & vô khuẩn trước khi soạn dụng cụ</div>' +
          '<h2 class="sim-q">Thực hiện đủ 2 việc trước khi chạm vào khăn và dụng cụ vô khuẩn:</h2>' +
          '<div class="choice-grid">' + cards + '</div>' +
          '<div class="row wrap">' +
            '<button type="button" class="btn btn-primary" data-action="hyg-enter">' + esc(step.cta) + ' →</button>' +
          '</div>' +
        '</div>' +
        '<div class="sim-panel">' +
          '<div class="sim-eyebrow">Nguyên tắc vô khuẩn</div>' +
          '<ul class="plain-list">' +
            '<li>Mang khẩu trang che kín mũi – miệng trước khi soạn mâm.</li>' +
            '<li>Rửa tay bằng xà phòng/nước hoặc sát khuẩn tay nhanh.</li>' +
            '<li>Bỏ qua một trong hai việc rồi vào soạn mâm → <b>cờ đỏ R08</b> (lỗi điểm liệt, vi phạm vô khuẩn).</li>' +
          '</ul>' +
          '<div class="pending-chip">[ĐX] · CHỜ GÓI 3 (T4/Q8)</div>' +
        '</div>' +
      '</div>';
      return MG.rhythm(html, {
        guideTag: 'Vệ sinh & vô khuẩn',
        guide: 'Trước khi chạm vào khăn và dụng cụ vô khuẩn: mang khẩu trang và rửa/sát khuẩn tay, rồi bấm “' + step.cta + '”.',
        feedback: st.fb,
        remember: 'Bỏ qua một trong hai việc rồi vào soạn mâm → cờ đỏ R08 (vi phạm vô khuẩn).',
        hint: step.hint
      });
    },
    action: function (action, el, ctx) {
      var step = ctx.step, state = ctx.state;
      var st = ctx.api.stepState('P3-01');
      st.done = st.done || { mask: false, handwash: false };
      if (action === 'hyg-mask') {
        st.done.mask = true;
        st.fb = st.done.handwash
          ? { kind: 'ok', text: 'Đã mang khẩu trang và vệ sinh tay ✓ Có thể vào soạn mâm.' }
          : { kind: 'info', text: 'Đã mang khẩu trang — còn rửa/sát khuẩn tay trước khi vào soạn mâm.' };
        ctx.api.refresh();
        return true;
      }
      if (action === 'hyg-handwash') {
        st.done.handwash = true;
        st.fb = st.done.mask
          ? { kind: 'ok', text: 'Đã mang khẩu trang và vệ sinh tay ✓ Có thể vào soạn mâm.' }
          : { kind: 'info', text: 'Đã rửa/sát khuẩn tay — còn mang khẩu trang trước khi vào soạn mâm.' };
        ctx.api.refresh();
        return true;
      }
      if (action === 'hyg-enter') {
        var missing = step.actions.filter(function (a) { return !st.done[a.id]; });
        if (!missing.length) {
          ctx.api.complete(step.feedbackDone);
          return true;
        }
        var existed = flagOf(state, 'R08');
        if (existed) { ctx.api.complete('Đã ghi nhận cờ đỏ R08 và tiếp tục soạn mâm ✓'); return true; }
        var flag = ctx.api.issueRed('R08', {
          message: step.feedbackWrong,
          extra: 'Còn thiếu trước khi soạn mâm: ' + missing.map(function (a) { return a.label.toLowerCase(); }).join('; ') + '.'
        });
        ctx.api.refresh();
        ctx.api.showRed(flag, { onClose: function () { ctx.api.complete('Đã ghi nhận cờ đỏ R08 và tiếp tục soạn mâm ✓'); } });
        return true;
      }
      return false;
    }
  };

  // =====================================================================
  // P3-02 & P3-03 · Soạn mâm dụng cụ (3 vùng, 18 dụng cụ thật + 6 đồ nhiễu)
  // =====================================================================
  function getTray(ctx) {
    if (E.ensureTray) return E.ensureTray(ctx.state);
    if (!ctx.state.tray) ctx.state.tray = { collected: {}, qty: {}, discarded: {}, submitted: false };
    return ctx.state.tray;
  }
  function itemQty(tray, id) {
    if (tray.qty && typeof tray.qty[id] === 'number' && tray.qty[id] > 0) return tray.qty[id];
    return tray.collected && tray.collected[id] ? 1 : 0;
  }
  function itemNeed(item) { return typeof item.minQty === 'number' ? item.minQty : 1; }

  function trayRender(ctx) {
    var step = ctx.step, state = ctx.state, content = ctx.content;
    var cfg = content.tray || { zones: [], items: [] };
    var tray = getTray(ctx);
    var isP3 = step.stage === 'P3-03';
    var st = ctx.api.stepState(step.id);
    var zoneById = {};
    cfg.zones.forEach(function (z) { zoneById[z.id] = z; });
    var items = cfg.items || [];
    var byId = {};
    items.forEach(function (it) { byId[it.id] = it; });
    var aseptic = items.filter(function (it) { return !it.distractor && it.zone === 'trong-khan-vo-khuan'; });
    var clean = items.filter(function (it) { return !it.distractor && it.zone === 'ngoai-khan-sach'; });
    var distractors = items.filter(function (it) { return it.distractor; });
    var shelfItems = isP3 ? clean.concat(distractors) : aseptic;
    var requiredIds = isP3 ? clean.map(function (it) { return it.id; }) : (step.requiredIds || aseptic.map(function (it) { return it.id; }));
    var missingIds = requiredIds.filter(function (id) { var it = byId[id]; return it && itemQty(tray, id) < itemNeed(it); });
    var collectedInZone = function (zid) {
      var base = zid === 'trong-khan-vo-khuan' ? aseptic : (zid === 'ngoai-khan-sach' ? clean : distractors);
      return base.filter(function (it) {
        if (it.distractor) return !!tray.discarded[it.id];
        return !!tray.collected[it.id];
      });
    };
    var shelfHtml = shelfItems.map(function (it) {
      var need = itemNeed(it), qty = itemQty(tray, it.id);
      var done = it.distractor ? !!tray.discarded[it.id] : (!!tray.collected[it.id] && qty >= need);
      var selected = st.selected === it.id;
      var cls = 'tray-item' + (selected ? ' is-selected' : '') + (done ? ' is-done' : '') + (it.distractor ? ' is-distractor' : '');
      var badge = '';
      if (it.distractor && tray.discarded[it.id]) badge = '<span class="ti-badge">Không lấy</span>';
      else if (done) badge = '<span class="ti-badge">✓ Đủ</span>';
      else if (need > 1) badge = '<span class="ti-badge">' + qty + '/' + need + '</span>';
      return '<button type="button" class="' + cls + '" data-action="tray-select" data-id="' + esc(it.id) + '" ' + (done ? 'disabled' : '') + ' aria-pressed="' + selected + '">' +
        '<span class="ti-ico">' + U.toolIcon(it.icon) + '</span>' +
        '<span class="ti-main"><span class="ti-code">' + esc(it.id) + '</span><span class="ti-text">' + esc(it.text) + '</span></span>' +
        badge +
      '</button>';
    }).join('');
    var zonesHtml = cfg.zones.map(function (z) {
      var list = collectedInZone(z.id);
      var expected = z.id === 'trong-khan-vo-khuan' ? aseptic.length : (z.id === 'ngoai-khan-sach' ? clean.length : distractors.length);
      var isTarget = step.requireZone === z.id;
      var chips = list.map(function (it) {
        return '<span class="tz-chip">' + U.toolIcon(it.icon) + '<span>' + esc(it.id) + '</span></span>';
      }).join('');
      var innerNote = '';
      if (!isP3 && z.id === 'trong-khan-vo-khuan') {
        innerNote = '<span class="tz-empty">Chọn dụng cụ vô khuẩn trên kệ rồi bấm vào đây.</span>';
      } else if (isP3 && z.id === 'trong-khan-vo-khuan') {
        innerNote = '<span class="tz-empty">✓ Đã soạn đủ ' + aseptic.length + ' dụng cụ vô khuẩn ở bước 2.</span>';
      } else if (isP3 && z.id === 'khong-lay') {
        innerNote = '<span class="tz-empty">Đồ nhiễu chọn nhầm sẽ tự xếp vào đây (không trừ điểm [ĐX]).</span>';
      } else if (!isP3 && z.id === 'khong-lay') {
        innerNote = '<span class="tz-empty">Không lấy đồ nhiễu – chỉ chọn dụng cụ vô khuẩn.</span>';
      } else if (!isP3) {
        innerNote = '<span class="tz-empty">Dụng cụ sạch ngoài khăn sẽ soạn ở bước 3.</span>';
      }
      return '<button type="button" class="tray-zone' + (isTarget ? ' is-target' : '') + '" data-action="tray-zone" data-zone="' + esc(z.id) + '">' +
        '<span class="tz-head"><span class="tz-label">' + esc(z.label) + '</span><span class="tz-count">' + (isTarget ? list.length + '/' + expected : list.length) + '</span></span>' +
        '<span class="tz-hint">' + esc(z.hint) + '</span>' +
        (chips ? '<span class="tz-chips">' + chips + '</span>' : '') + innerNote +
      '</button>';
    }).join('');
    var sel = st.selected ? byId[st.selected] : null;
    var carrying = sel
      ? '<span class="tray-carry is-on">' + U.toolIcon(sel.icon) + '<span>Đang cầm: <b>' + esc(sel.id) + '</b> · ' + esc(sel.text) + '</span></span>'
      : '<span class="tray-carry">Chọn một dụng cụ trên kệ rồi bấm vào vùng muốn xếp.</span>';
    var ctaLabel = isP3 ? (state.returnTo ? (step.returnCta || step.cta) : step.cta) : step.cta;
    var ctaDisabled = !isP3 && missingIds.length > 0;
    var warnHtml = st.warn ? '<div class="inline-msg is-warn" role="status" aria-live="polite">⚠ ' + esc(st.warn) + '</div>' : '';
    if (isP3 && st.confirmMissing && missingIds.length) {
      warnHtml = '<div class="inline-msg is-warn" role="status" aria-live="polite">⚠ Còn thiếu <b>' + missingIds.length + '</b> dụng cụ ngoài khăn (' + esc(missingIds.join(', ')) + '). Bấm <b>“' + esc(ctaLabel) + '”</b> lần nữa để vẫn hoàn tất soạn mâm – dụng cụ thiếu bị 0 điểm và có thể chặn bước ở Chặng 4 [ĐX].</div>';
    }
    var statusText;
    if (!isP3) {
      statusText = 'Vùng trong khăn: <b>' + (aseptic.length - missingIds.filter(function (id) { return byId[id].zone === 'trong-khan-vo-khuan'; }).length) + '/' + aseptic.length + '</b> dụng cụ vô khuẩn' +
        (missingIds.length ? ' · Còn thiếu: ' + esc(missingIds.join(', ')) : ' · Đã đủ để sang bước 3');
    } else {
      var cleanDone = clean.length - missingIds.length;
      var discardedCount = distractors.filter(function (it) { return !!tray.discarded[it.id]; }).length;
      statusText = 'Ngoài khăn: <b>' + cleanDone + '/' + clean.length + '</b> dụng cụ sạch · Đồ nhiễu đã loại: <b>' + discardedCount + '/' + distractors.length + '</b>' +
        (missingIds.length ? ' · Thiếu: ' + esc(missingIds.join(', ')) : ' · Đủ 18 dụng cụ thật ✓');
    }
    var titleNote = isP3
      ? 'Bước 3/3 · Xếp 13 dụng cụ sạch (D06–D18) vào “Ngoài khăn – sạch”. D14 băng keo cần đủ 3 miếng. 6 món đồ nhiễu không thuộc bảng kiểm sẽ tự vào “Không lấy”.'
      : 'Bước 2/3 · Trải khăn sạch và xếp 5 dụng cụ vô khuẩn (D01–D05) vào “Trong khăn – vô khuẩn”.';
    var html = '<div class="tray-layout">' +
      '<div class="sheet stack tray-shelf-panel">' +
        '<div class="panel-title"><span class="num">' + (isP3 ? '3' : '2') + '</span>Kệ dụng cụ · ' + esc(step.title) + '</div>' +
        '<p class="small muted" style="margin-top:-6px">' + esc(titleNote) + '</p>' +
        '<div class="tray-shelf">' + shelfHtml + '</div>' +
        '<div class="tray-carry-row">' + carrying + '</div>' +
        warnHtml +
      '</div>' +
      '<div class="sheet stack tray-mat-panel">' +
        '<div class="panel-title"><span class="num">▦</span>Mâm dụng cụ · 3 vùng</div>' +
        '<div class="tray-zones">' + zonesHtml + '</div>' +
        '<div class="tray-legend small muted">Đặt nhầm vùng chỉ bị nhắc nhở, không trừ điểm [ĐX] · Đủ dụng cụ mới tính điểm từng dụng cụ.</div>' +
      '</div>' +
    '</div>' +
    '<div class="submit-bar">' +
      '<div class="sb-status">' + statusText + '</div>' +
      '<button type="button" class="btn btn-primary" data-action="tray-continue" ' + (ctaDisabled ? 'disabled' : '') + '>' + esc(ctaLabel) + ' →</button>' +
    '</div>';
    return MG.rhythm(html, {
      guideTag: 'Soạn mâm dụng cụ',
      guide: isP3
        ? 'Bước 3/3 · Xếp 13 dụng cụ sạch (D06–D18) vào “Ngoài khăn – sạch”; D14 băng keo cần đủ 3 miếng. Đồ nhiễu tự vào “Không lấy”.'
        : 'Bước 2/3 · Trải khăn sạch và xếp 5 dụng cụ vô khuẩn (D01–D05) vào “Trong khăn – vô khuẩn”. Chọn dụng cụ trên kệ rồi chạm vào vùng muốn xếp.',
      feedback: st.fb,
      remember: 'Đặt nhầm vùng chỉ bị nhắc nhở, không trừ điểm [ĐX]; đủ dụng cụ mới tính điểm từng dụng cụ.',
      hint: step.hint
    });
  }

  function trayAction(action, el, ctx) {
    var step = ctx.step, content = ctx.content;
    var cfg = content.tray || { zones: [], items: [] };
    var tray = getTray(ctx);
    var isP3 = step.stage === 'P3-03';
    var st = ctx.api.stepState(step.id);
    var items = cfg.items || [];
    var byId = {}, zoneById = {};
    items.forEach(function (it) { byId[it.id] = it; });
    cfg.zones.forEach(function (z) { zoneById[z.id] = z; });

    if (action === 'tray-select') {
      var id = el.getAttribute('data-id');
      var it = byId[id];
      if (!it) return true;
      var need = itemNeed(it), qty = itemQty(tray, id);
      if (it.distractor ? tray.discarded[id] : (tray.collected[id] && qty >= need)) return true;
      st.selected = id;
      st.warn = null;
      ctx.api.refresh();
      return true;
    }
    if (action === 'tray-zone') {
      var zid = el.getAttribute('data-zone');
      if (!st.selected) {
        st.warn = 'Hãy chọn một dụng cụ trên kệ trước rồi bấm vào vùng muốn xếp.';
        ctx.api.refresh();
        return true;
      }
      var item = byId[st.selected];
      if (!item) { st.selected = null; ctx.api.refresh(); return true; }
      if (item.distractor) {
        tray.discarded[item.id] = true;
        st.selected = null;
        st.warn = 'Đồ nhiễu: “' + item.text + '” không thuộc bảng kiểm soạn mâm truyền máu [ĐX] – đã tự xếp vào “Không lấy”, không trừ điểm.';
        ctx.api.refresh();
        U.toast('Không lấy ' + item.id + ' – đồ nhiễu không thuộc bảng kiểm [ĐX].', 'warn');
        return true;
      }
      if (item.zone !== zid) {
        var zname = zoneById[zid] ? zoneById[zid].label : zid;
        st.warn = 'Sai vùng: “' + item.text + '” không thuộc vùng “' + zname + '”. Chỉ nhắc nhở, không trừ điểm [ĐX] – hãy xếp lại đúng vùng.';
        ctx.api.refresh();
        return true;
      }
      var need2 = itemNeed(item);
      var cur = itemQty(tray, item.id);
      var next = Math.min(need2, cur + 1);
      tray.collected[item.id] = true;
      tray.qty[item.id] = next;
      st.warn = null;
      if (next >= need2) {
        st.selected = null;
        if (need2 > 1) U.toast('Đã lấy đủ ' + need2 + ' miếng ' + item.id + ' ✓', 'ok');
      }
      ctx.api.refresh();
      return true;
    }
    if (action === 'tray-continue') {
      var aseptic = items.filter(function (it) { return !it.distractor && it.zone === 'trong-khan-vo-khuan'; });
      var clean = items.filter(function (it) { return !it.distractor && it.zone === 'ngoai-khan-sach'; });
      if (!isP3) {
        var miss = (step.requiredIds || aseptic.map(function (it) { return it.id; })).filter(function (id2) {
          var it2 = byId[id2];
          return it2 && itemQty(tray, id2) < itemNeed(it2);
        });
        if (miss.length) {
          st.warn = 'Còn thiếu dụng cụ vô khuẩn trong khăn: ' + miss.join(', ') + '. Hãy xếp đủ 5 dụng cụ (D01–D05) mới sang bước 3.';
          ctx.api.refresh();
          return true;
        }
        st.warn = null;
        ctx.api.complete(step.feedbackDone);
        return true;
      }
      var missAll = [];
      aseptic.concat(clean).forEach(function (it3) {
        if (itemQty(tray, it3.id) < itemNeed(it3)) missAll.push(it3);
      });
      // Chỉ xét dụng cụ ngoài khăn còn thiếu (vô khuẩn đã đủ ở bước 2)
      var missClean = clean.filter(function (it4) { return itemQty(tray, it4.id) < itemNeed(it4); });
      if (missClean.length && !st.confirmMissing) {
        st.confirmMissing = true;
        st.warn = 'Còn thiếu ' + missClean.length + ' dụng cụ: ' + missClean.map(function (m) { return m.id; }).join(', ') + '. Bấm nút lần nữa để vẫn hoàn tất soạn mâm.';
        ctx.api.refresh();
        return true;
      }
      tray.submitted = true;
      st.confirmMissing = false;
      st.warn = null;
      st.selected = null;
      ctx.api.complete(step.feedbackDone);
      return true;
    }
    return false;
  }

  S['P3-02'] = {
    render: function (ctx) { return trayRender(ctx); },
    action: function (action, el, ctx) { return trayAction(action, el, ctx); }
  };
  S['P3-03'] = {
    render: function (ctx) { return trayRender(ctx); },
    action: function (action, el, ctx) { return trayAction(action, el, ctx); }
  };
})();
