/* CSS interpolates the cover. The simulation owns step state, scoring and storage. */
window.Crayon = (() => {
  'use strict';
  const byId = id => document.getElementById(id);
  const stage = byId('stage');
  const compact = stage.querySelector('.compact-body');
  const detail = byId('detailBody');
  const start = byId('startBtn');
  const close = byId('closeBtn');
  const sun = byId('sunBtn');
  const drop = byId('dropBtn');
  const toast = byId('toast');
  const bubble = byId('bubble');
  const app = byId('app');
  const coverTools = stage.querySelector('.cover-tools');
  const content = window.NPSIM_CONTENT;
  const tips = [
    'Vệ sinh tay trước khi tiếp xúc với người bệnh nhé!',
    'Dùng câu hỏi mở để hỏi họ tên, năm sinh và địa chỉ.',
    'Khi kiểm tra túi máu, nhớ xem cả nhãn và chất lượng túi.',
    'Trong ca này, hãy theo dõi sát người bệnh trong 15 phút đầu.'
  ];
  let tipIndex = 0;
  let timer;

  function dismiss() {
    clearTimeout(timer);
    bubble.classList.remove('is-on');
    toast.classList.remove('is-on');
  }

  function say(message, target = toast) {
    dismiss();
    target.textContent = message;
    target.classList.add('is-on');
    timer = setTimeout(dismiss, 4600);
  }

  let opener = start;
  function showDetail(open, trigger = start, chapterIndex) {
    dismiss();
    if (open) opener = trigger;
    stage.scrollTop = 0;
    stage.classList.toggle('is-open', open);
    detail.inert = !open;
    compact.inert = open;
    coverTools.inert = open;
    start.setAttribute('aria-expanded', String(open));
    if (open) {
      const stops = route.querySelectorAll('details');
      stops.forEach((stop, index) => { stop.open = index === chapterIndex; });
      detail.scrollTop = 0;
      const selected = stops[chapterIndex]?.querySelector('summary');
      (selected || close).focus({ preventScroll: true });
      if (selected) selected.scrollIntoView({ block: 'start' });
    } else {
      opener.focus({ preventScroll: true });
      opener.scrollIntoView({ block: 'nearest' });
    }
  }

  function showScreen(screen) {
    const playing = screen !== 'briefing';
    dismiss();
    stage.inert = playing;
    app.inert = !playing;
    document.body.classList.toggle('practicing', playing);
    if (!playing && stage.classList.contains('is-open')) showDetail(false);
    if (!playing) byId('toast-root').replaceChildren();
  }

  // The outline follows the actual step list, including the optional step and tray scoring.
  const route = byId('route');
  function addStop(number, title, meta, description) {
    const item = document.createElement('li');
    const badge = document.createElement('span');
    badge.className = 'stop-mark';
    badge.textContent = number;
    const panel = document.createElement('details');
    const summary = document.createElement('summary');
    const note = document.createElement('span');
    note.textContent = meta;
    summary.append(title, note);
    panel.append(summary, description);
    item.append(badge, panel);
    route.append(item);
  }
  content.scoring.breakdown.forEach(({label, maxPoints}, index) => {
    const {steps} = content['challenge' + (index + 1)];
    const list = document.createElement('ol');
    for (const step of steps) {
      const row = document.createElement('li');
      row.textContent = step.title;
      list.append(row);
    }
    addStop(index + 1, label.split(' – ').pop(), steps.length + ' bước · ' + maxPoints + ' điểm', list);
  });
  const finalNote = document.createElement('p');
  finalNote.textContent = 'Xem điểm từng chặng, các cờ đã ghi, gợi ý ôn tập và ba câu hỏi suy ngẫm. Sổ học tập lưu kết quả một lần cho mỗi lượt.';
  addStop(5, 'Kết quả', 'ĐẠT hoặc RỚT', finalNote);

  stage.querySelectorAll('.home-ch button').forEach((button, index) => {
    button.setAttribute('aria-label', 'Xem chặng ' + (index + 1) + ' · ' + content.phases[index].name);
    button.setAttribute('aria-controls', 'detailBody');
    button.addEventListener('click', () => showDetail(true, button, index));
  });

  byId('guideBtn').addEventListener('click', () => {
    dismiss();
    window.NPSimUI.openModal({
      title: 'Cách chơi',
      bodyHtml: '<ol class="guide-list">' +
        '<li>Đọc hồ sơ người bệnh và y lệnh. Bấm vào số của từng chặng để xem trước các bước.</li>' +
        '<li>Chọn <b>Vào chặng 1</b> và thực hiện 4 chặng theo thứ tự. Bấm <b>?</b> khi cần gợi ý, hoặc <b>Tạm dừng</b> để nghỉ.</li>' +
        '<li>Để đạt, bạn cần ít nhất <b>80%</b> trong tổng số <b>53 điểm</b> và không có cờ đỏ. Xem điểm từng chặng ở cuối lượt.</li></ol>' +
        '<div class="guide-flags">' + stage.querySelector('.flag-legend').innerHTML + '</div>',
      note: 'Mỗi dụng cụ còn thiếu khi chốt mâm bị trừ 1 điểm. Lấy đủ dụng cụ sẽ được cộng lại điểm.',
      buttons: [{ label: 'Đã hiểu', variant: 'btn-primary' }]
    });
  });

  drop.addEventListener('click', () => {
    say(tips[tipIndex++ % tips.length], detail.inert ? bubble : toast);
    drop.classList.remove('is-hop');
    void drop.offsetWidth;
    drop.classList.add('is-hop');
  });
  drop.addEventListener('animationend', event => {
    if (event.animationName === 'mascot-hop') drop.classList.remove('is-hop');
  });
  stage.querySelectorAll('.flag-btn').forEach(btn => {
    btn.addEventListener('click', () => say(btn.dataset.tip));
  });
  sun.addEventListener('click', () => {
    const dusk = document.body.classList.toggle('dusk');
    sun.setAttribute('aria-pressed', String(dusk));
    sun.setAttribute('aria-label', dusk ? 'Chuyển sang nắng sớm' : 'Chuyển sang ánh chiều');
    say(dusk ? 'Chiều xuống trên cánh đồng.' : 'Nắng sớm trở lại.');
  });
  start.addEventListener('click', () => showDetail(true));
  close.addEventListener('click', () => showDetail(false));
  document.addEventListener('keydown', event => {
    if (event.key !== 'Escape' || event.defaultPrevented || stage.inert) return;
    if (!detail.inert) showDetail(false);
    else dismiss();
  });
  return { showScreen };
})();
