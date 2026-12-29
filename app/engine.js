/* NPSim – engine.js (thuần logic, không đụng DOM)
   Cơ chế cờ vàng / cờ đỏ theo NPSim_QuyTac_CoVaChamDiem_v0.1.md.
   Bản v0.4: hỗ trợ chế độ đầy đủ 4 chặng + Kết quả (53 điểm [ĐX]),
   mâm dụng cụ (thiếu dụng cụ → trừ điểm khi đã chốt mâm + chặn bước),
   đồng thời giữ tương thích chế độ Chặng 1 (8 điểm) cho kiểm thử M1.
   Dùng được cả trong trình duyệt (window.NPSimEngine) lẫn Node (require). */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.NPSimEngine = factory();
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  var EPS = 1e-9;

  /** Tỉ lệ phần trăm làm tròn 1 chữ số thập phân (VD 79.6) – tránh 42/53 = 79.2 hiển thị nhầm 80%. */
  function pctOf(r) { return Math.round(r * 1000) / 10; }
  /** Định dạng phần trăm kiểu Việt Nam (dấu phẩy thập phân). */
  function fmtPct(v) { return String(v).replace('.', ','); }

  function createState(content, opts) {
    opts = opts || {};
    var scoring = (content && content.scoring) || {};
    var full = opts.full === true;
    var p1Max = typeof scoring.maxPointsP1 === 'number' ? scoring.maxPointsP1 : 8;
    var totalMax = typeof scoring.maxPointsTotal === 'number' ? scoring.maxPointsTotal : p1Max;
    var state = {
      schema: content.schemaVersion,
      mode: full ? 'full' : 'p1',
      screen: 'briefing', // briefing | intro | step | summary | result
      challengeIndex: 0,
      stepIndex: 0,
      maxPoints: full ? totalMax : p1Max,
      threshold: typeof scoring.passThreshold === 'number' ? scoring.passThreshold : 0.8,
      flags: [], // { id, kind: 'yellow'|'red', stepId, status, message, short, resolvedBy, keptBy, extra }
      completed: {}, // stepId -> true
      steps: {}, // stepId -> dữ liệu nháp của từng bước
      attempts: 0,
      returnTo: null, // { challengeIndex, stepIndex } khi quay lại Chặng 3 lấy dụng cụ
      blocked: null, // { stepId, stepTitle, missing: [...] } bước Chặng 4 đang bị chặn
      recorded: false // đã ghi Sổ học tập ở Chặng 5 chưa
    };
    if (full) {
      state.tray = { collected: {}, qty: {}, discarded: {}, submitted: false };
      state.vitals = { bp: '', pulse: '', temp: '', saved: false };
    }
    return state;
  }

  function flagDef(content, id) {
    var list = (content && content.flagCatalog) || [];
    for (var i = 0; i < list.length; i++) if (list[i].id === id) return list[i];
    return null;
  }

  function findFlag(state, id) {
    for (var i = 0; i < state.flags.length; i++) if (state.flags[i].id === id) return state.flags[i];
    return null;
  }

  /** Cắm cờ. Cờ vàng: status 'open' (đang có 1 cơ hội sửa). Cờ đỏ: status 'recorded'. */
  function issueFlag(state, content, id, opts) {
    opts = opts || {};
    var existed = findFlag(state, id);
    if (existed) return existed;
    var def = flagDef(content, id);
    if (!def) throw new Error('Unknown flag id: ' + id);
    var flag = {
      id: id,
      kind: def.kind,
      stepId: opts.stepId || def.stepId,
      status: def.kind === 'red' ? 'recorded' : 'open',
      message: opts.message || def.message,
      short: def.short,
      resolvedBy: null,
      keptBy: null,
      extra: opts.extra || null
    };
    state.flags.push(flag);
    return flag;
  }

  /** Sửa cờ vàng thành công: bỏ cờ khỏi bảng kiểm, quy thành khoản trừ −1 điểm. */
  function resolveYellow(state, content, id, via) {
    var flag = findFlag(state, id);
    if (!flag || flag.kind !== 'yellow' || flag.status !== 'open') return false;
    flag.status = 'resolved';
    flag.resolvedBy = via || 'fix';
    return true;
  }

  /** Không sửa / bỏ qua: giữ cờ vàng treo tới cuối màn; vẫn −1 điểm. */
  function keepYellow(state, content, id, via) {
    var flag = findFlag(state, id);
    if (!flag || flag.kind !== 'yellow' || flag.status !== 'open') return false;
    flag.status = 'kept';
    flag.keptBy = via || 'skip';
    return true;
  }

  function yellowFlags(state) {
    return state.flags.filter(function (f) { return f.kind === 'yellow'; });
  }

  function redFlags(state) {
    return state.flags.filter(function (f) { return f.kind === 'red'; });
  }

  // ------------------------------------------------------------------ mâm dụng cụ
  function ensureTray(state) {
    if (!state.tray) state.tray = { collected: {}, qty: {}, discarded: {}, submitted: false };
    if (!state.tray.collected) state.tray.collected = {};
    if (!state.tray.qty) state.tray.qty = {};
    if (!state.tray.discarded) state.tray.discarded = {};
    if (typeof state.tray.submitted !== 'boolean') state.tray.submitted = false;
    return state.tray;
  }

  function trayQty(state, id) {
    if (!state || !state.tray) return 0;
    var q = state.tray.qty && typeof state.tray.qty[id] === 'number' ? state.tray.qty[id] : 0;
    if (q > 0) return q;
    return state.tray.collected && state.tray.collected[id] ? 1 : 0;
  }

  /** Danh sách dụng cụ thật còn thiếu trong mâm (chưa đủ số lượng tối thiểu). */
  function trayMissing(state, content) {
    var tray = content && content.tray;
    if (!tray || !Array.isArray(tray.items) || !state || !state.tray) return [];
    var out = [];
    for (var i = 0; i < tray.items.length; i++) {
      var item = tray.items[i];
      if (item.distractor) continue;
      if (item.carried) continue; // đeo sẵn trên tay điều dưỡng (auto) – không tính thiếu
      var need = typeof item.minQty === 'number' ? item.minQty : 1;
      var have = trayQty(state, item.id);
      if (have < need) {
        out.push({
          id: item.id, text: item.text, zone: item.zone,
          need: need, have: have,
          points: typeof item.points === 'number' ? item.points : 1,
          optional: !!item.optional
        });
      }
    }
    return out;
  }

  /** Dụng cụ còn thiếu cho một bước cụ thể (theo requiresToolIds của bước). */
  function missingTools(state, content, step) {
    if (!step || !Array.isArray(step.requiresToolIds) || !step.requiresToolIds.length) return [];
    var tray = content && content.tray;
    if (!tray || !Array.isArray(tray.items)) return [];
    var byId = {};
    tray.items.forEach(function (it) { byId[it.id] = it; });
    var out = [];
    step.requiresToolIds.forEach(function (id) {
      var item = byId[id];
      if (item && item.carried) return; // đeo sẵn trên tay (D08) – luôn có sẵn
      var need = item && typeof item.minQty === 'number' ? item.minQty : 1;
      var have = trayQty(state, id);
      if (have < need) {
        out.push({
          id: id,
          text: item ? item.text : id,
          zone: item ? item.zone : null,
          need: need, have: have,
          optional: !!(item && item.optional)
        });
      }
    });
    return out;
  }

  function phaseOfStepId(stepId) {
    if (!stepId) return null;
    if (/^P1-/.test(stepId)) return 'P1';
    if (/^P2-/.test(stepId)) return 'P2';
    if (/^P3-/.test(stepId)) return 'P3';
    if (/^T\d+/.test(stepId)) return 'P4';
    return null;
  }

  function flagPhase(f, content) {
    var ph = phaseOfStepId(f && f.stepId);
    if (ph) return ph;
    var def = flagDef(content, f && f.id);
    return def ? phaseOfStepId(def.stepId) : null;
  }

  // ------------------------------------------------------------------ điểm
  /** Mọi cờ vàng (đã sửa, chưa sửa hay còn treo) đều tốn 1 điểm. */
  function deduction(state, content) {
    var d = typeof content !== 'undefined' && content && content.scoring && content.scoring.yellowFlag
      ? content.scoring.yellowFlag.deduction : 1;
    var trayDed = 0;
    if (state.tray && state.tray.submitted) {
      trayMissing(state, content).forEach(function (m) { trayDed += typeof m.points === 'number' ? m.points : 1; });
    }
    return yellowFlags(state).length * d + trayDed + (state.otherDeduction || 0);
  }

  /** Bảng điểm theo từng chặng (P1–P4) ở chế độ đầy đủ; chế độ Chặng 1 chỉ có 1 dòng. */
  function breakdown(state, content) {
    var scoring = (content && content.scoring) || {};
    var d = scoring.yellowFlag && typeof scoring.yellowFlag.deduction === 'number' ? scoring.yellowFlag.deduction : 1;
    var ys = yellowFlags(state);
    var rs = redFlags(state);
    if (state.mode !== 'full' || !Array.isArray(scoring.breakdown) || !scoring.breakdown.length) {
      var s = Math.max(0, state.maxPoints - deduction(state, content));
      return [{
        id: 'P1', label: 'Chặng 1', rule: '', maxPoints: state.maxPoints, score: s,
        yellow: ys.length,
        yellowResolved: ys.filter(function (f) { return f.status === 'resolved'; }).length,
        yellowKept: ys.filter(function (f) { return f.status === 'kept'; }).length,
        yellowOpen: ys.filter(function (f) { return f.status === 'open'; }).length,
        red: rs.length, missing: 0,
        ratio: state.maxPoints ? s / state.maxPoints : 0,
        percent: state.maxPoints ? pctOf(s / state.maxPoints) : 0
      }];
    }
    var missingList = state.tray && state.tray.submitted ? trayMissing(state, content) : [];
    var missingPts = 0;
    missingList.forEach(function (m) { missingPts += typeof m.points === 'number' ? m.points : 1; });
    return scoring.breakdown.map(function (b) {
      var max = typeof b.maxPoints === 'number' ? b.maxPoints : 0;
      var fy = ys.filter(function (f) { return flagPhase(f, content) === b.id; });
      var fr = rs.filter(function (f) { return flagPhase(f, content) === b.id; });
      var missCount = b.id === 'P3' ? missingList.length : 0;
      var missDed = b.id === 'P3' ? missingPts : 0;
      var sc = Math.max(0, max - fy.length * d - missDed);
      return {
        id: b.id, label: b.label, rule: b.rule || '', maxPoints: max, score: sc,
        yellow: fy.length,
        yellowResolved: fy.filter(function (f) { return f.status === 'resolved'; }).length,
        yellowKept: fy.filter(function (f) { return f.status === 'kept'; }).length,
        yellowOpen: fy.filter(function (f) { return f.status === 'open'; }).length,
        red: fr.length, missing: missCount, missingPoints: missDed,
        ratio: max ? sc / max : 0,
        percent: max ? pctOf(sc / max) : 0
      };
    });
  }

  function score(state, content) {
    if (state.mode === 'full') {
      var bs = breakdown(state, content);
      var total = 0;
      for (var i = 0; i < bs.length; i++) total += bs[i].score;
      return Math.max(0, total);
    }
    return Math.max(0, state.maxPoints - deduction(state, content));
  }

  function ratio(state, content) {
    if (!state.maxPoints) return 0;
    return score(state, content) / state.maxPoints;
  }

  function evaluate(state, content) {
    var threshold = state.threshold;
    var s = score(state, content);
    var r = state.maxPoints ? s / state.maxPoints : 0;
    var reds = redFlags(state);
    var yellows = yellowFlags(state);
    var d = content && content.scoring && content.scoring.yellowFlag && typeof content.scoring.yellowFlag.deduction === 'number'
      ? content.scoring.yellowFlag.deduction : 1;
    var bs = breakdown(state, content);
    var missingList = state.tray && state.tray.submitted ? trayMissing(state, content) : [];
    var trayDed = 0;
    missingList.forEach(function (m) { trayDed += typeof m.points === 'number' ? m.points : 1; });
    var reasons = [];
    if (reds.length > 0) {
      reasons.push('Có ' + reds.length + ' cờ đỏ (lỗi điểm liệt): ' + reds.map(function (f) { return f.id; }).join(', '));
    }
    if (r + EPS < threshold) {
      reasons.push('Tỉ lệ ' + fmtPct(pctOf(r)) + '% < ngưỡng ' + Math.round(threshold * 100) + '%');
    }
    return {
      status: reasons.length ? 'ROT' : 'DAT',
      score: s,
      maxPoints: state.maxPoints,
      ratio: r,
      percent: pctOf(r),
      redCount: reds.length,
      yellowCount: yellows.length,
      yellowOpen: yellows.filter(function (f) { return f.status === 'open'; }).length,
      yellowResolved: yellows.filter(function (f) { return f.status === 'resolved'; }).length,
      yellowKept: yellows.filter(function (f) { return f.status === 'kept'; }).length,
      yellowDeduction: yellows.length * d,
      trayDeduction: trayDed,
      missingCount: missingList.length,
      missingTools: missingList,
      byChallenge: bs,
      reasons: reasons
    };
  }

  /** Lưu vào sessionStorage – bỏ qua an toàn nếu môi trường không có. */
  function saveSession(key, state) {
    try { if (typeof sessionStorage !== 'undefined') sessionStorage.setItem(key, JSON.stringify(state)); } catch (e) {}
  }
  function loadSession(key, content) {
    try {
      if (typeof sessionStorage === 'undefined') return null;
      var raw = sessionStorage.getItem(key);
      if (!raw) return null;
      var s = JSON.parse(raw);
      if (!s || s.schema !== content.schemaVersion || typeof s.stepIndex !== 'number') return null;
      if (s.mode === 'full' && (typeof s.challengeIndex !== 'number' || s.challengeIndex < 0 || s.challengeIndex > 3)) return null;
      // Phiên cũ có thể còn maxPoints/threshold cũ (vd 54) sau khi chốt tổng điểm mới → luôn đồng bộ theo content.
      var sc = (content && content.scoring) || {};
      if (s.mode === 'full' && typeof sc.maxPointsTotal === 'number') s.maxPoints = sc.maxPointsTotal;
      if (typeof sc.passThreshold === 'number') s.threshold = sc.passThreshold;
      return s;
    } catch (e) { return null; }
  }
  function clearSession(key) {
    try { if (typeof sessionStorage !== 'undefined') sessionStorage.removeItem(key); } catch (e) {}
  }

  /** Ghi "Sổ học tập" trên máy (localStorage) – chỉ ghi điểm, không dữ liệu cá nhân. */
  function recordJournal(key, entry) {
    try {
      if (typeof localStorage === 'undefined') return [];
      var list = [];
      try { list = JSON.parse(localStorage.getItem(key) || '[]'); } catch (e) { list = []; }
      if (!Array.isArray(list)) list = [];
      list.unshift(entry);
      list = list.slice(0, 10);
      localStorage.setItem(key, JSON.stringify(list));
      return list;
    } catch (e) { return []; }
  }
  function readJournal(key) {
    try {
      if (typeof localStorage === 'undefined') return [];
      var list = JSON.parse(localStorage.getItem(key) || '[]');
      return Array.isArray(list) ? list : [];
    } catch (e) { return []; }
  }

  return {
    createState: createState,
    flagDef: flagDef,
    findFlag: findFlag,
    issueFlag: issueFlag,
    resolveYellow: resolveYellow,
    keepYellow: keepYellow,
    yellowFlags: yellowFlags,
    redFlags: redFlags,
    ensureTray: ensureTray,
    trayQty: trayQty,
    trayMissing: trayMissing,
    missingTools: missingTools,
    phaseOfStepId: phaseOfStepId,
    deduction: deduction,
    breakdown: breakdown,
    score: score,
    ratio: ratio,
    evaluate: evaluate,
    saveSession: saveSession,
    loadSession: loadSession,
    clearSession: clearSession,
    recordJournal: recordJournal,
    readJournal: readJournal
  };
});
