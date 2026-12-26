/* NPSim – engine.js (thuần logic, không đụng DOM)
   Cơ chế cờ vàng / cờ đỏ theo NPSim_QuyTac_CoVaChamDiem_v0.1.md.
   Dùng được cả trong trình duyệt (window.NPSimEngine) lẫn Node (require). */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.NPSimEngine = factory();
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  var EPS = 1e-9;

  function createState(content) {
    var scoring = content.scoring || {};
    return {
      schema: content.schemaVersion,
      screen: 'briefing', // briefing | step | summary
      stepIndex: 0,
      maxPoints: typeof scoring.maxPointsP1 === 'number' ? scoring.maxPointsP1 : 8,
      threshold: typeof scoring.passThreshold === 'number' ? scoring.passThreshold : 0.8,
      flags: [], // { id, kind: 'yellow'|'red', stepId, status, message, extra }
      completed: {}, // stepId -> true
      steps: {}, // stepId -> dữ liệu nháp của từng bước
      attempts: 0
    };
  }

  function flagDef(content, id) {
    var list = content.flagCatalog || [];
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

  /** Mọi cờ vàng (đã sửa, chưa sửa hay còn treo) đều tốn 1 điểm. */
  function deduction(state, content) {
    var d = typeof content !== 'undefined' && content && content.scoring && content.scoring.yellowFlag
      ? content.scoring.yellowFlag.deduction : 1;
    return yellowFlags(state).length * d + (state.otherDeduction || 0);
  }

  function score(state, content) {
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
    var reasons = [];
    if (reds.length > 0) {
      reasons.push('Có ' + reds.length + ' cờ đỏ (lỗi điểm liệt): ' + reds.map(function (f) { return f.id; }).join(', '));
    }
    if (r + EPS < threshold) {
      reasons.push('Tỉ lệ ' + Math.round(r * 100) + '% < ngưỡng ' + Math.round(threshold * 100) + '%');
    }
    return {
      status: reasons.length ? 'ROT' : 'DAT',
      score: s,
      maxPoints: state.maxPoints,
      ratio: r,
      percent: Math.round(r * 100),
      redCount: reds.length,
      yellowCount: yellows.length,
      yellowOpen: yellows.filter(function (f) { return f.status === 'open'; }).length,
      yellowResolved: yellows.filter(function (f) { return f.status === 'resolved'; }).length,
      yellowKept: yellows.filter(function (f) { return f.status === 'kept'; }).length,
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
    deduction: deduction,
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
