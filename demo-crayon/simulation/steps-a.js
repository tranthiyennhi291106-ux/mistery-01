/* NPSim – steps-a.js: Chặng 1, bước 1–4 (Vệ sinh tay · AIDET · Định danh · Đối chiếu hồ sơ) */
(function () {
  'use strict';
  var U = window.NPSimUI;
  var E = window.NPSimEngine;
  var MG = window.MG;
  var S = window.NPSimSteps = window.NPSimSteps || {};
  var esc = U.esc;

  // =====================================================================
  // BƯỚC 1 – P1-01 · Vệ sinh tay trước khi giao tiếp
  // =====================================================================
  function roomSvg() {
    return '<svg viewBox="0 0 640 320" aria-hidden="true" preserveAspectRatio="xMidYMid meet">' +
      '<rect width="640" height="320" fill="#eaf6f0"/>' +
      '<rect y="248" width="640" height="72" fill="#f0e7d2"/>' +
      '<line x1="0" y1="248" x2="640" y2="248" stroke="#d9cfb8" stroke-width="2"/>' +
      // bồn rửa + tủ dưới
      '<rect x="34" y="142" width="170" height="140" rx="10" fill="#fffdf6" stroke="#15222d" stroke-width="2.4"/>' +
      '<rect x="42" y="150" width="74" height="56" rx="6" fill="#e1f5ec" stroke="#15222d" stroke-width="1.8"/>' +
      '<rect x="122" y="150" width="74" height="56" rx="6" fill="#e1f5ec" stroke="#15222d" stroke-width="1.8"/>' +
      '<path d="M54 128 h130 v14 h-130z" fill="#fffdf6" stroke="#15222d" stroke-width="2.2"/>' +
      '<path d="M140 128 v-16 q0-10 10-10 h10" fill="none" stroke="#15222d" stroke-width="3" stroke-linecap="round"/>' +
      '<path d="M160 104 v10" stroke="#0c6b68" stroke-width="3" stroke-linecap="round"/>' +
      // chai sát khuẩn treo tường
      '<rect x="222" y="96" width="24" height="40" rx="6" fill="#fffdf6" stroke="#15222d" stroke-width="2.2"/>' +
      '<rect x="228" y="86" width="12" height="10" rx="2" fill="#0c6b68" stroke="#15222d" stroke-width="1.8"/>' +
      '<rect x="228" y="112" width="12" height="14" rx="2" fill="#d5f1e7"/>' +
      // giường bệnh bên phải
      '<rect x="392" y="252" width="228" height="30" rx="8" fill="#e8dfc9" stroke="#15222d" stroke-width="2.2"/>' +
      '<rect x="384" y="196" width="244" height="58" rx="14" fill="#fffdf6" stroke="#15222d" stroke-width="2.4"/>' +
      '<rect x="380" y="176" width="16" height="88" rx="5" fill="#cfe9df" stroke="#15222d" stroke-width="2.2"/>' +
      '<rect x="404" y="206" width="86" height="34" rx="12" fill="#f3fbf7" stroke="#15222d" stroke-width="1.8"/>' +
      // chăn phủ + bệnh nhân
      '<path d="M492 208 q70 -12 136 6 v40 h-136z" fill="#bfe6d8" stroke="#15222d" stroke-width="2.2" stroke-linejoin="round"/>' +
      '<circle cx="500" cy="158" r="30" fill="#f7e3cf" stroke="#15222d" stroke-width="2.4"/>' +
      '<path d="M472 150 q10 -24 36 -22 q22 2 24 22 q-30 -8 -60 0z" fill="#e9eef0" stroke="#15222d" stroke-width="2"/>' +
      '<path d="M490 162 q4 4 8 0 M510 162 q4 4 8 0 M497 174 q8 6 16 0" fill="none" stroke="#15222d" stroke-width="2" stroke-linecap="round"/>' +
      // bàn tay mình (điểm chạm)
      '<g transform="translate(250 198)">' +
        '<circle r="27" fill="#e1f5ec" stroke="#0c6b68" stroke-width="2" stroke-dasharray="4 4"/>' +
        '<rect x="-10" y="-2" width="20" height="17" rx="7" fill="#fffdf4" stroke="#15222d" stroke-width="2"/>' +
        '<rect x="-8.5" y="-14" width="4.6" height="13" rx="2.3" fill="#fffdf4" stroke="#15222d" stroke-width="1.8"/>' +
        '<rect x="-2.3" y="-17" width="4.6" height="16" rx="2.3" fill="#fffdf4" stroke="#15222d" stroke-width="1.8"/>' +
        '<rect x="3.9" y="-15" width="4.6" height="14" rx="2.3" fill="#fffdf4" stroke="#15222d" stroke-width="1.8"/>' +
      '</g>' +
    '</svg>';
  }

  S['P1-01'] = {
    render: function (ctx) {
      var step = ctx.step, state = ctx.state;
      var st = ctx.api.stepState('P1-01');
      var f = E.findFlag(state, 'Y01');
      var locked = !!(f && f.status === 'open');
      var washed = !!(st.washed || st.choice === 'correct');
      var flagHtml = locked ? U.flagCard(state, 'Y01', {
        message: step.yellowRule.message,
        note: 'Cơ hội sửa (1 lần): ' + step.yellowRule.fixHint + ' Bỏ qua → giữ cờ tới cuối màn.',
        actionsHtml: '<button type="button" class="btn btn-primary btn-sm" data-action="hygiene-fix">' + esc(step.yellowRule.fixLabel) + '</button>' +
          '<button type="button" class="btn btn-ghost btn-sm" data-action="hygiene-skip">' + esc(step.yellowRule.skipLabel) + '</button>'
      }) : '';
      var hygieneHtml = MG.pickItems(st, 'hyg', {
        action: 'hygiene',
        cols: 2,
        label: 'Chọn vật dụng vệ sinh tay',
        locked: locked || washed,
        items: [
          { id: 'wash', label: 'Rửa tay bằng xà phòng và nước', sub: 'Tại bồn rửa – 6 bước', icon: U.icon('droplet') },
          { id: 'gel', label: 'Dung dịch sát khuẩn tay nhanh', sub: 'Chai sát khuẩn treo tường', icon: U.icon('hands') }
        ]
      });
      var hots =
        MG.targetBtn({ key: 'hyg', id: 'hand', label: 'Tay mình', sub: 'Chọn vật dụng rồi chạm vào đây', x: 39, y: 62, action: 'hygiene', attr: 'data-id', disabled: locked || washed, picked: washed }) +
        MG.targetBtn({ key: 'hyg', id: 'patient', label: 'Ông Trịnh Văn B', sub: 'Giường 3 · bắt đầu giao tiếp', x: 80, y: 45, action: 'hygiene', attr: 'data-id' });
      var html = flagHtml + hygieneHtml +
        '<div class="mg-scene">' + roomSvg() + '<div class="mg-hot-layer">' + hots + '</div></div>' +
        '<div class="mg-scene-cap small muted">Cảnh phòng D.401 (mô phỏng) · chọn vật dụng, rồi chạm “Tay mình”; tay sạch rồi mới chạm ông B.</div>';
      return '<div class="sheet single-panel stack">' +
        '<div class="stack" style="gap:6px">' +
          '<div class="eyebrow">Tình huống · Phòng D.401</div>' +
          '<p>Bạn bước vào phòng. Ông <b>Trịnh Văn B</b> đang tỉnh táo, chờ truyền máu.</p>' +
          '<p><b>Bạn làm gì đầu tiên trước khi giao tiếp với người bệnh?</b></p>' +
        '</div>' +
        MG.rhythm(html, {
          guideTag: 'Thao tác',
          guide: 'Chọn vật dụng vệ sinh tay, rồi chạm vào “Tay mình” để thực hiện. Sau đó mới chạm vào ông B để bắt đầu giao tiếp.',
          feedback: st.fb,
          remember: 'Tay chưa sạch thì chưa chào hỏi hay chạm vào người bệnh.',
          hint: step.hint
        }) +
      '</div>';
    },
    action: function (action, el, ctx) {
      var step = ctx.step, state = ctx.state;
      var st = ctx.api.stepState('P1-01');
      var r = MG.action(action, el, ctx, st, { hyg: {} });
      if (r) {
        var f = E.findFlag(state, 'Y01');
        var open = !!(f && f.status === 'open');
        if (r.kind === 'pick' && r.mode === 'item') {
          if (st.washed || st.choice === 'correct') return true;
          var picked = null;
          if (r.spec && r.spec.items) r.spec.items.forEach(function (it) { if (it.id === r.item) picked = it; });
          var pickedLabel = picked ? picked.label : r.item;
          st.fb = { kind: 'info', text: 'Đã chọn “' + pickedLabel + '” — chạm vào “Tay mình” để thực hiện.' };
          ctx.api.refresh();
          return true;
        }
        if (r.kind === 'pick' && r.mode === 'target') {
          if (r.target === 'hand') {
            if (st.washed || st.choice === 'correct') return true;
            if (!r.item) {
              st.fb = { kind: 'warn', text: 'Hãy chọn một vật dụng vệ sinh tay ở trên trước khi thực hiện.' };
              ctx.api.refresh();
              return true;
            }
            var withLabel = r.item === 'wash' ? 'rửa tay bằng xà phòng và nước' : 'dung dịch sát khuẩn tay nhanh';
            st.washed = true; st.choice = 'correct'; st.washedWith = r.item;
            st.fb = { kind: 'ok', text: 'Đã vệ sinh tay bằng ' + withLabel + ' ✓ Tay đã sạch — giờ mới quay lại giao tiếp với ông B.' };
            ctx.api.refresh();
            return true;
          }
          if (r.target === 'patient') {
            if (st.washed || st.choice === 'correct') {
              ctx.api.complete('Đã vệ sinh tay trước khi giao tiếp ✓');
              return true;
            }
            if (open) {
              st.fb = { kind: 'warn', text: 'Cờ vàng Y01 đang mở: hãy dùng thẻ cờ để chọn “' + step.yellowRule.fixLabel + '” hoặc “' + step.yellowRule.skipLabel + '”.' };
              ctx.api.refresh();
              return true;
            }
            if (f) return true;
            st.choice = 'trap';
            st.fb = { kind: 'err', text: step.yellowRule.message };
            ctx.api.issueYellow('Y01');
            ctx.api.refresh();
            U.toast('Cờ vàng Y01: chưa vệ sinh tay trước khi giao tiếp — bạn có 1 cơ hội sửa.', 'warn');
            return true;
          }
        }
        return true;
      }
      if (action === 'hygiene-fix') {
        ctx.api.resolveYellow('Y01', 'wash-then-return');
        U.toast('Đã sửa: rửa tay trước khi giao tiếp — ghi −1 điểm.', 'warn');
        ctx.api.complete();
        return true;
      }
      if (action === 'hygiene-skip') {
        ctx.api.keepYellow('Y01', 'skip');
        U.toast('Giữ cờ vàng Y01 tới cuối màn (−1 điểm).', 'warn');
        ctx.api.complete();
        return true;
      }
      return false;
    }
  };

  // =====================================================================
  // BƯỚC 2 – P1-02 · AIDET (đủ 5 thành tố, thứ tự tự do)
  // =====================================================================
  S['P1-02'] = {
    render: function (ctx) {
      var step = ctx.step, state = ctx.state;
      var st = ctx.api.stepState('P1-02');
      st.said = st.said || []; st.order = st.order || [];
      var y = E.findFlag(state, 'Y02');
      var open = !!(y && y.status === 'open');
      var wideIds = ['D', 'E'];
      var cards = step.components.map(function (c) {
        var said = st.said.indexOf(c.id) !== -1;
        var cls = 'aidet-card';
        if (wideIds.indexOf(c.id) !== -1) cls += ' is-wide';
        if (said) cls += ' is-said';
        if (open && step.rules.requiredForFlag.indexOf(c.id) !== -1 && !said) cls += ' is-missing';
        return '<button type="button" class="' + cls + '" data-action="aidet-say" data-id="' + c.id + '" aria-pressed="' + said + '" ' + (said ? 'disabled' : '') + '>' +
          '<span class="ac-top"><span class="ac-code">' + c.id + '</span><span class="ac-label">' + esc(c.code) + '</span>' +
          '<span class="ac-state">' + (said ? '✓ Đã nói' : (open && !said ? '↻ Nói bổ sung' : 'Bấm để nói')) + '</span></span>' +
          '<span class="ac-text">' + esc(c.text) + '</span>' +
          (c.sourceNote ? '<span class="ac-note">' + esc(c.sourceNote) + '</span>' : '') +
        '</button>';
      }).join('');
      var progress = step.components.map(function (c) {
        var said = st.said.indexOf(c.id) !== -1;
        return '<li class="check-item' + (said ? ' is-done' : '') + '"><span class="ci-dot">' + (said ? '✓' : '') + '</span>' +
          '<span>' + c.id + ' – ' + esc(c.label) + '</span>' +
          '<span class="ci-meta">' + (said ? 'đã nói' : 'chưa nói') + '</span></li>';
      }).join('');
      var flagHtml = '';
      if (y && y.status === 'open') {
        flagHtml = U.flagCard(state, 'Y02', {
          message: step.messages.flag,
          note: 'Cơ hội sửa (1 lần): bấm vào thẻ D và/hoặc E còn thiếu (viền nhấp nháy) để nói bổ sung. Hoặc bỏ qua — cờ sẽ treo tới cuối màn.',
          actionsHtml: '<button type="button" class="btn btn-ghost btn-sm" data-action="aidet-skip">' + esc(step.yellowRule.skipLabel) + '</button>'
        });
      } else if (y && y.status === 'resolved') {
        flagHtml = U.flagCard(state, 'Y02', {
          message: 'Đã sửa: bạn đã nói bổ sung phần còn thiếu trong AIDET (D/E).',
          note: 'Cờ vàng đã sửa vẫn ghi −1 điểm. Bấm “Hoàn tất AIDET” để sang bước kế.'
        });
      }
      var disableFinish = (st.said.length === 0) || open;
      var html = '<div class="two-col">' +
        '<div class="aidet-grid">' + cards + '</div>' +
        '<div class="sheet stack">' +
          '<div class="panel-title"><span class="num">AIDET</span>Tiến độ 5 thành tố</div>' +
          '<ul class="check-list">' + progress + '</ul>' +
          (st.softMsg ? '<div class="inline-msg is-warn" role="status" aria-live="polite">⚠ ' + esc(st.softMsg) + '</div>' : '') +
          flagHtml +
          '<button type="button" class="btn btn-primary btn-block" data-action="aidet-finish" ' + (disableFinish ? 'disabled' : '') + '>Hoàn tất AIDET</button>' +
          '<p class="small muted">Thứ tự tự do. Thiếu D (thời gian) hoặc E (giải thích) → cờ vàng Y02, được nói bổ sung 1 lần. Thiếu A, I hoặc T → chỉ nhắc làm lại, chưa qua bước.</p>' +
        '</div>' +
      '</div>';
      return MG.rhythm(html, {
        guideTag: 'Giao tiếp AIDET',
        guide: 'Bấm từng thẻ để nói đủ 5 thành tố AIDET với ông B — thứ tự tùy ý. Thiếu D hoặc E sẽ mở cờ vàng Y02.',
        feedback: st.fb,
        remember: 'AIDET: Chào hỏi – Giới thiệu – Thời gian – Giải thích – Cảm ơn (thứ tự tự do, phải đủ 5).',
        hint: step.hint
      });
    },
    action: function (action, el, ctx) {
      var step = ctx.step, st = ctx.api.stepState('P1-02');
      st.said = st.said || []; st.order = st.order || [];
      if (action === 'aidet-say') {
        var id = el.getAttribute('data-id');
        if (st.said.indexOf(id) !== -1) return true;
        st.said.push(id); st.order.push(id); st.softMsg = null;
        var byComp = {};
        step.components.forEach(function (c) { byComp[c.id] = c; });
        function compName(k) { return k + ' – ' + (byComp[k] ? byComp[k].label : k); }
        var y = E.findFlag(ctx.state, 'Y02');
        if (y && y.status === 'open') {
          var stillMissing = step.rules.requiredForFlag.filter(function (k) { return st.said.indexOf(k) === -1; });
          if (stillMissing.length === 0) {
            ctx.api.resolveYellow('Y02', 'say-missing');
            st.fb = { kind: 'ok', text: 'Đã nói bổ sung đủ D/E — cờ vàng Y02 đã sửa (−1 điểm). Bấm “Hoàn tất AIDET”.' };
            U.toast('Đã sửa cờ vàng Y02 (−1 điểm). Bấm “Hoàn tất AIDET”.', 'warn');
          } else {
            st.fb = { kind: 'warn', text: 'Còn thiếu: ' + stillMissing.map(compName).join(', ') + '. Bấm thẻ còn thiếu để nói bổ sung (còn 1 cơ hội sửa).' };
          }
          ctx.api.refresh();
          return true;
        }
        var all = step.rules.requiredForPass.every(function (k) { return st.said.indexOf(k) !== -1; });
        if (all && (!y || y.status !== 'open')) {
          ctx.api.complete('Đã nói đủ 5 thành tố AIDET ✓');
        } else {
          var saidNames = step.rules.requiredForPass.filter(function (k) { return st.said.indexOf(k) !== -1; }).map(compName);
          var missNames = step.rules.requiredForPass.filter(function (k) { return st.said.indexOf(k) === -1; }).map(compName);
          st.fb = { kind: 'info', text: 'Đã nói: ' + saidNames.join(', ') + '. Còn thiếu: ' + missNames.join(', ') + '.' };
          ctx.api.refresh();
        }
        return true;
      }
      if (action === 'aidet-finish') {
        var y2 = E.findFlag(ctx.state, 'Y02');
        if (y2 && y2.status === 'open') return true;
        var missDE = step.rules.requiredForFlag.filter(function (k) { return st.said.indexOf(k) === -1; });
        var missAIT = ['A', 'I', 'T'].filter(function (k) { return st.said.indexOf(k) === -1; });
        if (missDE.length) {
          st.fb = { kind: 'err', text: step.messages.flag };
          ctx.api.issueYellow('Y02');
          ctx.api.refresh();
          U.toast('Cờ vàng Y02: thiếu thông báo/giải thích (D/E) — bạn có 1 cơ hội sửa.', 'warn');
          return true;
        }
        if (missAIT.length) {
          st.softMsg = step.messages.missingSoft;
          ctx.api.refresh();
          return true;
        }
        ctx.api.complete('Đã nói đủ 5 thành tố AIDET ✓');
        return true;
      }
      if (action === 'aidet-skip') {
        ctx.api.keepYellow('Y02', 'skip');
        U.toast('Giữ cờ vàng Y02 tới cuối màn (−1 điểm).', 'warn');
        ctx.api.complete();
        return true;
      }
      return false;
    }
  };

  // =====================================================================
  // BƯỚC 3 – P1-03 · Định danh trực tiếp người bệnh
  // =====================================================================
  S['P1-03'] = {
    render: function (ctx) {
      var step = ctx.step, state = ctx.state;
      var st = ctx.api.stepState('P1-03');
      st.asked = st.asked || [];
      var methodOk = st.method === 'ask-patient';
      var byId = {};
      step.questions.forEach(function (q) { byId[q.id] = q; });
      var reqQs = step.questions.filter(function (q) { return q.required; });
      var ageChoice = st.ageChoice || null;
      var y03 = E.findFlag(state, 'Y03');

      // A. Cách bắt đầu
      var methodHtml = step.methods.map(function (m) {
        var cls = 'opt-btn';
        if (m.id === st.method) cls += (m.role === 'correct' ? ' is-picked' : ' is-wrong');
        var disabled = methodOk;
        var mark = (m.id === st.method) ? (m.role === 'correct' ? ' ✓' : ' ✗') : '';
        return '<button type="button" class="' + cls + '" data-action="id-method" data-id="' + esc(m.id) + '" ' + (disabled ? 'disabled' : '') + '>' + esc(m.label) + mark + '</button>';
      }).join('');

      // B. Câu hỏi
      var qHtml = step.questions.map(function (q) {
        var asked = st.asked.indexOf(q.id) !== -1;
        var cls = 'q-chip' + (asked ? ' is-asked' : '') + (q.role === 'decoy' ? ' is-decoy' : '') +
          ((st.missReq && st.missReq.indexOf(q.id) !== -1) ? ' is-req-missing' : '');
        var tag = asked ? '✓ Đã hỏi' : (q.required ? 'Bắt buộc' : (q.role === 'decoy' ? 'Câu dẫn dắt' : 'Tùy chọn'));
        return '<button type="button" class="' + cls + '" data-action="id-ask" data-id="' + q.id + '" ' + ((!methodOk || asked) ? 'disabled' : '') + '>' +
          '<span>' + esc(q.label) + '</span><span class="qs">' + tag + '</span></button>';
      }).join('');
      var lastQ = st.lastAsk ? byId[st.lastAsk] : null;
      var ansHtml = '';
      if (lastQ) {
        var noteHtml = '';
        if (lastQ.role === 'decoy') noteHtml = '<div class="small muted">Người bệnh trả lời chưa rõ. Câu dẫn dắt dễ làm bạn gật đầu sai — hãy đối chiếu vòng đeo tay và hồ sơ.</div>';
        else if (lastQ.note && st.ageChoice) noteHtml = '<div class="small muted">' + esc(lastQ.note) + '</div>';
        ansHtml = '<div class="answer-box"><div class="ab-src">Lời bệnh nhân (hư cấu)</div>' +
          '<div class="ab-q">' + esc(lastQ.label) + '</div>' +
          '<div class="ab-a">“' + esc(lastQ.answer) + '”</div>' + noteHtml + '</div>';
      }

      // Tuổi âm 44
      var ageHtml = '';
      if (st.asked.indexOf('q-age') !== -1) {
        if (!ageChoice) {
          ageHtml = '<div class="trap-box"><div class="tb-title">' + esc(step.ageTrap.prompt) + '</div><div class="trap-choices">' +
            '<button type="button" class="btn btn-secondary btn-sm" data-action="id-age-accept">' + esc(step.ageTrap.wrongChoice.label) + '</button>' +
            step.ageTrap.fixChoices.map(function (fc) {
              return '<button type="button" class="btn btn-primary btn-sm" data-action="id-age-fix" data-id="' + esc(fc.id) + '">' + esc(fc.label) + '</button>';
            }).join('') + '</div></div>';
        } else if (ageChoice === 'accepted44' && y03 && y03.status === 'open') {
          ageHtml = U.flagCard(state, 'Y03', {
            message: step.ageTrap.yellowRule.message,
            note: 'Cơ hội sửa (1 lần): hỏi lại năm sinh hoặc tuổi dương lịch. Bỏ qua → giữ cờ tới cuối màn.',
            actionsHtml: step.ageTrap.fixChoices.map(function (fc) {
              return '<button type="button" class="btn btn-primary btn-sm" data-action="id-age-fix" data-id="' + esc(fc.id) + '">' + esc(fc.label) + '</button>';
            }).join('') + '<button type="button" class="btn btn-ghost btn-sm" data-action="id-age-skip">' + esc(step.ageTrap.yellowRule.skipLabel) + '</button>'
          });
        } else if (ageChoice === 'fixed') {
          ageHtml = '<div class="inline-msg is-ok">✓ ' + esc(step.ageTrap.yellowRule.resolvedText) + ' ' + esc(st.ageFixAnswer || 'Năm sinh 1984 (tuổi dương 42)') +
            ' — khớp vòng đeo tay và hồ sơ.' + (y03 ? ' Cờ vàng Y03 đã sửa: −1 điểm.' : '') + '</div>';
        }
      }

      // C. Vòng đeo tay + yêu cầu + xác nhận
      var wb = step.wristband;
      var wbHtml = '<div class="wristband">' +
        '<div class="wb-brand">' + esc(wb.label) + ' · hư cấu</div>' +
        '<div class="wb-fields">' +
          '<div><span>Họ tên</span><b>' + esc(wb.fields.hoTen) + '</b></div>' +
          '<div><span>Ngày sinh</span><b>' + esc(wb.fields.ngaySinh) + '</b></div>' +
          '<div><span>Giới tính</span><b>' + esc(wb.fields.gioiTinh) + '</b></div>' +
          '<div><span>Số ID</span><b>' + esc(wb.fields.soID) + '</b></div>' +
        '</div>' +
        '<div class="wb-line">' + esc(wb.text) + '</div>' +
      '</div>';
      var reqHtml = reqQs.map(function (q) {
        var asked = st.asked.indexOf(q.id) !== -1;
        return '<li class="check-item' + (asked ? ' is-done' : '') + '"><span class="ci-dot">' + (asked ? '✓' : '') + '</span><span>Hỏi trực tiếp: ' + esc(q.infoKey === 'name' ? 'họ tên' : q.infoKey === 'birthYear' ? 'năm sinh' : q.infoKey === 'address' ? 'địa chỉ' : 'nghề nghiệp') + '</span></li>';
      }).join('') +
        '<li class="check-item' + (st.wbChecked ? ' is-done' : '') + '"><span class="ci-dot">' + (st.wbChecked ? '✓' : '') + '</span><span>Đối chiếu vòng đeo tay</span></li>';

      var allReqAsked = reqQs.every(function (q) { return st.asked.indexOf(q.id) !== -1; });
      var wbBtn = st.wbChecked
        ? '<div class="inline-msg is-ok">✓ ' + esc(st.wbMsg || wb.matchNote) + '</div>'
        : '<button type="button" class="btn btn-secondary btn-block" data-action="id-wb-check" ' + (allReqAsked && methodOk ? '' : 'disabled') + '>Đối chiếu vòng đeo tay với thông tin vừa hỏi</button>';

      var confirmHtml = '';
      if (methodOk) {
        var optsHtml = '';
        step.confirmOptions.forEach(function (opt, idx) {
          if (opt.onlyIfDecoy && st.asked.indexOf('q-decoy') === -1) return;
          optsHtml += '<button type="button" class="opt-btn" data-action="id-confirm" data-idx="' + idx + '">' + esc(opt.label) + '</button>';
        });
        confirmHtml = '<div class="stack" style="gap:8px">' +
          '<div class="eyebrow">' + esc(step.confirmPrompt) + '</div>' +
          '<div class="confirm-opts">' + optsHtml + '</div>' +
        '</div>';
      } else {
        confirmHtml = '<p class="small muted">Chọn cách bắt đầu ở mục A để tiếp tục.</p>';
      }

      var html = '<div class="two-col">' +
        '<div class="stack">' +
          '<div class="sheet stack">' +
            '<div class="panel-title"><span class="num">A</span>Bạn bắt đầu định danh như thế nào?</div>' +
            '<div class="method-row">' + methodHtml + '</div>' +
          '</div>' +
          '<div class="sheet stack">' +
            '<div class="panel-title"><span class="num">B</span>Hỏi trực tiếp người bệnh (ông B tỉnh táo)</div>' +
            '<div class="q-grid">' + qHtml + '</div>' +
            (methodOk ? '' : '<p class="small muted">Cần chọn “Hỏi trực tiếp người bệnh” trước khi hỏi.</p>') +
            ansHtml + ageHtml +
          '</div>' +
        '</div>' +
        '<div class="sheet stack">' +
          '<div class="panel-title"><span class="num">C</span>Đối chiếu vòng đeo tay & xác nhận</div>' +
          wbHtml +
          '<ul class="check-list">' + reqHtml + '</ul>' +
          wbBtn +
          (st.confirmMsg ? '<div class="inline-msg is-warn" role="status" aria-live="polite">⚠ ' + esc(st.confirmMsg) + '</div>' : '') +
          confirmHtml +
        '</div>' +
      '</div>';
      return MG.rhythm(html, {
        guideTag: 'Định danh người bệnh',
        guide: 'Hỏi trực tiếp ông B 4 thông tin bắt buộc, đối chiếu vòng đeo tay rồi chọn kết luận đúng ở mục C.',
        feedback: st.fb,
        remember: 'Người bệnh tỉnh táo → hỏi trực tiếp; hỏi năm sinh thay vì suy từ tuổi âm.',
        hint: step.hint
      });
    },
    action: function (action, el, ctx) {
      var step = ctx.step, state = ctx.state;
      var st = ctx.api.stepState('P1-03');
      st.asked = st.asked || [];

      if (action === 'id-method') {
        if (st.method === 'ask-patient') return true;
        var id = el.getAttribute('data-id');
        var m = null;
        step.methods.forEach(function (x) { if (x.id === id) m = x; });
        if (!m) return true;
        if (m.role === 'correct') {
          st.method = 'ask-patient'; st.confirmMsg = null;
          ctx.api.refresh();
        } else {
          st.method = id;
          var flag = E.findFlag(state, 'R02') || ctx.api.issueRed('R02', { message: step.redMessages.R02 });
          ctx.api.refresh();
          ctx.api.showRed(flag);
        }
        return true;
      }

      if (action === 'id-ask') {
        if (st.method !== 'ask-patient') return true;
        var qid = el.getAttribute('data-id');
        if (st.asked.indexOf(qid) === -1) st.asked.push(qid);
        st.lastAsk = qid;
        if (st.missReq) {
          st.missReq = st.missReq.filter(function (x) { return x !== qid; });
          if (st.confirmMsg && st.confirmMsg.indexOf(step.messages.needQuestions) === 0) {
            st.confirmMsg = st.missReq.length
              ? step.messages.needQuestions + ' ' + step.questions.filter(function (q) { return st.missReq.indexOf(q.id) !== -1; }).map(function (q) { return q.label; }).join(', ')
              : null;
          }
        }
        ctx.api.refresh();
        return true;
      }

      if (action === 'id-age-accept') {
        if (st.ageChoice) return true;
        st.ageChoice = 'accepted44';
        ctx.api.issueYellow('Y03');
        ctx.api.refresh();
        U.toast('Cờ vàng Y03: chỉ hỏi tuổi và chấp nhận tuổi âm 44 — bạn có 1 cơ hội sửa.', 'warn');
        return true;
      }

      if (action === 'id-age-fix') {
        if (!st.ageChoice) return true;
        var fid = el.getAttribute('data-id');
        var fc = null;
        step.ageTrap.fixChoices.forEach(function (x) { if (x.id === fid) fc = x; });
        var y = E.findFlag(state, 'Y03');
        if (y && y.status !== 'open') return true;
        st.ageChoice = 'fixed';
        st.ageFixAnswer = (fc ? fc.label + ': ' + fc.answer : 'Năm sinh 1984 (tuổi dương 42)');
        if (y && y.status === 'open') {
          ctx.api.resolveYellow('Y03', fid);
          U.toast('Đã sửa cờ vàng Y03 (−1 điểm).', 'warn');
        }
        ctx.api.refresh();
        return true;
      }

      if (action === 'id-age-skip') {
        var y2 = E.findFlag(state, 'Y03');
        if (!y2 || y2.status !== 'open') return true;
        st.ageChoice = 'kept';
        ctx.api.keepYellow('Y03', 'skip');
        U.toast('Giữ cờ vàng Y03 tới cuối màn (−1 điểm).', 'warn');
        ctx.api.complete();
        return true;
      }

      if (action === 'id-wb-check') {
        if (st.method !== 'ask-patient') return true;
        var miss = step.questions.filter(function (q) { return q.required && st.asked.indexOf(q.id) === -1; });
        if (miss.length) {
          st.confirmMsg = step.messages.needQuestions + ' ' + miss.map(function (q) { return q.label; }).join(', ');
          ctx.api.refresh();
          return true;
        }
        st.wbChecked = true;
        st.wbMsg = step.wristband.matchNote;
        st.confirmMsg = null;
        st.fb = { kind: 'ok', text: 'Đã đối chiếu vòng đeo tay — chọn kết luận đúng ở mục C.' };
        ctx.api.refresh();
        return true;
      }

      if (action === 'id-confirm') {
        var idx = Number(el.getAttribute('data-idx'));
        var opt = step.confirmOptions[idx];
        if (!opt) return true;
        if (!opt.correct) {
          var flagC = E.findFlag(state, 'R01') || ctx.api.issueRed('R01', { message: step.redMessages.R01 });
          st.confirmMsg = null;
          ctx.api.refresh();
          ctx.api.showRed(flagC);
          return true;
        }
        var y3 = E.findFlag(state, 'Y03');
        if (y3 && y3.status === 'open') {
          st.confirmMsg = step.messages.needAgeChoice;
          ctx.api.refresh();
          return true;
        }
        var missReq = step.questions.filter(function (q) { return q.required && st.asked.indexOf(q.id) === -1; });
        st.missReq = missReq.map(function (q) { return q.id; });
        if (missReq.length) {
          st.confirmMsg = step.messages.needQuestions + ' ' + missReq.map(function (q) { return q.label; }).join(', ');
          ctx.api.refresh();
          return true;
        }
        if (!st.wbChecked) {
          st.confirmMsg = step.messages.needWristband;
          ctx.api.refresh();
          return true;
        }
        st.confirmMsg = null;
        ctx.api.complete('Đã định danh đúng người bệnh: Trịnh Văn B · 1984 · BN-0003 ✓');
        return true;
      }
      return false;
    }
  };

  // =====================================================================
  // BƯỚC 4 – P1-04 · Đối chiếu hồ sơ – phiếu truyền máu – y lệnh
  // =====================================================================
  function p1_04Specs(step) {
    var sc = step.sheetCheck, oc = step.orderCheck;
    return {
      sheet: {
        left: sc.fields.map(function (f) { return { id: f.id, label: f.label + ' — ' + f.chart, plain: f.label }; }),
        right: sc.fields.map(function (f) { return { id: f.id, label: f.sheet }; }),
        shuffle: true, shuffleSeed: 11,
        leftLabel: 'Hồ sơ bệnh án', rightLabel: 'Phiếu truyền máu'
      },
      ord: {
        items: oc.items.map(function (it) { return { id: it.id, label: it.label, desc: it.value }; }),
        zones: oc.verdicts.map(function (vd) { return { id: vd, label: vd, tone: vd === 'Đúng' ? 'ok' : 'info' }; })
      }
    };
  }
  function p1_04Label(list, id) {
    var out = id;
    (list || []).forEach(function (x) {
      if (x.id === id) out = x.plain || x.label || id;
    });
    return out;
  }

  S['P1-04'] = {
    render: function (ctx) {
      var step = ctx.step;
      var st = ctx.api.stepState('P1-04');
      var specs = p1_04Specs(step);
      var sc = step.sheetCheck, oc = step.orderCheck;
      var links = MG.comp(st, 'sheet').links || {};
      var zones = MG.comp(st, 'ord').zone || {};
      var sheetDone = sc.fields.filter(function (f) { return links[f.id] === f.id; }).length;
      var orderDone = oc.items.filter(function (it) { return !!zones[it.id]; }).length;

      var html = '<div class="two-col is-even">' +
        '<div class="sheet stack">' +
          '<div class="panel-title"><span class="num">A</span>' + esc(sc.title.replace(/^A\.\s*/, '')) + '</div>' +
          MG.match(st, 'sheet', specs.sheet) +
        '</div>' +
        '<div class="sheet stack">' +
          '<div class="panel-title"><span class="num">B</span>' + esc(oc.title.replace(/^B\.\s*/, '')) + '</div>' +
          '<p class="panel-sub">' + esc(oc.prompt) + '</p>' +
          MG.sort(st, 'ord', specs.ord) +
          '<div class="wb-line">' + esc(oc.doctorLine) + '</div>' +
        '</div>' +
      '</div>' +
      '<div class="submit-bar">' +
        '<div class="sb-status">Đã đối chiếu phiếu truyền máu: <b>' + sheetDone + '/' + sc.fields.length + '</b> trường · Đã kiểm tra y lệnh: <b>' + orderDone + '/' + oc.items.length + '</b> mục</div>' +
        '<button type="button" class="btn btn-primary" data-action="doc-submit">' + esc(step.labels.submit) + ' →</button>' +
      '</div>';
      return MG.rhythm(html, {
        guideTag: 'Đối chiếu hồ sơ',
        guide: 'Ghép từng trường giữa “Hồ sơ bệnh án” và “Phiếu truyền máu”, rồi xếp từng y lệnh vào vùng “Đúng” hoặc “Sai”.',
        feedback: st.fb,
        remember: 'Phải đối chiếu đủ 6 trường phiếu truyền máu (R03) và kiểm tra đúng/sai 4 y lệnh (R04).',
        hint: step.hint
      });
    },
    action: function (action, el, ctx) {
      var step = ctx.step;
      var st = ctx.api.stepState('P1-04');
      var specs = p1_04Specs(step);
      var r = MG.action(action, el, ctx, st, { sheet: specs.sheet, ord: specs.ord });
      if (r) {
        if (r.kind === 'match') {
          if (r.op === 'select') {
            st.fb = r.left
              ? { kind: 'info', text: 'Đã chọn “' + p1_04Label(specs.sheet.left, r.left) + '” — chạm ô tương ứng ở cột “Phiếu truyền máu”.' }
              : { kind: 'info', text: 'Đã bỏ chọn.' };
          } else if (r.op === 'need-left') {
            st.fb = { kind: 'warn', text: 'Hãy chọn một ô ở cột “Hồ sơ bệnh án” trước.' };
          } else if (r.op === 'link') {
            st.fb = { kind: 'info', text: 'Đã ghép: ' + p1_04Label(specs.sheet.left, r.left) + ' ↔ ' + p1_04Label(specs.sheet.right, r.right) + '.' };
          } else if (r.op === 'unlink') {
            st.fb = { kind: 'info', text: 'Đã bỏ ghép: ' + p1_04Label(specs.sheet.left, r.left) + '.' };
          }
        } else if (r.kind === 'sort') {
          if (r.op === 'select') {
            st.fb = r.comp && r.comp.sel === r.item
              ? { kind: 'info', text: 'Đã chọn thẻ “' + p1_04Label(specs.ord.items, r.item) + '” — chạm vào vùng “Đúng” hoặc “Sai”.' }
              : { kind: 'info', text: 'Đã bỏ chọn thẻ.' };
          } else if (r.op === 'need-item') {
            st.fb = { kind: 'warn', text: 'Chọn một thẻ y lệnh ở trên trước rồi chạm vùng “Đúng” hoặc “Sai”.' };
          } else if (r.op === 'place') {
            st.fb = { kind: 'info', text: 'Đã xếp “' + p1_04Label(specs.ord.items, r.item) + '” vào vùng “' + r.zone + '”.' };
          } else if (r.op === 'remove') {
            st.fb = { kind: 'info', text: 'Đã bỏ “' + p1_04Label(specs.ord.items, r.item) + '” khỏi vùng “' + (r.zone || '') + '”.' };
          }
        }
        ctx.api.refresh();
        return true;
      }
      if (action === 'doc-submit') {
        var sc = step.sheetCheck, oc = step.orderCheck;
        var links = MG.comp(st, 'sheet').links || {};
        var zones = MG.comp(st, 'ord').zone || {};
        var badSheet = sc.fields.filter(function (f) { return links[f.id] !== f.id; });
        var missingOrd = oc.items.filter(function (it) { return !zones[it.id]; });
        var wrongOrd = oc.items.filter(function (it) { return zones[it.id] && zones[it.id] !== it.correctVerdict; });
        var flags = [];
        if (badSheet.length) {
          flags.push(ctx.api.issueRed('R03', {
            message: step.redRules.R03,
            extra: 'Chưa đối chiếu: ' + badSheet.map(function (f) { return f.label; }).join(', ') + '.'
          }));
        }
        if (missingOrd.length || wrongOrd.length) {
          flags.push(ctx.api.issueRed('R04', {
            message: step.redRules.R04,
            extra: (missingOrd.length ? 'Chưa kiểm tra: ' + missingOrd.map(function (i) { return i.label; }).join(', ') + '. ' : '') +
              (wrongOrd.length ? 'Kết luận sai: ' + wrongOrd.map(function (i) { return i.label; }).join(', ') + '.' : '')
          }));
        }
        if (!flags.length) {
          ctx.api.complete('Đã đối chiếu phiếu truyền máu và kiểm tra y lệnh ✓');
          return true;
        }
        ctx.api.refresh();
        ctx.api.showRedSequence(flags.map(function (f) { return f.id; }), function () { ctx.api.complete(); });
        return true;
      }
      return false;
    }
  };
})();
