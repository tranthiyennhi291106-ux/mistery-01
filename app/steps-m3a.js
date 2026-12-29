/* NPSim – steps-m3a.js: Chặng 4 – Kỹ thuật truyền máu (T01–T12)
   Thứ tự thao tác, ngưỡng và mức cờ là [ĐX] – chờ Gói 3 xác nhận.
   Cờ vàng: −1 điểm, được sửa 1 lần (sai lần nữa/bỏ qua → giữ cờ tới cuối màn).
   Cờ đỏ: 0 điểm, cảnh báo lỗi cụ thể, không sửa, cuối màn RỚT. */
(function () {
  'use strict';
  var U = window.NPSimUI;
  var E = window.NPSimEngine;
  var S = window.NPSimSteps = window.NPSimSteps || {};
  var MG = window.MG;
  var esc = U.esc;

  // ------------------------------------------------------------------ tiện ích
  function flagOf(state, id) { return E.findFlag(state, id); }
  function isOpen(state, id) { var f = flagOf(state, id); return !!(f && f.status === 'open'); }

  /** Thẻ cờ vàng: đang mở → có nút bỏ qua; đã xử lý → chỉ hiển thị. */
  function yellowCard(state, step, flagId, opts) {
    opts = opts || {};
    var f = flagOf(state, flagId);
    if (!f) return '';
    if (f.status === 'open') {
      return U.flagCard(state, flagId, {
        message: opts.message || step.feedbackWrong,
        note: opts.note || 'Cơ hội sửa (1 lần): làm lại đúng thao tác. Sai lần nữa hoặc bỏ qua → giữ cờ vàng tới cuối màn (−1 điểm).',
        actionsHtml: opts.skipAction
          ? '<button type="button" class="btn btn-ghost btn-sm" data-action="' + opts.skipAction + '">' + esc(opts.skipLabel || step.skipLabel || 'Bỏ qua – giữ cờ') + '</button>'
          : ''
      });
    }
    return U.flagCard(state, flagId, { note: 'Cờ vàng đã ghi nhận – mỗi cờ vàng trừ 1 điểm.' });
  }

  /**
   * Cổng xử lý cờ vàng cho bước "chọn/ghi rồi kiểm tra":
   * ok=true → nếu cờ đang mở thì sửa cờ rồi hoàn tất bước (hoặc gọi opts.onPass).
   * ok=false → lần đầu: mở cờ và ở lại bước; cờ đang mở: giữ cờ và hoàn tất bước.
   */
  function yellowGate(ctx, flagId, ok, opts) {
    opts = opts || {};
    var step = ctx.step, state = ctx.state;
    var f = flagOf(state, flagId);
    if (ok) {
      if (f && f.status === 'open') {
        ctx.api.resolveYellow(flagId, opts.via || 'fixed');
        U.toast('Đã sửa cờ vàng ' + flagId + ' (−1 điểm).', 'warn');
      }
      if (typeof opts.onPass === 'function') opts.onPass();
      else ctx.api.complete(opts.doneMsg !== undefined ? opts.doneMsg : step.feedbackDone);
      return true;
    }
    if (!f) {
      ctx.api.issueYellow(flagId);
      ctx.api.refresh();
      U.toast('Cờ vàng ' + flagId + ': ' + (opts.openToast || 'chưa đúng') + ' — bạn có 1 cơ hội sửa.', 'warn');
      return true;
    }
    if (f.status === 'open') {
      ctx.api.keepYellow(flagId, 'retry-failed');
      U.toast('Vẫn chưa đúng — giữ cờ vàng ' + flagId + ' tới cuối màn (−1 điểm).', 'warn');
      ctx.api.complete();
    }
    return true;
  }

  function yellowSkip(ctx, flagId, via) {
    var f = flagOf(ctx.state, flagId);
    if (f && f.status === 'open') {
      ctx.api.keepYellow(flagId, via || 'skip');
      U.toast('Giữ cờ vàng ' + flagId + ' tới cuối màn (−1 điểm).', 'warn');
      ctx.api.complete();
    }
    return true;
  }

  // =====================================================================
  // T01 · Kiểm tra lần 3 tại giường (định danh + giải thích) – R09
  // =====================================================================
  function t01Spec(step) {
    var decoy = (step.decoys || [])[0];
    var items = step.actions.map(function (a) {
      return {
        id: a.id,
        label: a.label,
        desc: a.answer ? 'Ông B: “' + a.answer + '”' : (a.required ? '' : 'Mở đầu – tạo tin cậy với người bệnh')
      };
    });
    if (decoy) items.push({ id: decoy.id, label: decoy.label, desc: 'Câu hỏi dạng “… phải không ạ?”' });
    return {
      items: items,
      zones: [
        { id: 'req', label: 'Bắt buộc', tone: 'ok' },
        { id: 'should', label: 'Nên làm', tone: 'info' },
        { id: 'never', label: 'Không làm', tone: 'neutral' }
      ]
    };
  }

  S['T01'] = {
    render: function (ctx) {
      var step = ctx.step, state = ctx.state;
      var st = ctx.api.stepState('T01');
      var spec = t01Spec(step);
      var zone = MG.comp(st, 'id3').zone || {};
      var placedCount = Object.keys(zone).length;
      var f = flagOf(state, 'R09');
      var flagHtml = f ? U.flagCard(state, 'R09', { note: 'Cờ đỏ đã ghi nhận – không trừ điểm nhưng cuối màn RỚT.' }) : '';
      var html = '<div class="two-col">' +
        '<div class="sheet stack">' +
          '<div class="eyebrow">Kiểm tra lần 3 tại giường · trước khi bắt đầu truyền</div>' +
          '<h2 class="sim-q">' + esc(step.goal) + '</h2>' +
          MG.sort(st, 'id3', {
            items: spec.items, zones: spec.zones,
            poolLabel: 'Các việc cần phân loại khi kiểm tra lần 3',
            poolDone: 'Đã xếp hết các thẻ việc – bấm xác nhận kiểm tra lần 3.'
          }) +
          flagHtml +
          '<div class="row between wrap">' +
            '<span class="small muted">Đã xếp <b>' + placedCount + '/' + spec.items.length + '</b> thẻ</span>' +
            '<button type="button" class="btn btn-primary" data-action="id3-submit">' + esc(step.submitLabel) + ' →</button>' +
          '</div>' +
        '</div>' +
        '<div class="sim-panel">' +
          '<div class="sim-eyebrow">Vì sao kiểm tra lần 3?</div>' +
          '<ul class="plain-list">' +
            '<li>Lần 1: khi nhận y lệnh · Lần 2: khi chuẩn bị túi máu · <b>Lần 3: tại giường trước khi truyền</b>.</li>' +
            '<li>Hỏi <b>câu hỏi mở</b> (họ tên, năm sinh, địa chỉ, nghề nghiệp) – tránh câu dẫn dắt.</li>' +
            '<li>Đối chiếu vòng đeo tay + giải thích việc sắp làm cho người bệnh yên tâm.</li>' +
          '</ul>' +
          '<div class="pending-chip">[ĐX] · CHỜ GÓI 3 (T1/T2)</div>' +
        '</div>' +
      '</div>';
      return MG.rhythm(html, {
        guideTag: 'Kiểm tra lần 3 tại giường',
        guide: 'Chọn từng thẻ việc ở khu chờ rồi chạm vào vùng phù hợp: Bắt buộc · Nên làm · Không làm.',
        feedback: st.fb,
        remember: 'Hỏi đủ 4 thông tin định danh bằng câu hỏi mở, đối chiếu vòng đeo tay và giải thích việc sắp làm trước khi truyền.',
        hint: step.hint
      });
    },
    action: function (action, el, ctx) {
      var step = ctx.step, state = ctx.state;
      var st = ctx.api.stepState('T01');
      var spec = t01Spec(step);
      var r = MG.action(action, el, ctx, st, { id3: spec });
      if (r) {
        if (r.kind === 'sort') {
          if (r.op === 'select') {
            st.fb = r.comp.sel === r.item
              ? { kind: 'info', text: 'Đã chọn thẻ — chạm vào vùng “Bắt buộc”, “Nên làm” hoặc “Không làm”.' }
              : { kind: 'info', text: 'Đã bỏ chọn thẻ.' };
          } else if (r.op === 'need-item') {
            st.fb = { kind: 'warn', text: 'Chọn một thẻ ở khu chờ trước rồi chạm vào vùng phân loại.' };
          } else if (r.op === 'place') {
            var decoy = (step.decoys || [])[0];
            if (decoy && r.item === decoy.id && r.zone !== 'never') {
              st.fb = { kind: 'warn', text: decoy.warn };
            } else {
              var z = null;
              spec.zones.forEach(function (x) { if (x.id === r.zone) z = x; });
              st.fb = { kind: 'info', text: 'Đã xếp thẻ vào vùng “' + (z ? z.label : r.zone) + '”.' };
            }
          } else if (r.op === 'remove') {
            st.fb = { kind: 'info', text: 'Đã bỏ thẻ khỏi vùng – thẻ trở về khu chờ.' };
          }
          ctx.api.refresh();
          return true;
        }
        return true;
      }
      if (action === 'id3-submit') {
        var zone = MG.comp(st, 'id3').zone || {};
        var zLabels = {};
        spec.zones.forEach(function (x) { zLabels[x.id] = x.label; });
        var req = step.actions.filter(function (a) { return a.required; });
        var greet = step.actions.filter(function (a) { return !a.required; })[0];
        var decoy2 = (step.decoys || [])[0];
        var issues = [];
        req.forEach(function (a) {
          if (!zone[a.id]) issues.push('chưa phân loại “' + a.label + '”');
          else if (zone[a.id] !== 'req') issues.push('“' + a.label + '” đang ở vùng “' + (zLabels[zone[a.id]] || zone[a.id]) + '” thay vì “Bắt buộc”');
        });
        if (greet && zone[greet.id] && zone[greet.id] !== 'should') issues.push('“' + greet.label + '” đang ở vùng “' + (zLabels[zone[greet.id]] || zone[greet.id]) + '” thay vì “Nên làm”');
        if (decoy2 && zone[decoy2.id] && zone[decoy2.id] !== 'never') issues.push('“' + decoy2.label + '” không nên dùng – cần ở vùng “Không làm”');
        if (!issues.length) {
          ctx.api.complete(step.feedbackDone);
          return true;
        }
        var extra = 'Chưa đúng: ' + issues.join('; ') + '.';
        var f = flagOf(state, 'R09');
        if (!f) f = ctx.api.issueRed('R09', { message: step.feedbackWrong, extra: extra });
        else f.extra = extra;
        ctx.api.refresh();
        ctx.api.showRed(f, {
          extraHtml: '<div class="small muted" style="margin-top:6px">Cần xếp đủ 6 việc bắt buộc vào “Bắt buộc”, lời chào vào “Nên làm” và tránh câu hỏi dẫn dắt.</div>',
          onClose: function () { ctx.api.complete(); }
        });
        return true;
      }
      return false;
    }
  };

  // =====================================================================
  // T02 · Xác nhận lại sinh hiệu baseline Chặng 2 – Y09
  // =====================================================================
  function t02Spec(ctx) {
    var b = (ctx.content.vitals && ctx.content.vitals.baseline) || {};
    return {
      base: {
        left: [
          { id: 'bp', label: 'Huyết áp' },
          { id: 'pulse', label: 'Mạch' },
          { id: 'temp', label: 'Nhiệt độ' }
        ],
        right: [
          { id: 'bp', label: (b.bloodPressure || '110/70') + ' mmHg' },
          { id: 'pulse', label: String(b.pulse != null ? b.pulse : 86) + ' lần/phút' },
          { id: 'temp', label: (b.temperatureText || '37,0') + ' °C' }
        ],
        leftLabel: 'Sinh hiệu',
        rightLabel: 'Giá trị baseline Chặng 2',
        shuffle: true, shuffleSeed: 23
      }
    };
  }
  function t02LinksOk(st) {
    var links = MG.comp(st, 'base').links || {};
    return links.bp === 'bp' && links.pulse === 'pulse' && links.temp === 'temp';
  }

  S['T02'] = {
    render: function (ctx) {
      var step = ctx.step, state = ctx.state;
      var st = ctx.api.stepState('T02');
      var v = state.vitals || {};
      var spec = t02Spec(ctx);
      var savedNote = v.saved
        ? '<div class="inline-msg is-ok">✓ Baseline đã lưu từ Chặng 2 (P2-05)' + (v.optionalVoid === 'assist' ? ' · đã hỗ trợ tiểu tiện' : '') + ' – dùng lại để so sánh ở T19.</div>'
        : '<div class="inline-msg is-info">Baseline Chặng 2 [ĐX]: HA 110/70 · mạch 86 · nhiệt 37,0 °C. (Bạn có thể xác nhận lại giá trị này.)</div>';
      var html = '<div class="two-col">' +
        '<div class="sheet stack">' +
          '<div class="eyebrow">Bước 2 · Trước khi bắt đầu truyền máu</div>' +
          '<h2 class="sim-q">' + esc(step.goal) + '</h2>' +
          MG.match(st, 'base', spec.base) +
          savedNote +
          '<div class="t2-actions">' +
            '<button type="button" class="t2-btn' + (st.confirmed ? ' is-done' : '') + '" data-action="t2-confirm" aria-pressed="' + !!st.confirmed + '">' +
              '<span class="t2-ico">' + U.icon('shield') + '</span><b>' + esc(step.confirmLabel) + '</b><span>' + (st.confirmed ? '✓ Đã xác nhận' : 'Ghép đủ 3 cặp rồi bấm để xác nhận') + '</span></button>' +
            '<button type="button" class="t2-btn' + (st.optional ? ' is-done' : '') + '" data-action="t2-optional" aria-pressed="' + !!st.optional + '">' +
              '<span class="t2-ico">' + U.icon('hands') + '</span><b>' + esc(step.optionalLabel) + '</b><span>' + (st.optional ? '✓ Đã hỏi & hỗ trợ' : 'Tùy chọn – “nếu được”') + '</span></button>' +
          '</div>' +
          '<div class="t2-decoy-row">' +
            '<button type="button" class="btn btn-ghost btn-sm" data-action="t2-remeasure">' + esc(step.decoyLabel) + '</button>' +
          '</div>' +
          yellowCard(state, step, 'Y09', { skipAction: 't2-skip' }) +
          '<div class="row wrap">' +
            '<button type="button" class="btn btn-primary" data-action="t2-submit">' + esc(step.submitLabel) + ' →</button>' +
          '</div>' +
        '</div>' +
        '<div class="sim-panel">' +
          '<div class="sim-eyebrow">Nguyên tắc [ĐX]</div>' +
          '<ul class="plain-list">' +
            '<li>Đo sinh hiệu 1 lần ở Chặng 2 và lưu baseline.</li>' +
            '<li>T02 chỉ <b>xác nhận lại</b> baseline, không đo lại 3 lần (Q7 [ĐX]).</li>' +
            '<li>Hỏi tiểu tiện “nếu được” – không trừ điểm nếu bỏ qua.</li>' +
            '<li>Không xác nhận baseline trước khi truyền → cờ vàng <b>Y09</b> (−1 điểm).</li>' +
          '</ul>' +
          '<div class="pending-chip">BASELINE [ĐX] · CHỜ GÓI 2</div>' +
        '</div>' +
      '</div>';
      return MG.rhythm(html, {
        guideTag: 'Bước 2 · Sinh hiệu baseline',
        guide: 'Ghép mỗi sinh hiệu ở cột trái với giá trị baseline Chặng 2 ở cột phải, bấm “' + step.confirmLabel + '”, rồi bấm “' + step.submitLabel + '”.',
        feedback: st.fb,
        remember: 'Đã có baseline từ Chặng 2 [ĐX]: chỉ xác nhận lại, không đo lại 3 lần; hỏi tiểu tiện “nếu được”.',
        hint: step.hint
      });
    },
    action: function (action, el, ctx) {
      var step = ctx.step, state = ctx.state;
      var st = ctx.api.stepState('T02');
      var spec = t02Spec(ctx);
      var r = MG.action(action, el, ctx, st, spec);
      if (r) {
        if (r.kind === 'match') {
          var lLabel = r.item || r.left, rLabel = null;
          spec.base.left.forEach(function (x) { if (x.id === r.left) lLabel = x.label; });
          spec.base.right.forEach(function (x) { if (x.id === r.right) rLabel = x.label; });
          if (r.op === 'select') {
            st.fb = r.left
              ? { kind: 'info', text: 'Đã chọn “' + lLabel + '” – chạm vào giá trị tương ứng ở cột phải.' }
              : { kind: 'info', text: 'Đã bỏ chọn.' };
          } else if (r.op === 'need-left') {
            st.fb = { kind: 'warn', text: 'Chọn một sinh hiệu ở cột trái trước rồi chạm giá trị tương ứng ở cột phải.' };
          } else if (r.op === 'link') {
            st.confirmed = false;
            st.fb = { kind: 'info', text: 'Đã ghép ' + lLabel + ' ↔ ' + rLabel + '. Ghép đủ 3 cặp rồi bấm xác nhận.' };
          } else if (r.op === 'unlink') {
            st.confirmed = false;
            st.fb = { kind: 'info', text: 'Đã bỏ ghép ' + lLabel + '.' };
          }
          ctx.api.refresh();
          return true;
        }
        return true;
      }
      if (action === 't2-confirm') {
        if (!t02LinksOk(st)) {
          st.confirmed = false;
          st.fb = { kind: 'warn', text: 'Chưa ghép đúng/đủ 3 cặp sinh hiệu baseline Chặng 2 – hãy ghép lại rồi xác nhận.' };
          ctx.api.refresh();
          return true;
        }
        st.confirmed = true;
        st.fb = { kind: 'ok', text: '✓ Đã xác nhận sinh hiệu baseline từ Chặng 2.' };
        if (isOpen(state, 'Y09')) {
          ctx.api.resolveYellow('Y09', 'confirm-fixed');
          U.toast('Đã sửa cờ vàng Y09 (−1 điểm).', 'warn');
        }
        ctx.api.refresh();
        return true;
      }
      if (action === 't2-optional') {
        st.optional = !st.optional;
        st.fb = st.optional
          ? { kind: 'ok', text: '✓ Đã ghi nhận hỏi & hỗ trợ tiểu tiện (nếu được).' }
          : { kind: 'info', text: 'Đã bỏ chọn hỗ trợ tiểu tiện – mục “nếu được”, không trừ điểm.' };
        ctx.api.refresh();
        return true;
      }
      if (action === 't2-remeasure') {
        st.fb = { kind: 'warn', text: step.decoyNote };
        ctx.api.refresh();
        return true;
      }
      if (action === 't2-submit') {
        if (st.confirmed && t02LinksOk(st)) {
          yellowGate(ctx, 'Y09', true, { via: 'confirmed', doneMsg: step.feedbackDone });
          return true;
        }
        st.fb = { kind: 'warn', text: 'Bạn chưa xác nhận lại sinh hiệu baseline Chặng 2 (ghép đúng 3 cặp rồi bấm xác nhận).' };
        yellowGate(ctx, 'Y09', false, { openToast: 'chưa xác nhận sinh hiệu baseline' });
        return true;
      }
      if (action === 't2-skip') { return yellowSkip(ctx, 'Y09'); }
      return false;
    }
  };

  // =====================================================================
  // T03 · Chọn vị trí tiêm (tĩnh mạch cẳng tay) – Y10
  // =====================================================================
  S['T03'] = {
    render: function (ctx) {
      var step = ctx.step, state = ctx.state;
      var st = ctx.api.stepState('T03');
      var sel = null;
      step.spots.forEach(function (s) { if (s.id === st.selected) sel = s; });
      var spots = step.spots.map(function (s) {
        return '<button type="button" class="arm-spot spot-' + esc(s.id) + (st.selected === s.id ? ' is-selected' : '') + '" data-action="t3-spot" data-id="' + esc(s.id) + '" aria-pressed="' + (st.selected === s.id) + '" aria-label="' + esc(s.label) + '" title="' + esc(s.label) + '"><span></span></button>';
      }).join('');
      var detail = sel
        ? '<div class="spot-detail"><div class="eyebrow">Vị trí đang chọn</div><b>' + esc(sel.label) + '</b><p>' + esc(sel.desc) + '</p></div>'
        : '<div class="spot-detail is-empty"><div class="eyebrow">Vị trí đang chọn</div><p>Bấm vào một điểm trên hình cánh tay để xem đặc điểm tĩnh mạch.</p></div>';
      var html = '<div class="two-col">' +
        '<div class="sheet stack">' +
          '<div class="eyebrow">Bước 3 · Để lộ vùng tiêm & xác định tĩnh mạch</div>' +
          '<div class="arm-map">' +
            '<svg viewBox="0 0 320 200" class="arm-svg" role="img" aria-label="Cánh tay mô phỏng – các vị trí tĩnh mạch">' +
              '<path d="M300 96 C276 72 246 64 212 68 L112 74 C84 76 62 68 32 82 C16 90 18 114 34 120 C62 130 92 124 120 122 L212 126 C246 130 278 126 302 112 Z" fill="#f4dbc7" stroke="#15222d" stroke-width="2.4" stroke-linejoin="round"/>' +
              '<path d="M118 92 C160 88 214 90 252 98" fill="none" stroke="#3f6fa8" stroke-width="3" stroke-linecap="round" stroke-dasharray="5 4"/>' +
              '<path d="M246 80 C256 88 264 96 268 108" fill="none" stroke="#3f6fa8" stroke-width="2.6" stroke-linecap="round"/>' +
              '<path d="M92 92 C72 94 58 98 42 104" fill="none" stroke="#3f6fa8" stroke-width="2.4" stroke-linecap="round"/>' +
              '<path d="M40 78v36M52 84v24M272 72v44M284 78v32" stroke="#c99e80" stroke-width="1.6" stroke-linecap="round"/>' +
              '<text x="288" y="48" text-anchor="end">Khuỷu</text>' +
              '<text x="20" y="48" text-anchor="start">Bàn tay</text>' +
            '</svg>' +
            spots +
          '</div>' +
          detail +
          (st.warn ? '<div class="inline-msg is-warn" role="status" aria-live="polite">⚠ ' + esc(st.warn) + '</div>' : '') +
          yellowCard(state, step, 'Y10', { skipAction: 't3-skip', skipLabel: 'Bỏ qua – giữ cờ' }) +
          '<div class="row wrap">' +
            '<button type="button" class="btn btn-primary" data-action="t3-confirm" ' + (sel ? '' : 'disabled') + '>' + esc(step.submitLabel) + ' →</button>' +
          '</div>' +
        '</div>' +
        '<div class="sim-panel">' +
          '<div class="sim-eyebrow">Tiêu chí chọn tĩnh mạch [ĐX]</div>' +
          '<ul class="plain-list">' +
            '<li><b>To</b> – dễ thấy, dễ luồn kim.</li>' +
            '<li><b>Rõ</b> – sờ thấy, đàn hồi tốt.</li>' +
            '<li><b>Ít di động</b> – tránh khớp, tránh mạch nhỏ ngoằn ngoèo.</li>' +
          '</ul>' +
          '<div class="sim-note">Ưu tiên tĩnh mạch cẳng tay / đầu xương quay; tránh vùng gần khớp khuỷu, cổ tay, mu tay.</div>' +
          '<div class="pending-chip">[ĐX] · CHỜ GÓI 3 (T3)</div>' +
        '</div>' +
      '</div>';
      return MG.rhythm(html, {
        guideTag: 'Bước 3 · Chọn tĩnh mạch',
        guide: 'Chạm từng điểm trên hình cánh tay để xem đặc điểm, chọn tĩnh mạch phù hợp rồi bấm “Chọn vị trí này”.',
        feedback: st.fb,
        remember: 'Chọn tĩnh mạch to, rõ, ít di động ở cẳng tay / đầu xương quay; tránh khớp khuỷu, cổ tay, mu tay.',
        hint: step.hint
      });
    },
    action: function (action, el, ctx) {
      var step = ctx.step, state = ctx.state;
      var st = ctx.api.stepState('T03');
      if (action === 't3-spot') {
        st.selected = el.getAttribute('data-id');
        st.warn = null;
        ctx.api.refresh();
        return true;
      }
      if (action === 't3-confirm') {
        var sel = null;
        step.spots.forEach(function (s) { if (s.id === st.selected) sel = s; });
        if (!sel) {
          st.warn = 'Hãy bấm chọn một vị trí tĩnh mạch trên hình cánh tay trước.';
          ctx.api.refresh();
          return true;
        }
        return yellowGate(ctx, 'Y10', !!sel.correct, { via: 'vein-forearm', openToast: 'chọn vị trí tiêm không phù hợp (' + sel.label + ')' });
      }
      if (action === 't3-skip') { return yellowSkip(ctx, 'Y10'); }
      return false;
    }
  };

  // =====================================================================
  // T04 · Lắc đều túi máu nhẹ nhàng 3 lần – Y11
  // =====================================================================
  S['T04'] = {
    render: function (ctx) {
      var step = ctx.step, state = ctx.state;
      var st = ctx.api.stepState('T04');
      if (typeof st.gentle !== 'number') st.gentle = 0;
      var need = step.gentleNeeded || 3;
      var dots = '';
      for (var i = 0; i < need; i++) dots += '<span class="shake-dot' + (i < st.gentle ? ' is-on' : '') + '">' + (i < st.gentle ? '✓' : (i + 1)) + '</span>';
      var html = '<div class="two-col">' +
        '<div class="sheet stack">' +
          '<div class="eyebrow">Bước 4 · Hòa đều hồng cầu khối trước khi cắm dây</div>' +
          '<div class="shake-stage">' +
            '<div class="shake-bag' + (st.gentle > 0 && st.gentle < need ? ' is-shaking' : '') + '">' +
              '<svg viewBox="0 0 140 190" role="img" aria-label="Túi hồng cầu khối mô phỏng">' +
                '<rect x="34" y="14" width="72" height="16" rx="6" fill="#e9e2d6" stroke="#15222d" stroke-width="2.4"/>' +
                '<path d="M22 34h96v112c0 16-10 28-20 30H42c-10-2-20-14-20-30z" fill="#fbf8f2" stroke="#15222d" stroke-width="2.6"/>' +
                '<path d="M27 78h86v66c0 13-8 23-16 26H43c-8-3-16-13-16-26z" fill="#b8213a"/>' +
                '<path d="M36 96c14-8 30 8 46 0s26 6 26 6" fill="none" stroke="#e77b8b" stroke-width="3" stroke-linecap="round" opacity=".7"/>' +
                '<rect x="48" y="48" width="44" height="18" rx="3" fill="#fff" stroke="#15222d" stroke-width="1.6"/>' +
                '<text x="70" y="61" text-anchor="middle" font-size="10" font-weight="700" fill="#15222d">HC-0001</text>' +
              '</svg>' +
            '</div>' +
            '<div class="shake-side">' +
              '<div class="eyebrow">Số lần lắc nhẹ nhàng</div>' +
              '<div class="shake-dots">' + dots + '</div>' +
              '<div class="shake-count"><b>' + st.gentle + '</b>/' + need + ' lần</div>' +
              '<p class="small muted">Lắc nhẹ nhàng theo đường cong, không lắc mạnh gây vỡ hồng cầu.</p>' +
            '</div>' +
          '</div>' +
          yellowCard(state, step, 'Y11', {
            skipAction: 't4-skip',
            note: 'Cơ hội sửa (1 lần): lắc nhẹ nhàng đủ ' + need + ' lần rồi hoàn tất. Lắc mạnh lần nữa hoặc bỏ qua → giữ cờ tới cuối màn (−1 điểm).'
          }) +
          '<div class="row wrap">' +
            '<button type="button" class="btn btn-primary" data-action="t4-gentle">' + esc(step.gentleLabel) + ' (' + st.gentle + '/' + need + ')</button>' +
            '<button type="button" class="btn btn-secondary" data-action="t4-hard">' + esc(step.hardLabel) + '</button>' +
            '<button type="button" class="btn btn-ghost" data-action="t4-none">' + esc(step.noneLabel) + '</button>' +
          '</div>' +
        '</div>' +
        '<div class="sim-panel">' +
          '<div class="sim-eyebrow">Vì sao phải lắc nhẹ?</div>' +
          '<ul class="plain-list">' +
            '<li>Hồng cầu khối lắng đọng khi bảo quản 2–6 °C → lắc nhẹ để hòa đều.</li>' +
            '<li>Lắc quá mạnh → vỡ hồng cầu, tăng nguy cơ phản ứng khi truyền.</li>' +
            '<li>Không lắc → hồng cầu dồn cục, truyền không đều.</li>' +
          '</ul>' +
          '<div class="pending-chip">[ĐX] · CHỜ GÓI 3 (T4)</div>' +
        '</div>' +
      '</div>';
      return MG.rhythm(html, {
        guideTag: 'Bước 4 · Lắc đều túi máu',
        guide: 'Bấm “Lắc nhẹ nhàng túi máu” đủ 3 lần theo đường cong; không lắc mạnh và không treo túi khi chưa lắc.',
        feedback: st.fb,
        remember: 'Lắc nhẹ nhàng túi hồng cầu khối 3 lần theo đường cong; lắc mạnh gây vỡ hồng cầu.',
        hint: step.hint
      });
    },
    action: function (action, el, ctx) {
      var step = ctx.step, state = ctx.state;
      var st = ctx.api.stepState('T04');
      if (typeof st.gentle !== 'number') st.gentle = 0;
      var need = step.gentleNeeded || 3;
      if (action === 't4-gentle') {
        if (st.gentle >= need) return true;
        st.gentle += 1;
        if (st.gentle >= need) {
          yellowGate(ctx, 'Y11', true, { via: 'shake-gentle', doneMsg: step.feedbackDone });
        } else {
          ctx.api.refresh();
        }
        return true;
      }
      if (action === 't4-hard' || action === 't4-none') {
        st.gentle = 0;
        yellowGate(ctx, 'Y11', false, { openToast: action === 't4-hard' ? 'lắc quá mạnh túi máu' : 'không lắc túi máu trước khi treo' });
        return true;
      }
      if (action === 't4-skip') { return yellowSkip(ctx, 'Y11'); }
      return false;
    }
  };

  // =====================================================================
  // T05 / T11 / T12 · Câu hỏi vô khuẩn (cờ đỏ ngay khi chọn sai)
  // =====================================================================
  var ASEPTIC_REMEMBER = {
    T05: 'Cắm đầu dây truyền vào cổng túi, giữ vô khuẩn – không chạm tay vào đầu nối, không thổi vào đầu dây.',
    T11: 'Sát khuẩn vùng rộng ≥ 5 cm quanh điểm tiêm, xoáy ốc hoặc vuốt từ trong ra ngoài, để khô tự nhiên – không chạm lại, không thổi.',
    T12: 'Gắn kim vào đốc bơm tiêm, chỉ cầm phần đốc/nắp chụp kim – không chạm thân kim, không đặt thân kim lên bề mặt không vô khuẩn.'
  };
  function asepticRender(ctx) {
    var step = ctx.step, state = ctx.state;
    var st = ctx.api.stepState(step.id);
    var f = flagOf(state, step.redId);
    var flagHtml = f ? U.flagCard(state, step.redId, { note: 'Cờ đỏ đã ghi nhận – không trừ điểm nhưng cuối màn RỚT.' }) : '';
    var html = '<div class="two-col">' +
      '<div class="sheet stack">' +
        '<div class="eyebrow">Bước ' + step.order + ' · Thao tác vô khuẩn</div>' +
        '<h2 class="sim-q">' + esc(step.prompt) + '</h2>' +
        MG.choice(st, 'pick', {
          action: 'as-choice', idAttr: 'data-opt', label: step.title,
          options: step.options.map(function (o, i) { return { id: o.id, label: o.label, letter: String.fromCharCode(65 + i) }; })
        }) +
        flagHtml +
      '</div>' +
      '<div class="sim-panel">' +
        '<div class="sim-eyebrow">Lỗi điểm liệt – cờ đỏ ' + esc(step.redId) + '</div>' +
        '<p>' + esc(step.goal) + '</p>' +
        '<ul class="plain-list">' +
          '<li>Chọn sai → cảnh báo lỗi cụ thể và ghi <b>cờ đỏ ' + esc(step.redId) + '</b>.</li>' +
          '<li>Cờ đỏ <b>không trừ điểm</b> nhưng không được sửa; cuối màn ≥ 1 cờ đỏ là <b>RỚT</b>.</li>' +
          '<li>Hãy đọc kỹ nguyên tắc vô khuẩn trước khi chọn.</li>' +
        '</ul>' +
        '<div class="pending-chip">[ĐX] · CHỜ GÓI 3</div>' +
      '</div>' +
    '</div>';
    return MG.rhythm(html, {
      guideTag: 'Bước ' + step.order + ' · Vô khuẩn',
      guide: 'Chọn thao tác đúng. Cân nhắc kỹ trước khi chọn: sai là cờ đỏ ngay, không được sửa.',
      feedback: st.fb,
      remember: ASEPTIC_REMEMBER[step.id],
      hint: step.hint
    });
  }
  function asepticAction(action, el, ctx) {
    var step = ctx.step, state = ctx.state;
    var st = ctx.api.stepState(step.id);
    var r = MG.action(action, el, ctx, st, { pick: {} });
    if (!r) return false;
    if (r.kind !== 'choice') return true;
    var opt = null;
    step.options.forEach(function (o) { if (o.id === r.item) opt = o; });
    if (!opt) return true;
    if (opt.correct) {
      ctx.api.complete(step.feedbackDone);
      return true;
    }
    var extra = opt.extra || step.wrongExtra || step.feedbackWrong;
    var f = flagOf(state, step.redId);
    if (!f) f = ctx.api.issueRed(step.redId, { message: step.feedbackWrong, extra: extra });
    else f.extra = extra;
    r.comp.pick = null;
    ctx.api.refresh();
    ctx.api.showRed(f, {
      extraHtml: '<div class="small muted" style="margin-top:6px">Bạn chọn: “' + esc(opt.label) + '”.</div>',
      onClose: function () { ctx.api.complete(); }
    });
    return true;
  }
  ['T05', 'T11', 'T12'].forEach(function (id) {
    S[id] = { render: asepticRender, action: asepticAction };
  });

  // =====================================================================
  // T06 · Bầu đếm giọt ½–⅔ – Y12 (thanh trượt dọc ngay cạnh bầu đếm giọt)
  // =====================================================================
  // Hình học bầu đếm giọt: đáy cột máu y=196, mực tối đa 112 (y=84).
  // 50% → y=140; 67% → y≈120,96; 100% → y=84. Vùng an toàn 50–67% cao 19,04.
  var DRIP_BOTTOM = 196, DRIP_MAX = 112, DRIP_ZONE_Y = 120.96, DRIP_ZONE_H = 19.04;
  function dripGeom(pct) {
    var p = Math.max(0, Math.min(100, Number(pct) || 0));
    var h = Math.round(Math.min(DRIP_MAX, p * 1.12) * 10) / 10;
    return { h: h, y: Math.round((DRIP_BOTTOM - h) * 100) / 100 };
  }
  function dripZoneLabel(step, pct) {
    return pct < step.minPct ? 'Quá ít (< ½)' : (pct > step.maxPct ? 'Quá đầy (> ⅔)' : 'Trong khoảng ½–⅔ ✓');
  }
  function syncDripDom(pct, step) {
    if (typeof document === 'undefined') return;
    var g = dripGeom(pct);
    var blood = document.getElementById('drip-blood');
    if (blood) { blood.setAttribute('y', String(g.y)); blood.setAttribute('height', String(g.h)); }
    var rf = document.getElementById('drip-rail-fill');
    if (rf) rf.style.height = Math.max(0, Math.min(100, pct)) + '%';
    var ro = document.getElementById('drip-readout');
    if (ro) ro.innerHTML = '<b>' + pct + '%</b><span>' + U.esc(dripZoneLabel(step, pct)) + '</span>';
    var viz = document.getElementById('drip-viz');
    if (viz) {
      var ok = pct >= step.minPct && pct <= step.maxPct;
      viz.classList.toggle('is-in-range', ok);
      viz.classList.toggle('is-low', pct < step.minPct);
      viz.classList.toggle('is-high', pct > step.maxPct);
    }
  }

  S['T06'] = {
    render: function (ctx) {
      var step = ctx.step, state = ctx.state;
      var st = ctx.api.stepState('T06');
      if (typeof st.fillPct !== 'number') st.fillPct = step.defaultPct || 0;
      var pct = Math.max(0, Math.min(100, st.fillPct));
      var g = dripGeom(pct);
      var zoneLabel = dripZoneLabel(step, pct);
      var inRange = pct >= step.minPct && pct <= step.maxPct;
      var stateCls = inRange ? ' is-in-range' : (pct < step.minPct ? ' is-low' : ' is-high');
      var html = '<div class="two-col">' +
        '<div class="sheet stack">' +
          '<div class="eyebrow">Bước 6 · Treo túi máu lên trụ (D15) – điều chỉnh bầu đếm giọt</div>' +
          '<div class="drip-stage">' +
            '<div class="drip-viz' + stateCls + '" id="drip-viz">' +
              '<svg viewBox="0 0 236 252" class="drip-svg-full" role="img" aria-label="Bầu đếm giọt mô phỏng có vạch 0%, ½, ⅔, 100%">' +
                '<defs>' +
                  '<clipPath id="drip-clip"><rect x="61.5" y="69.5" width="51" height="129" rx="22.5"/></clipPath>' +
                  '<linearGradient id="drip-blood-grad" x1="0" y1="0" x2="0" y2="1">' +
                    '<stop offset="0" stop-color="#c62a44"/><stop offset="1" stop-color="#8f1428"/>' +
                  '</linearGradient>' +
                '</defs>' +
                '<path d="M87 8v28" stroke="#15222d" stroke-width="3.2" stroke-linecap="round"/>' +
                '<path d="M66 12h42" stroke="#15222d" stroke-width="3.2" stroke-linecap="round"/>' +
                '<rect x="72" y="36" width="30" height="20" rx="6" fill="#f3ecdf" stroke="#15222d" stroke-width="2.2"/>' +
                '<path d="M80 56h14l-3 12h-8z" fill="#f3ecdf" stroke="#15222d" stroke-width="2"/>' +
                '<rect x="60" y="68" width="54" height="132" rx="24" fill="#fbf8f2" stroke="#15222d" stroke-width="2.6"/>' +
                '<g clip-path="url(#drip-clip)">' +
                  '<rect x="61.5" y="' + DRIP_ZONE_Y + '" width="51" height="' + DRIP_ZONE_H + '" fill="#186c64" fill-opacity="0.13"/>' +
                  '<rect id="drip-blood" x="63.5" y="' + g.y + '" width="47" height="' + g.h + '" fill="url(#drip-blood-grad)"/>' +
                '</g>' +
                '<rect x="63.5" y="' + DRIP_ZONE_Y + '" width="47" height="' + DRIP_ZONE_H + '" rx="2" fill="none" stroke="#186c64" stroke-width="1.3" stroke-dasharray="3 2"/>' +
                '<path d="M68 106h38M68 121h38M68 140h38M68 159h38M68 176h38" stroke="#b9b1a3" stroke-width="1" opacity=".65"/>' +
                '<path d="M51 140h8M51 ' + DRIP_ZONE_Y + 'h8" stroke="#186c64" stroke-width="2" stroke-linecap="round"/>' +
                '<text x="47" y="143.5" text-anchor="end" font-size="10" font-weight="700" fill="#186c64">½</text>' +
                '<text x="47" y="' + (DRIP_ZONE_Y + 3.5) + '" text-anchor="end" font-size="10" font-weight="700" fill="#186c64">⅔</text>' +
                '<path d="M81 200h12l-2 20h-8z" fill="#f3ecdf" stroke="#15222d" stroke-width="2"/>' +
                '<path d="M87 226c3 4 5 6 5 9a5 5 0 0 1-10 0c0-3 2-5 5-9z" fill="#b8213a"/>' +
                '<text x="87" y="248" text-anchor="middle" font-size="9.5" font-weight="600" fill="#6b7780">Bầu đếm giọt</text>' +
              '</svg>' +
              '<div class="drip-rail">' +
                '<div class="drip-rail-track" aria-hidden="true"></div>' +
                '<div class="drip-rail-fill" id="drip-rail-fill" style="height:' + pct + '%"></div>' +
                '<div class="drip-rail-zone" aria-hidden="true"></div>' +
                '<input id="f-fillPct" class="range-input drip-range" type="range" min="0" max="100" step="1" value="' + pct + '" data-step-input="fillPct"' +
                  ' aria-label="Mức máu trong bầu đếm giọt (%)" aria-valuetext="' + pct + '% – ' + esc(zoneLabel) + '">' +
                '<span class="drip-tick" style="bottom:0%">0%</span>' +
                '<span class="drip-tick" style="bottom:50%">½ (50%)</span>' +
                '<span class="drip-tick is-zone" style="bottom:67%">⅔ (67%)</span>' +
                '<span class="drip-tick" style="bottom:100%">100%</span>' +
              '</div>' +
            '</div>' +
            '<div class="drip-side">' +
              '<div class="sim-eyebrow">Mức máu trong bầu đếm giọt</div>' +
              '<div class="drip-readout" id="drip-readout"><b>' + pct + '%</b><span>' + esc(zoneLabel) + '</span></div>' +
              '<p class="small muted">Kéo núm tròn trên thanh trượt dọc ngay cạnh bầu đếm giọt (hoặc dùng phím mũi tên ↑/↓) cho mức máu vào vùng ½–⅔ (50%–67%) rồi bấm “' + esc(step.submitLabel) + '”.</p>' +
              '<ul class="drip-key small">' +
                '<li><span class="dk-dot is-zone" aria-hidden="true"></span>Vùng an toàn ½–⅔ (50%–67%)</li>' +
                '<li><span class="dk-dot is-blood" aria-hidden="true"></span>Mức máu hiện tại trong bầu</li>' +
              '</ul>' +
            '</div>' +
          '</div>' +
          yellowCard(state, step, 'Y12', { skipAction: 'drip-skip' }) +
          '<div class="row wrap">' +
            '<button type="button" class="btn btn-primary" data-action="drip-submit">' + esc(step.submitLabel) + ' →</button>' +
          '</div>' +
        '</div>' +
        '<div class="sim-panel">' +
          '<div class="sim-eyebrow">Vì sao ½–⅔?</div>' +
          '<ul class="plain-list">' +
            '<li>Mức máu đủ ngập đầu dây trên và dưới → thấy rõ giọt rơi, đếm giọt chính xác.</li>' +
            '<li>Quá ít (< ½) → khí lọt vào dây, khó theo dõi tốc độ.</li>' +
            '<li>Quá đầy (> ⅔) → khó quan sát giọt, nguy cơ tràn khí.</li>' +
          '</ul>' +
          '<div class="pending-chip">[ĐX] · CHỜ GÓI 3 (T5)</div>' +
        '</div>' +
      '</div>';
      return MG.rhythm(html, {
        guideTag: 'Bước 6 · Bầu đếm giọt',
        guide: 'Kéo thanh trượt dọc ngay cạnh bầu đếm giọt (hoặc dùng phím mũi tên) để mức máu trong bầu vào vùng ½–⅔ (50%–67%), rồi bấm “Treo túi & kiểm tra bầu đếm giọt”.',
        feedback: st.fb,
        remember: 'Mức máu trong bầu đếm giọt từ ½ đến ⅔ (50%–67%): đủ ngập đầu dây, đếm giọt chính xác, không lọt khí.',
        hint: step.hint
      });
    },
    input: function (field, value, ctx) {
      if (field !== 'fillPct') return false;
      var step = ctx.step;
      var st = ctx.api.stepState('T06');
      var pct = Number(value);
      if (isNaN(pct)) pct = 0;
      pct = Math.max(0, Math.min(100, Math.round(pct)));
      st.fillPct = pct;
      syncDripDom(pct, step);
      return true;
    },
    action: function (action, el, ctx) {
      var step = ctx.step;
      var st = ctx.api.stepState('T06');
      if (action === 'drip-submit') {
        var pct = typeof st.fillPct === 'number' ? st.fillPct : 0;
        var ok = pct >= step.minPct && pct <= step.maxPct;
        return yellowGate(ctx, 'Y12', ok, { via: 'drip-ok', openToast: 'bầu đếm giọt ' + pct + '% ngoài khoảng ½–⅔' });
      }
      if (action === 'drip-skip') { return yellowSkip(ctx, 'Y12'); }
      return false;
    }
  };

  // =====================================================================
  // T07 · Đuổi khí dây truyền đúng thứ tự – R11 (cờ đỏ)
  // =====================================================================
  /** Dải thứ tự chỉ hiện số vị trí 1..n, không lộ nhãn thao tác. */
  function sequenceTimeline(sequence) {
    return '<div class="seq-timeline" aria-label="Thứ tự thao tác cần sắp xếp">' +
      sequence.map(function (s, i) {
        return '<span class="seq-chip"><span class="sq-n">' + (i + 1) + '</span></span>' +
          (i < sequence.length - 1 ? '<span class="seq-arrow" aria-hidden="true">→</span>' : '');
      }).join('') + '</div>';
  }
  function sequenceSpec(step) {
    return {
      ord: {
        items: step.sequence.map(function (s) { return { id: s.id, label: s.label }; }),
        initial: step.display,
        label: 'Sắp xếp thứ tự: ' + step.title
      }
    };
  }
  var SEQUENCE_REMEMBER = {
    T07: 'Mở khóa → đuổi khí vào bồn hạt đậu có dung dịch khử khuẩn đến hết bọt khí → khóa lại → chụp/che đầu dây truyền an toàn.',
    T14: 'Lùi nòng bơm tiêm → quan sát máu trở về trong bơm tiêm → mới tháo garrot.',
    T15: 'Tháo bơm tiêm (giữ kim cố định) → lắp dây truyền máu vào đuôi kim, giữ vô khuẩn đầu nối → thải bỏ đúng nơi an toàn.',
    T17: 'Cố định đốc kim → che thân kim bằng gạc vô khuẩn (D01) → cố định dây truyền bằng băng keo (D14 – đủ 3 miếng). Không dùng gạc thường.'
  };
  function sequenceWrongPositions(step, order) {
    var out = [];
    step.sequence.forEach(function (s, i) { if (order[i] !== s.id) out.push(i + 1); });
    return out;
  }
  function sequenceRedModalHtml(step) {
    return '<div class="small muted" style="margin-top:6px">Thao tác đúng kế tiếp: “' + esc(step.sequence[0].label) + '”.</div>' +
      '<div class="small muted">Thứ tự đúng: ' + esc(step.sequence.map(function (s) { return s.label; }).join(' → ')) + '.</div>';
  }
  function sequenceOrderFeedback(r) {
    if (r.op === 'select') return { kind: 'info', text: 'Đã chọn thẻ – dùng ↑/↓ hoặc chạm thẻ khác để đổi chỗ.' };
    if (r.op === 'deselect') return { kind: 'info', text: 'Đã bỏ chọn thẻ.' };
    return { kind: 'info', text: 'Đã đổi thứ tự – kiểm tra rồi bấm “Kiểm tra thứ tự”.' };
  }

  S['T07'] = {
    render: function (ctx) {
      var step = ctx.step, state = ctx.state;
      var st = ctx.api.stepState('T07');
      var spec = sequenceSpec(step);
      var f = flagOf(state, 'R11');
      var flagHtml = f ? U.flagCard(state, 'R11', { note: 'Cờ đỏ đã ghi nhận – không trừ điểm nhưng cuối màn RỚT.' }) : '';
      var html = '<div class="two-col">' +
        '<div class="sheet stack">' +
          '<div class="eyebrow">Bước 7 · Thực hiện đúng thứ tự thao tác</div>' +
          '<h2 class="sim-q">' + esc(step.prompt) + '</h2>' +
          sequenceTimeline(step.sequence) +
          MG.order(st, 'ord', spec.ord) +
          flagHtml +
          '<div class="row wrap">' +
            '<button type="button" class="btn btn-primary" data-action="seq-submit">Kiểm tra thứ tự →</button>' +
          '</div>' +
        '</div>' +
        '<div class="sim-panel">' +
          '<div class="sim-eyebrow">Lỗi điểm liệt – cờ đỏ R11</div>' +
          '<p>' + esc(step.goal) + '</p>' +
          '<ul class="plain-list">' +
            '<li>Sai thứ tự hoặc chọn thao tác không vô khuẩn → <b>cờ đỏ R11</b>.</li>' +
            '<li>Cờ đỏ không trừ điểm nhưng cuối màn RỚT.</li>' +
            (step.trayNote ? '<li><b>Thiết bị có sẵn:</b> ' + esc(step.trayNote) + '</li>' : '') +
          '</ul>' +
          '<div class="pending-chip">[ĐX] · CHỜ GÓI 3</div>' +
        '</div>' +
      '</div>';
      return MG.rhythm(html, {
        guideTag: 'Bước 7 · Đuổi khí dây truyền',
        guide: 'Dùng nút ↑ / ↓ (hoặc bấm một thẻ rồi bấm thẻ khác) sắp xếp các thao tác theo đúng thứ tự, rồi bấm “Kiểm tra thứ tự”.',
        feedback: st.fb,
        remember: SEQUENCE_REMEMBER.T07 + (step.trayNote ? ' ' + step.trayNote : ''),
        hint: step.hint
      });
    },
    action: function (action, el, ctx) {
      var step = ctx.step, state = ctx.state;
      var st = ctx.api.stepState('T07');
      var spec = sequenceSpec(step);
      var r = MG.action(action, el, ctx, st, spec);
      if (r) {
        if (r.kind === 'order') {
          st.fb = sequenceOrderFeedback(r);
          ctx.api.refresh();
          return true;
        }
        return true;
      }
      if (action === 'seq-submit') {
        var wrongPos = sequenceWrongPositions(step, MG.comp(st, 'ord').order || []);
        if (!wrongPos.length) {
          ctx.api.complete(step.feedbackDone);
          return true;
        }
        var extra = (step.wrongExtra ? step.wrongExtra + ' ' : '') + 'Vị trí chưa đúng: ' + wrongPos.join(', ') + '.';
        var f = flagOf(state, 'R11');
        if (!f) f = ctx.api.issueRed('R11', { message: step.feedbackWrong, extra: extra });
        else f.extra = extra;
        ctx.api.refresh();
        ctx.api.showRed(f, {
          extraHtml: sequenceRedModalHtml(step),
          onClose: function () { ctx.api.complete(); }
        });
        return true;
      }
      return false;
    }
  };

  // =====================================================================
  // T08 · Lót giấy lót tay (+ gối kê tay nếu có) – Y13
  // =====================================================================
  function padCardHtml(id, action, ico, label, done, sel) {
    var sub = done
      ? (id === 'paper' ? '✓ Đã lót giấy dưới vùng tiêm' : '✓ Đã đặt gối kê tay')
      : (id === 'paper' ? 'Bắt buộc – chọn rồi chạm vào cánh tay' : 'Tùy chọn – giúp tay thoải mái, không chặn bước');
    return '<button type="button" class="pad-card mg-item' + (done ? ' is-done' : '') + (sel === id ? ' is-sel' : '') + '"' +
      ' data-mg="pick" data-mg-id="pad" data-action="' + action + '" data-mg-op="item" data-mg-mode="item"' +
      ' data-mg-item="' + id + '" data-opt="' + id + '" aria-pressed="' + (sel === id ? 'true' : 'false') + '">' +
      '<span class="pad-ico">' + ico + '</span>' +
      '<span class="pad-main"><b>' + esc(label) + '</b><span>' + esc(sub) + '</span></span></button>';
  }

  S['T08'] = {
    render: function (ctx) {
      var step = ctx.step, state = ctx.state;
      var st = ctx.api.stepState('T08');
      var sel = MG.comp(st, 'pad').sel || null;
      var hasPillow = E.trayQty(state, 'D10') > 0;
      var scene = '<div class="mg-scene">' +
        '<svg viewBox="0 0 320 200" class="arm-svg" role="img" aria-label="Cánh tay mô phỏng – đặt giấy lót hoặc gối kê tay dưới vùng tiêm">' +
          '<path d="M300 96 C276 72 246 64 212 68 L112 74 C84 76 62 68 32 82 C16 90 18 114 34 120 C62 130 92 124 120 122 L212 126 C246 130 278 126 302 112 Z" fill="#f4dbc7" stroke="#15222d" stroke-width="2.4" stroke-linejoin="round"/>' +
          '<path d="M118 92 C160 88 214 90 252 98" fill="none" stroke="#3f6fa8" stroke-width="3" stroke-linecap="round" stroke-dasharray="5 4"/>' +
          '<path d="M246 80 C256 88 264 96 268 108" fill="none" stroke="#3f6fa8" stroke-width="2.6" stroke-linecap="round"/>' +
          '<path d="M92 92 C72 94 58 98 42 104" fill="none" stroke="#3f6fa8" stroke-width="2.4" stroke-linecap="round"/>' +
          '<path d="M40 78v36M52 84v24M272 72v44M284 78v32" stroke="#c99e80" stroke-width="1.6" stroke-linecap="round"/>' +
          '<text x="288" y="48" text-anchor="end">Khuỷu</text>' +
          '<text x="20" y="48" text-anchor="start">Bàn tay</text>' +
        '</svg>' +
        '<div class="mg-hot-layer">' +
          MG.targetBtn({
            key: 'pad', id: 'under-arm', action: 't8-place', attr: 'data-id', x: 50, y: 52,
            label: 'Dưới vùng tiêm', sub: 'Chạm để đặt',
            ariaLabel: 'Đặt giấy lót hoặc gối kê tay xuống dưới vùng tiêm',
            picked: !!(st.paper || st.pillow), tone: st.paper ? 'ok' : null
          }) +
        '</div>' +
      '</div>' +
      '<div class="mg-scene-cap small muted">Chọn giấy lót tay (hoặc gối kê tay nếu có) rồi chạm vào vùng dưới cánh tay để đặt.</div>';
      var html = '<div class="two-col">' +
        '<div class="sheet stack">' +
          '<div class="eyebrow">Bước 8 · Chuẩn bị vùng tiêm</div>' +
          '<h2 class="sim-q">' + esc(step.goal) + '</h2>' +
          '<div class="pad-cards' + (hasPillow ? '' : ' is-single') + '">' +
            padCardHtml('paper', 't8-paper', U.toolIcon('paper'), step.paperLabel, !!st.paper, sel) +
            (hasPillow ? padCardHtml('pillow', 't8-pillow', U.toolIcon('pillow'), step.pillowLabel, !!st.pillow, sel) : '') +
          '</div>' +
          (hasPillow ? '' : '<div class="inline-msg is-info">Chưa có gối kê tay (D10) trong mâm – mục “nếu cần”, không bắt buộc để qua bước [ĐX].</div>') +
          scene +
          yellowCard(state, step, 'Y13', { skipAction: 't8-skip' }) +
          '<div class="row wrap">' +
            '<button type="button" class="btn btn-primary" data-action="t8-submit">' + esc(step.submitLabel) + ' →</button>' +
          '</div>' +
        '</div>' +
        '<div class="sim-panel">' +
          '<div class="sim-eyebrow">Mẹo nhỏ</div>' +
          '<ul class="plain-list">' +
            '<li>Lót giấy lót tay (D11) dưới vùng tiêm để giữ sạch và thấm máu/dung dịch.</li>' +
            '<li>Gối kê tay (D10) chỉ dùng “nếu cần” – vẫn tính điểm dụng cụ trong mâm [ĐX].</li>' +
            '<li>Bỏ qua lót giấy → cờ vàng <b>Y13</b> (−1 điểm), được sửa 1 lần.</li>' +
          '</ul>' +
          '<div class="pending-chip">[ĐX] · CHỜ GÓI 3 (T6)</div>' +
        '</div>' +
      '</div>';
      return MG.rhythm(html, {
        guideTag: 'Bước 8 · Chuẩn bị vùng tiêm',
        guide: 'Chọn giấy lót tay (hoặc gối kê tay nếu có) rồi chạm vào vùng dưới cánh tay để đặt, sau đó bấm “Hoàn tất bước 8”.',
        feedback: st.fb,
        remember: 'Lót giấy lót tay (D11) dưới vùng tiêm để giữ sạch và thấm máu/dung dịch. Gối kê tay (D10) chỉ dùng “nếu cần”.',
        hint: step.hint
      });
    },
    action: function (action, el, ctx) {
      var step = ctx.step, state = ctx.state;
      var st = ctx.api.stepState('T08');
      var r = MG.action(action, el, ctx, st, { pad: {} });
      if (r) {
        if (r.kind === 'pick') {
          if (r.mode === 'item') {
            st.fb = r.item === 'pillow'
              ? { kind: 'info', text: 'Đã chọn gối kê tay (D10) – chạm vào vùng dưới cánh tay để đặt.' }
              : { kind: 'info', text: 'Đã chọn giấy lót tay (D11) – chạm vào vùng dưới cánh tay để đặt.' };
          } else if (!r.item) {
            st.fb = { kind: 'warn', text: 'Chọn giấy lót tay hoặc gối kê tay ở phía trên trước rồi chạm vào vùng dưới cánh tay.' };
          } else if (r.item === 'paper') {
            st.paper = true;
            st.fb = { kind: 'ok', text: '✓ Đã lót giấy lót tay (D11) dưới vùng tiêm.' };
            r.comp.sel = null;
          } else if (r.item === 'pillow') {
            if (E.trayQty(state, 'D10') > 0) {
              st.pillow = true;
              st.fb = { kind: 'ok', text: '✓ Đã đặt gối kê tay (D10) dưới vùng tiêm.' };
              r.comp.sel = null;
            } else {
              st.fb = { kind: 'warn', text: 'Chưa có gối kê tay (D10) trong mâm.' };
            }
          }
          ctx.api.refresh();
          return true;
        }
        return true;
      }
      if (action === 't8-submit') {
        return yellowGate(ctx, 'Y13', !!st.paper, { via: 'pad-paper', openToast: 'bỏ qua lót giấy tay dưới vùng tiêm' });
      }
      if (action === 't8-skip') { return yellowSkip(ctx, 'Y13'); }
      return false;
    }
  };

  // =====================================================================
  // T09 · Sát khuẩn tay rồi mang găng sạch – R12 (cờ đỏ)
  // =====================================================================
  S['T09'] = {
    render: function (ctx) {
      var step = ctx.step, state = ctx.state;
      var st = ctx.api.stepState('T09');
      if (typeof st.progress !== 'number') st.progress = 0;
      // Hiển thị cố tình đảo thứ tự: "Mang găng tay sạch" trước để thử thách
      var display = [step.steps[1], step.steps[0]];
      var btns = display.map(function (s, i) {
        var idx = -1;
        step.steps.forEach(function (x, k) { if (x.id === s.id) idx = k; });
        var done = idx < st.progress;
        return '<button type="button" class="mcq-opt' + (done ? ' is-done' : '') + '" data-action="hyg-pick" data-id="' + esc(s.id) + '" ' + (done ? 'disabled' : '') + '>' +
          '<span class="mcq-key">' + (i + 1) + '</span><span class="mcq-text">' + esc(s.label) + '</span>' + (done ? '<span class="mcq-mark">✓</span>' : '') + '</button>';
      }).join('');
      var f = flagOf(state, 'R12');
      var flagHtml = f ? U.flagCard(state, 'R12', { note: 'Cờ đỏ đã ghi nhận – không trừ điểm nhưng cuối màn RỚT.' }) : '';
      var timeline = step.steps.map(function (s, i) {
        var cls = i < st.progress ? ' is-done' : (i === st.progress ? ' is-current' : '');
        return '<span class="seq-chip' + cls + '"><span class="sq-n">' + (i < st.progress ? '✓' : (i + 1)) + '</span><span>' + esc(s.label) + '</span></span>' +
          (i < step.steps.length - 1 ? '<span class="seq-arrow">→</span>' : '');
      }).join('');
      var html = '<div class="two-col">' +
        '<div class="sheet stack">' +
          '<div class="eyebrow">Bước 9 · Vệ sinh tay & găng tay trước thủ thuật</div>' +
          '<h2 class="sim-q">Thực hiện đúng thứ tự: sát khuẩn tay rồi mang găng sạch.</h2>' +
          '<div class="seq-timeline">' + timeline + '</div>' +
          '<div class="mcq-list" role="group" aria-label="Chọn thao tác kế tiếp">' + btns + '</div>' +
          flagHtml +
        '</div>' +
        '<div class="sim-panel">' +
          '<div class="sim-eyebrow">Lỗi điểm liệt – cờ đỏ R12</div>' +
          '<p>' + esc(step.goal) + '</p>' +
          '<ul class="plain-list">' +
            '<li>Găng tay <b>không thay thế</b> rửa/sát khuẩn tay.</li>' +
            '<li>Mang găng trước rồi mới sát khuẩn tay → tay đã nhiễm khuẩn lại, vi phạm vô khuẩn → <b>cờ đỏ R12</b>.</li>' +
            '<li>Đúng: sát khuẩn tay nhanh (D16) → mang găng tay sạch (D13).</li>' +
          '</ul>' +
          '<div class="pending-chip">[ĐX] · CHỜ GÓI 3 (T7)</div>' +
        '</div>' +
      '</div>';
      return MG.rhythm(html, {
        guideTag: 'Bước 9 · Vệ sinh tay & găng',
        guide: 'Bấm thao tác đúng thứ tự: sát khuẩn tay trước hay mang găng trước? Sai thứ tự là cờ đỏ ngay.',
        feedback: st.fb,
        remember: 'Sát khuẩn tay nhanh (D16) trước rồi mới mang găng tay sạch (D13) – găng tay không thay thế sát khuẩn tay.',
        hint: step.hint
      });
    },
    action: function (action, el, ctx) {
      var step = ctx.step, state = ctx.state;
      var st = ctx.api.stepState('T09');
      if (typeof st.progress !== 'number') st.progress = 0;
      if (action !== 'hyg-pick') return false;
      var id = el.getAttribute('data-id');
      var expected = step.steps[st.progress];
      if (expected && id === expected.id) {
        st.progress += 1;
        if (st.progress >= step.steps.length) ctx.api.complete(step.feedbackDone);
        else ctx.api.refresh();
        return true;
      }
      var f = flagOf(state, 'R12');
      if (!f) {
        f = ctx.api.issueRed('R12', {
          message: step.feedbackWrong,
          extra: step.wrongExtra + (st.progress > 0 ? ' Bạn đã sát khuẩn tay nhưng bấm sai thao tác kế tiếp.' : '')
        });
      }
      ctx.api.refresh();
      ctx.api.showRed(f, {
        extraHtml: '<div class="small muted" style="margin-top:6px">Thứ tự đúng: “' + esc(step.steps[0].label) + '” → “' + esc(step.steps[1].label) + '”.</div>',
        onClose: function () { ctx.api.complete(); }
      });
      return true;
    }
  };

  // =====================================================================
  // T10 · Garrot cách nơi tiêm 10–15 cm – Y14
  // =====================================================================
  S['T10'] = {
    render: function (ctx) {
      var step = ctx.step, state = ctx.state;
      var st = ctx.api.stepState('T10');
      if (typeof st.cm !== 'number') st.cm = step.defaultCm || 0;
      var cm = st.cm;
      var cls = cm < step.minCm ? 'is-low' : (cm > step.maxCm ? 'is-high' : 'is-ok');
      var label = cm < step.minCm ? 'Quá gần (< 10 cm)' : (cm > step.maxCm ? 'Quá xa (> 15 cm)' : 'Trong khoảng 10–15 cm ✓');
      var pos = Math.max(0, Math.min(100, cm / 30 * 100));
      var html = '<div class="two-col">' +
        '<div class="sheet stack">' +
          '<div class="eyebrow">Bước 10 · Buộc garrot (D09)</div>' +
          '<div class="garrot-stage">' +
            '<div class="garrot-readout" id="garrot-readout"><b>' + cm + '</b><span>cm</span><em class="' + cls + '">' + esc(label) + '</em></div>' +
            '<div class="ruler" aria-hidden="true">' +
              '<div class="ruler-zone" style="left:33.33%;width:16.67%"></div>' +
              '<div class="ruler-ticks"><span style="left:0%">0</span><span style="left:33.33%">10</span><span style="left:50%">15</span><span style="left:66.67%">20</span><span style="left:100%">30 cm</span></div>' +
              '<div class="ruler-knob" id="garrot-knob" style="left:' + pos + '%"></div>' +
            '</div>' +
            '<label class="sr-only" for="f-garrotCm">Khoảng cách garrot đến nơi tiêm (cm)</label>' +
            '<input id="f-garrotCm" class="range-input" type="range" min="0" max="30" step="1" value="' + cm + '" data-step-input="garrotCm">' +
          '</div>' +
          yellowCard(state, step, 'Y14', { skipAction: 'garrot-skip' }) +
          '<div class="row wrap">' +
            '<button type="button" class="btn btn-primary" data-action="garrot-submit">' + esc(step.submitLabel) + ' →</button>' +
          '</div>' +
        '</div>' +
        '<div class="sim-panel">' +
          '<div class="sim-eyebrow">Vì sao 10–15 cm?</div>' +
          '<ul class="plain-list">' +
            '<li>Garrot làm máu ứ về tĩnh mạch → tĩnh mạch căng, dễ thấy và dễ luồn kim.</li>' +
            '<li>Quá gần (&lt; 10 cm) → vùng sát khuẩn bị nhiễm bẩn, khó cố định kim.</li>' +
            '<li>Quá xa (&gt; 15 cm) → tác dụng ứ máu kém, tĩnh mạch không nổi rõ.</li>' +
          '</ul>' +
          '<div class="pending-chip">[ĐX] · CHỜ GÓI 3 (T7)</div>' +
        '</div>' +
      '</div>';
      return MG.rhythm(html, {
        guideTag: 'Bước 10 · Garrot',
        guide: 'Kéo thanh (hoặc dùng phím mũi tên) chọn khoảng cách garrot đến nơi tiêm rồi bấm “Buộc garrot”.',
        feedback: st.fb,
        remember: 'Garrot cách nơi tiêm 10–15 cm: gần quá dễ nhiễm bẩn vùng sát khuẩn, xa quá tác dụng ứ máu kém.',
        hint: step.hint
      });
    },
    input: function (field, value, ctx) {
      if (field !== 'garrotCm') return false;
      var step = ctx.step;
      var st = ctx.api.stepState('T10');
      var cm = parseInt(value, 10);
      if (isNaN(cm)) cm = 0;
      st.cm = cm;
      var ro = document.getElementById('garrot-readout');
      if (ro) {
        var cls = cm < step.minCm ? 'is-low' : (cm > step.maxCm ? 'is-high' : 'is-ok');
        var label = cm < step.minCm ? 'Quá gần (< 10 cm)' : (cm > step.maxCm ? 'Quá xa (> 15 cm)' : 'Trong khoảng 10–15 cm ✓');
        ro.innerHTML = '<b>' + cm + '</b><span>cm</span><em class="' + cls + '">' + U.esc(label) + '</em>';
      }
      var knob = document.getElementById('garrot-knob');
      if (knob) knob.style.left = Math.max(0, Math.min(100, cm / 30 * 100)) + '%';
      return true;
    },
    action: function (action, el, ctx) {
      var step = ctx.step;
      var st = ctx.api.stepState('T10');
      if (action === 'garrot-submit') {
        var cm = typeof st.cm === 'number' ? st.cm : 0;
        var ok = cm >= step.minCm && cm <= step.maxCm;
        return yellowGate(ctx, 'Y14', ok, { via: 'garrot-ok', openToast: 'garrot ' + cm + ' cm ngoài khoảng 10–15 cm' });
      }
      if (action === 'garrot-skip') { return yellowSkip(ctx, 'Y14'); }
      return false;
    }
  };
})();
