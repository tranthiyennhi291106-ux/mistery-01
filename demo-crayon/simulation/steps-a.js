/* NPSim – steps-a.js: Chặng 1, bước 1–4 (Vệ sinh tay · AIDET · Định danh · Đối chiếu hồ sơ) */
(function () {
  'use strict';
  var U = window.NPSimUI;
  var E = window.NPSimEngine;
  var S = window.NPSimSteps = window.NPSimSteps || {};
  var esc = U.esc;

  // =====================================================================
  // BƯỚC 1 – P1-01 · Vệ sinh tay trước khi giao tiếp
  // =====================================================================
  S['P1-01'] = {
    render: function (ctx) {
      var step = ctx.step, state = ctx.state;
      var st = ctx.api.stepState('P1-01');
      var f = E.findFlag(state, 'Y01');
      var locked = !!(f && f.status === 'open');
      var flagHtml = locked ? U.flagCard(state, 'Y01', {
        note: 'Cơ hội sửa (1 lần): rửa tay xong mới quay lại giao tiếp với người bệnh. Bỏ qua → giữ cờ tới cuối màn.',
        actionsHtml: '<button type="button" class="btn btn-primary btn-sm" data-action="hygiene-fix">Đi rửa tay ngay</button>' +
          '<button type="button" class="btn btn-ghost btn-sm" data-action="hygiene-skip">Tiếp tục không rửa tay</button>'
      }) : '';
      var cards =
        '<div class="choice-grid">' +
          '<button type="button" class="choice-card' + (st.choice === 'correct' ? ' is-chosen' : '') + '" data-action="hygiene" data-choice="correct" ' + (locked || st.choice === 'correct' ? 'disabled' : '') + '>' +
            '<span class="cc-icon">' + U.icon('droplet') + '</span>' +
            '<span class="cc-title">' + esc(step.labels.correct) + '</span>' +
            '<span class="cc-desc">Rửa tay bằng xà phòng và nước (6 bước) hoặc dung dịch sát khuẩn tay nhanh trước khi giao tiếp với người bệnh.</span>' +
          '</button>' +
          '<button type="button" class="choice-card is-alt' + (st.choice === 'trap' ? ' is-wrong' : '') + '" data-action="hygiene" data-choice="trap" ' + (locked || st.choice === 'correct' ? 'disabled' : '') + '>' +
            '<span class="cc-icon">' + U.icon('chat') + '</span>' +
            '<span class="cc-title">' + esc(step.labels.trap) + '</span>' +
            '<span class="cc-desc">Chào hỏi, giới thiệu bản thân và thông báo việc sắp làm theo AIDET.</span>' +
          '</button>' +
        '</div>';
      return '<div class="sheet single-panel stack">' +
        '<div class="stack" style="gap:6px">' +
          '<div class="eyebrow">Tình huống · Phòng D.401</div>' +
          '<p>Bạn bước vào phòng. Ông <b>Trịnh Văn B</b> đang tỉnh táo, chờ truyền máu.</p>' +
          '<p><b>Bạn làm gì đầu tiên trước khi giao tiếp với người bệnh?</b></p>' +
        '</div>' +
        cards + flagHtml +
        '<details class="first-hint"><summary>Gợi ý của bước</summary><p>' + esc(step.hint) + '</p></details>' +
      '</div>';
    },
    action: function (action, el, ctx) {
      var st = ctx.api.stepState('P1-01');
      if (action === 'hygiene') {
        if (E.findFlag(ctx.state, 'Y01') || st.choice === 'correct') return true;
        var ch = el.getAttribute('data-choice');
        if (ch === 'correct') {
          st.choice = 'correct';
          ctx.api.complete('Đã vệ sinh tay trước khi giao tiếp ✓');
        } else {
          st.choice = 'trap';
          ctx.api.issueYellow('Y01');
          ctx.api.refresh();
          U.toast('Cờ vàng Y01: chưa vệ sinh tay trước khi giao tiếp — bạn có 1 cơ hội sửa.', 'warn');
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
      return '<div class="two-col">' +
        '<div class="aidet-grid">' + cards + '</div>' +
        '<div class="sheet stack">' +
          '<div class="panel-title"><span class="num">AIDET</span>Tiến độ 5 thành tố</div>' +
          '<ul class="check-list">' + progress + '</ul>' +
          (st.softMsg ? '<div class="inline-msg is-warn">⚠ ' + esc(st.softMsg) + '</div>' : '') +
          flagHtml +
          '<button type="button" class="btn btn-primary btn-block" data-action="aidet-finish" ' + (disableFinish ? 'disabled' : '') + '>Hoàn tất AIDET</button>' +
          '<p class="small muted">Thứ tự tự do. Thiếu D (thời gian) hoặc E (giải thích) → cờ vàng Y02, được nói bổ sung 1 lần. Thiếu A, I hoặc T → chỉ nhắc làm lại, chưa qua bước.</p>' +
        '</div>' +
      '</div>';
    },
    action: function (action, el, ctx) {
      var step = ctx.step, st = ctx.api.stepState('P1-02');
      st.said = st.said || []; st.order = st.order || [];
      if (action === 'aidet-say') {
        var id = el.getAttribute('data-id');
        if (st.said.indexOf(id) !== -1) return true;
        st.said.push(id); st.order.push(id); st.softMsg = null;
        var y = E.findFlag(ctx.state, 'Y02');
        if (y && y.status === 'open') {
          var stillMissing = step.rules.requiredForFlag.filter(function (k) { return st.said.indexOf(k) === -1; });
          if (stillMissing.length === 0) {
            ctx.api.resolveYellow('Y02', 'say-missing');
            U.toast('Đã sửa cờ vàng Y02 (−1 điểm). Bấm “Hoàn tất AIDET”.', 'warn');
          }
          ctx.api.refresh();
          return true;
        }
        var all = step.rules.requiredForPass.every(function (k) { return st.said.indexOf(k) !== -1; });
        if (all && (!y || y.status !== 'open')) {
          ctx.api.complete('Đã nói đủ 5 thành tố AIDET ✓');
        } else {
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

      return '<div class="two-col">' +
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
          (st.confirmMsg ? '<div class="inline-msg is-warn">⚠ ' + esc(st.confirmMsg) + '</div>' : '') +
          confirmHtml +
        '</div>' +
      '</div>';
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
  S['P1-04'] = {
    render: function (ctx) {
      var step = ctx.step;
      var st = ctx.api.stepState('P1-04');
      st.sheet = st.sheet || {}; st.order = st.order || {};
      var sc = step.sheetCheck, oc = step.orderCheck;
      var sheetDone = sc.fields.filter(function (f) { return st.sheet[f.id]; }).length;
      var orderDone = oc.items.filter(function (i) { return st.order[i.id]; }).length;

      var rows = sc.fields.map(function (f) {
        var done = !!st.sheet[f.id];
        var status = done
          ? '<span class="cr-mark">✓ Khớp</span>'
          : '<button type="button" class="btn btn-secondary btn-sm" data-action="doc-sheet" data-id="' + f.id + '">Đối chiếu</button>';
        return '<tr class="' + (done ? 'is-done' : '') + '">' +
          '<td class="dt-label">' + esc(f.label) + '</td>' +
          '<td class="dt-val">' + esc(f.chart) + '</td>' +
          '<td class="dt-val">' + esc(f.sheet) + '</td>' +
          '<td style="text-align:right;white-space:nowrap">' + status + '</td></tr>';
      }).join('');

      var items = oc.items.map(function (it) {
        var v = st.order[it.id];
        var btns = oc.verdicts.map(function (vd) {
          return '<button type="button" class="verdict-btn' + (v === vd ? ' is-on' : '') + '" data-action="doc-verdict" data-id="' + it.id + '" data-val="' + esc(vd) + '">' + esc(vd) + '</button>';
        }).join('');
        return '<div class="ord-item"><div><div class="oi-label">' + esc(it.label) + '</div><div class="oi-val">' + esc(it.value) + '</div></div>' +
          '<div class="verdict-group" role="group" aria-label="' + esc(it.label) + '">' + btns + '</div></div>';
      }).join('');

      return '<div class="two-col is-even">' +
        '<div class="sheet">' +
          '<div class="panel-title"><span class="num">A</span>' + esc(sc.title.replace(/^A\.\s*/, '')) + '</div>' +
          '<table class="doc-table"><thead><tr><th>Nội dung</th><th>Hồ sơ bệnh án</th><th>Phiếu truyền máu</th><th></th></tr></thead>' +
          '<tbody>' + rows + '</tbody></table>' +
        '</div>' +
        '<div class="sheet">' +
          '<div class="panel-title"><span class="num">B</span>' + esc(oc.title.replace(/^B\.\s*/, '')) + '</div>' +
          '<p class="panel-sub">' + esc(oc.prompt) + '</p>' +
          '<div class="ord-list">' + items + '</div>' +
          '<div class="wb-line" style="margin-top:12px">' + esc(oc.doctorLine) + '</div>' +
        '</div>' +
      '</div>' +
      '<div class="submit-bar">' +
        '<div class="sb-status">Đã đối chiếu phiếu truyền máu: <b>' + sheetDone + '/' + sc.fields.length + '</b> trường · Đã kiểm tra y lệnh: <b>' + orderDone + '/' + oc.items.length + '</b> mục</div>' +
        '<button type="button" class="btn btn-primary" data-action="doc-submit">' + esc(step.labels.submit) + ' →</button>' +
      '</div>';
    },
    action: function (action, el, ctx) {
      var step = ctx.step;
      var st = ctx.api.stepState('P1-04');
      st.sheet = st.sheet || {}; st.order = st.order || {};

      if (action === 'doc-sheet') {
        st.sheet[el.getAttribute('data-id')] = true;
        ctx.api.refresh();
        return true;
      }
      if (action === 'doc-verdict') {
        st.order[el.getAttribute('data-id')] = el.getAttribute('data-val');
        ctx.api.refresh();
        return true;
      }
      if (action === 'doc-submit') {
        var sc = step.sheetCheck, oc = step.orderCheck;
        var missingSheet = sc.fields.filter(function (f) { return !st.sheet[f.id]; });
        var missingOrd = oc.items.filter(function (it) { return !st.order[it.id]; });
        var wrongOrd = oc.items.filter(function (it) { return st.order[it.id] && st.order[it.id] !== it.correctVerdict; });
        var flags = [];
        if (missingSheet.length) flags.push(ctx.api.issueRed('R03', { message: step.redRules.R03 }));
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
