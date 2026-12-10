/* 2.52.3: 📻 Radio Tổng Tài trên TV (Samsung, Android TV) — chạy ngay trong app, dùng nhạc của trang Nhạc.
   Remote: ◀ ▶ đổi đài · OK dừng / phát · ▲ ▼ bài trước / sau · Back thoát. Cứ 2 bài có một chuyện vui tổng tài. */
(function (w, d) {
  'use strict';
  var Q = {"Tổng Tài Lạnh Lùng": "Anh không giỏi nói lời yêu. Nhưng em đi đâu, anh cũng sẽ đi theo.", "Đêm Mưa Trên Mái Nhà Hào Môn": "Cả thế giới phản đối cũng được. Chỉ cần em không buông tay anh.", "Chủ Tịch Giả Nghèo": "Lúc anh chẳng có gì, em vẫn ở lại. Từ nay, những gì anh có đều là của em.", "Một Mái Nhà Có Em": "Anh có cả tòa nhà trăm tầng, nhưng nhà của anh là nơi có em.", "Hợp Đồng Hôn Nhân Trăm Tỷ": "Hợp đồng hết hạn rồi. Nhưng anh không muốn ký tên vào cuộc đời ai khác ngoài em.", "Chỉ Cần Em Ở Lại": "Anh có thể mất tất cả. Chỉ xin em đừng là thứ anh đánh mất.", "Cưng Chiều Vợ Nhỏ": "Em chỉ cần cười thôi. Mọi chuyện còn lại để anh lo.", "Ly Hôn Rồi Mới Biết": "Ngày ký đơn ly hôn, anh tưởng mình được tự do. Hóa ra là mất em.", "Thiên Kim Thật Trở Về": "Cô ấy không cần chiếc ghế của các người. Cô ấy chính là chủ nhân của nơi này.", "Tổng Tài Cũng Biết Đau": "Đừng nhìn anh như vậy. Anh cũng biết đau, chỉ là chưa từng nói ra.", "Gặp Lại Sau Năm Năm": "Năm năm qua anh tìm em khắp nơi. Lần này, anh không để em đi nữa.", "Báo Thù Kiêu Hãnh": "Ai làm em khóc, anh sẽ để họ trả giá gấp mười lần.", "Tim Em Vẫn Chọn Anh": "Em có thể nói dối cả thế giới, nhưng ánh mắt em không lừa được anh.", "Trùng Sinh Giữa Hào Môn": "Kiếp trước anh để lỡ em. Kiếp này, anh sẽ đến trước.", "Vợ Yêu Đừng Chạy": "Em chạy đi đâu cũng được. Anh đã mua hết những con đường đó rồi.", "Thư Ký Nhỏ Của Tổng Tài": "Hồ sơ nào cũng có thể đợi. Riêng cà phê em pha, anh không đợi được.", "Tổng Tài Ở Rể": "Họ cười anh là con rể vô dụng. Không sao, anh chỉ cần em tin anh.", "Tổng Tài Bá Đạo Yêu Em": "Nguyên tắc của anh rất đơn giản: em là ngoại lệ duy nhất.", "Tổng Tài Yếu Lòng Vì Em": "Cả đời anh chưa từng cúi đầu trước ai. Trừ em.", "Vợ Cũ Kiêu Hãnh": "Anh từng nghĩ em không thể sống thiếu anh. Giờ anh mới là người không sống thiếu em được."};
  var JOKES = ["Tổng tài ra lệnh cho thư ký: Mua cho tôi cả công ty cà phê dưới lầu. Thư ký hỏi: Sao vậy sếp? Tổng tài đáp: Hôm qua cô ấy xếp hàng mười phút mới mua được một ly.", "Vợ tổng tài nói: Anh ơi, em muốn ngắm sao. Sáng hôm sau, cả thành phố bị cúp điện một tiếng. Tổng tài giải thích: Đèn thành phố sáng quá, che mất sao của em.", "Tổng tài đi siêu thị lần đầu tiên. Nhân viên hỏi: Anh có thẻ thành viên không? Tổng tài trả lời: Không, nhưng tôi có cả cái siêu thị này. Từ hôm nay.", "Thư ký báo: Sếp ơi, cổ phiếu tăng mười phần trăm. Tổng tài vẫn lạnh lùng. Thư ký báo tiếp: Phu nhân vừa nhắn tin. Tổng tài đứng bật dậy, làm đổ cả ly cà phê.", "Tổng tài học nấu ăn để làm vợ bất ngờ. Ba tiếng sau, cả tòa nhà được sơ tán. Món trứng chiên vẫn chưa xong.", "Vợ tổng tài than: Đi bộ mỏi chân quá. Tuần sau, cả con phố có thang cuốn. Người dân rất vui, chỉ có người bán nước mía hơi buồn.", "Tổng tài cãi nhau với vợ, tuyên bố sẽ im lặng ba ngày. Mười phút sau, anh nhắn tin: Em ăn cơm chưa? Ba ngày của tổng tài ngắn hơn ba ngày của người thường.", "Mẹ chồng đưa cho con dâu tấm séc: Cầm lấy năm trăm triệu, rời xa con trai tôi. Cô gái cười: Dạ, con trai bác vừa đưa con năm tỷ để con đừng đi.", "Tổng tài hỏi trợ lý: Làm sao để cô ấy không giận nữa? Trợ lý đáp: Sếp thử xin lỗi xem. Tổng tài suy nghĩ một hồi rồi nói: Khó quá, mua cho cô ấy một hòn đảo được không?", "Vợ nói: Em không cần gì cả, chỉ cần anh về sớm. Tổng tài lập tức cho cả công ty nghỉ làm lúc bốn giờ chiều. Nhân viên lập bàn thờ cảm ơn phu nhân.", "Tổng tài đi xem mắt, cô gái hỏi: Anh làm nghề gì? Tổng tài đáp: Làm chủ. Cô gái hỏi tiếp: Chủ gì? Tổng tài nghĩ một lúc: Chủ yếu là ký tên.", "Tổng tài bị cảm, bác sĩ dặn nghỉ ngơi. Anh họp trực tuyến từ trên giường, tay cầm khăn giấy, mặt vẫn lạnh lùng. Cả phòng họp không ai dám cười, trừ con mèo của phu nhân.", "Con trai tổng tài hỏi: Ba ơi, sao ba giàu vậy? Tổng tài đáp: Vì ba làm việc chăm chỉ. Con hỏi tiếp: Vậy sao mẹ quản lý hết tiền của ba? Tổng tài im lặng rất lâu.", "Trợ lý hỏi: Sếp, tối nay họp với đối tác hay đi ăn với phu nhân? Tổng tài không trả lời, chỉ lặng lẽ hủy hợp đồng hai trăm tỷ.", "Tổng tài muốn tỏ ra lãng mạn, thuê một trăm chiếc máy bay xếp chữ Anh Yêu Em. Gió thổi mạnh, trên trời chỉ còn lại chữ: Anh Yếu Em."];
  var STN = [
    { f: 89.5, n: '💕 Ngọt ngào', t: ['Chủ Tịch Giả Nghèo', 'Một Mái Nhà Có Em', 'Hợp Đồng Hôn Nhân Trăm Tỷ', 'Cưng Chiều Vợ Nhỏ', 'Thư Ký Nhỏ Của Tổng Tài', 'Tổng Tài Bá Đạo Yêu Em', 'Vợ Yêu Đừng Chạy', 'Tổng Tài Yếu Lòng Vì Em'] },
    { f: 94.3, n: '😤 Hả giận', t: ['Báo Thù Kiêu Hãnh', 'Thiên Kim Thật Trở Về', 'Tổng Tài Ở Rể', 'Vợ Cũ Kiêu Hãnh', 'Trùng Sinh Giữa Hào Môn'] },
    { f: 99.9, n: '👑 Tổng Tài FM', t: null },
    { f: 102.5, n: '😭 Muốn khóc', t: ['Ly Hôn Rồi Mới Biết', 'Chỉ Cần Em Ở Lại', 'Tổng Tài Cũng Biết Đau', 'Tim Em Vẫn Chọn Anh', 'Gặp Lại Sau Năm Năm'] },
    { f: 106.1, n: '🌙 Đêm khuya', t: ['Đêm Mưa Trên Mái Nhà Hào Môn', 'Tổng Tài Lạnh Lùng', 'Tổng Tài Yếu Lòng Vì Em', 'Một Mái Nhà Có Em', 'Tim Em Vẫn Chọn Anh', 'Chỉ Cần Em Ở Lại'] }
  ];
  var MIN = 87.5, MAX = 108, PX = 9;
  var V = null;   // màn hình đang mở
  function S() { return w.Music && w.Music.S; }
  function el(t, c, x) { var e = d.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; return e; }
  function keep(k, v) { try { if (v === undefined) return w.Store.keep('radio.' + k); w.Store.keep('radio.' + k, v); } catch (e) { return null; } }
  function prog() {
    var h = new Date().getHours();
    return h >= 5 && h < 11 ? { t: 'Chương trình sáng · 5–11 giờ', n: '☕ Cà phê với tổng tài', night: false } : h >= 11 && h < 18 ? { t: 'Chương trình chiều · 11–18 giờ', n: '🌤 Chiều thư giãn', night: false } : h >= 18 && h < 21 ? { t: 'Chương trình tối · 18–21 giờ', n: '🌆 Tối bên nhau', night: true } : { t: 'Chương trình khuya · 21–5 giờ', n: '🌙 Đêm khuya tâm sự', night: true };
  }
  function songs() { return (S() && S().all()) || []; }
  function pool(st) { var all = songs(), ids = []; all.forEach(function (x, i) { if (!st.t || st.t.indexOf(x.title) >= 0) ids.push(i); }); if (ids.length < 2) ids = all.map(function (x, i) { return i; }); return ids; }

  function view() {
    var v = w.UI.view(); v.classList.add('rtv');
    var st = STN[2], sf = +keep('f'); STN.forEach(function (x) { if (x.f === sf) st = x; });
    var cur = st.f, recent = [], played = 0, ji = +(keep('ji') || 0), lastIdx = -1, timers = [];
    var bg = el('div', 'rtvbg'); v.appendChild(bg);
    var top = el('div', 'rtvtop');
    top.innerHTML = '<span class="rtvair"><i></i>ON AIR</span><span class="rtvfm">FM <b></b> · Tổng Tài</span><span class="rtvlis"></span>';
    v.appendChild(top);
    var pg = el('div', 'rtvprog'); v.appendChild(pg);
    var main = el('div', 'rtvmain'); v.appendChild(main);
    var left = el('div', 'rtvl'), right = el('div', 'rtvr'); main.appendChild(left); main.appendChild(right);
    var stage = el('div', 'rtvstage'); stage.innerHTML = '<div class="rtvdsw"><div class="rtvdisc"><div class="rtvlbl"></div><div class="rtvshine"></div></div></div><div class="rtvarm"><i></i></div>'; left.appendChild(stage);
    var ttl = el('div', 'rtvtitle'), qt = el('div', 'rtvquote'), cv = el('canvas', 'rtvwave');
    right.appendChild(ttl); right.appendChild(qt); right.appendChild(cv);
    var tun = el('div', 'rtvtuner'), sc = el('div', 'rtvscale'), nd = el('div', 'rtvneedle'); tun.appendChild(sc); tun.appendChild(nd); right.appendChild(tun);
    var ctl = el('div', 'rtvctl'), bp = el('div', 'rtvb f', '⏮'), bpl = el('div', 'rtvb big f', '▶'), bn = el('div', 'rtvb f', '⏭');
    bp._ok = function () { prev(); }; bpl._ok = function () { toggle(); }; bn._ok = function () { next(); };
    ctl.appendChild(bp); ctl.appendChild(bpl); ctl.appendChild(bn); right.appendChild(ctl);
    var touch = !(w.tizen || w.AndroidApp);   // 2.65.1: web / Tesla / điện thoại: có nút đổi đài và chạm thang tần số để đổi đài
    if (touch) {
      var sl = el('div', 'rtvb rtvst f', '◀ Đài'), sr = el('div', 'rtvb rtvst f', 'Đài ▶');
      sl._ok = function () { station(-1); }; sr._ok = function () { station(1); };
      ctl.insertBefore(sl, bp); ctl.appendChild(sr);
      tun.addEventListener('click', function (e) { var r = tun.getBoundingClientRect(); station(e.clientX < r.left + r.width / 2 ? -1 : 1); });
    }
    var hint = el('div', 'rtvhint'); hint.innerHTML = (w.tizen || w.AndroidApp) ? '<span><b>◀ ▶</b>Đổi đài</span><span><b>OK</b>Dừng / Phát</span><span><b>▲ ▼</b>Bài trước / sau</span><span><b>Back</b>Thoát Radio</span>' : '<span><b>◀ Đài · Đài ▶</b>Đổi đài (hoặc chạm hai bên thang tần số)</span><span><b>⏮ ⏭</b>Bài trước / sau</span>'; v.appendChild(hint);
    var joke = el('div', 'rtvjoke'); v.appendChild(joke);
    // thang tần số
    sc.style.width = ((MAX - MIN) * 10 * PX + 600) + 'px';
    var h = '';
    for (var f = MIN * 10; f <= MAX * 10; f++) { var x = 300 + (f - MIN * 10) * PX; h += '<i class="' + (f % 10 === 0 ? 'l' : f % 5 === 0 ? '' : 's') + '" style="left:' + x + 'px"></i>'; if (f % 20 === 0) h += '<em style="left:' + x + 'px">' + f / 10 + '</em>'; }
    sc.innerHTML = h;
    STN.forEach(function (s) { var e = el('div', 'rtvstn', s.n); e.style.left = (300 + (s.f - MIN) * 10 * PX) + 'px'; s.el = e; sc.appendChild(e); });
    function place() {
      sc.style.transform = 'translateX(' + (tun.clientWidth / 2 - 300 - (cur - MIN) * 10 * PX) + 'px)';
      top.querySelector('.rtvfm b').textContent = cur.toFixed(1);
      STN.forEach(function (s) { s.el.classList.toggle('on', s === st); });
    }
    function paintProg() { var p = prog(); v.classList.toggle('night', p.night); pg.innerHTML = ''; pg.appendChild(el('small', '', p.t)); pg.appendChild(el('b', '', st.t ? st.n : p.n)); }
    function animTo(f, cb) { var a = cur, t0 = Date.now(); (function stp() { var p = Math.min(1, (Date.now() - t0) / 420), e = 1 - Math.pow(1 - p, 3); cur = a + (f - a) * e; place(); if (p < 1) setTimeout(stp, 16); else if (cb) cb(); })(); }
    function station(dir) {
      var i = STN.indexOf(st), n = STN[(i + dir + STN.length) % STN.length];
      st = n; keep('f', n.f); tun.classList.add('noise'); animTo(n.f, function () { tun.classList.remove('noise'); paintProg(); goNext(); live(); });
    }
    function pick() {
      var ids = pool(st), c = S().index(), cand = ids.filter(function (i) { return recent.indexOf(i) < 0 && i !== c; });
      if (!cand.length) cand = ids.filter(function (i) { return i !== c; }); if (!cand.length) cand = ids;
      return cand[Math.floor(Math.random() * cand.length)];
    }
    function goNext() { if (!songs().length) return; var i = pick(); recent.push(i); if (recent.length > 4) recent.shift(); S().play(i); }
    function next() { goNext(); }
    function prev() { var s = S(); if (s.time() > 4) { s.seek(0); return; } var i = recent.length > 1 ? recent[recent.length - 2] : pick(); s.play(i); }
    function toggle() { var s = S(); if (s.index() < 0) { goNext(); return; } s.toggle(); }
    // hết bài: cứ 2 bài thì có một chuyện vui
    function ended() {
      played++; goNext();
      if (played % 2 === 0 && JOKES.length) showJoke();
      return true;
    }
    function showJoke() {
      var t = JOKES[ji % JOKES.length]; ji++; keep('ji', ji);
      joke.innerHTML = ''; var hd = el('div', 'rtvjh'); hd.innerHTML = '<span class="av">👑</span><b>Chuyện vui tổng tài</b>'; joke.appendChild(hd);
      var parts = t.match(/[^.!?]+[.!?]?/g).map(function (x) { return x.trim(); }).filter(Boolean);
      joke.classList.add('on');
      parts.forEach(function (p, i) { timers.push(setTimeout(function () { var b = el('div', 'rtvbub', p); joke.appendChild(b); }, 600 + i * 1800)); });
      timers.push(setTimeout(function () { joke.classList.remove('on'); }, 1400 + parts.length * 1800 + 5000));
    }
    function quoteFor(sg) { if (sg && Q[sg.title]) return Q[sg.title]; try { var q = w.Quotes; if (q && q.count) return q.get(Math.floor(Math.random() * q.count)).text; } catch (e) { /* bỏ qua */ } return ''; }
    function showSong() {
      var s = S(), i = s.index(), sg = s.song(i);
      if (!sg) { ttl.textContent = songs().length ? 'Bấm OK để nghe Radio' : 'Đang tải danh sách nhạc…'; qt.textContent = ''; return; }
      ttl.textContent = sg.title;
      qt.innerHTML = ''; var q = quoteFor(sg);
      if (q) ('“' + q + '”').split('').forEach(function (c, k) { var sp = el('span', 'c', c); sp.style.animationDelay = (0.5 + k * 0.03) + 's'; qt.appendChild(sp); });
      var dsw = stage.querySelector('.rtvdsw'); dsw.classList.remove('rin'); void dsw.offsetWidth; dsw.classList.add('rin');
      var lbl = stage.querySelector('.rtvlbl'), im = sg.cover || '';
      try { if (!im && w.Api && w.Api.pool) { var P = w.Api.pool().filter(function (x) { return x.thumb; }); if (P.length) im = P[(i * 7) % P.length].thumb; } } catch (e) { /* bỏ qua */ }
      if (im) { lbl.style.backgroundImage = 'url("' + String(im).replace(/"/g, '') + '")'; lbl.classList.add('im'); } else { lbl.style.backgroundImage = ''; lbl.classList.remove('im'); }
    }
    // số người đang nghe Radio (gộp với trang Nhạc Tổng Tài)
    var lvT = 0;
    function live() {
      var u = String((w.Settings && w.Settings.get('STATS_URL')) || (w.APP_CONFIG || {}).STATS_URL || '').replace(/\/+$/, ''); if (!u) return;
      var s = S(), sg = s.song(s.index()), dv = ''; try { dv = localStorage.getItem('tt.devid') || ''; } catch (e) { /* bỏ qua */ }
      if (!/^[A-Za-z0-9]{8,40}$/.test(dv)) dv = 'tv' + Math.random().toString(36).slice(2, 12);
      var slug = sg ? String(sg.file || sg.title).replace(/\.[a-z0-9]+$/i, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') : '';
      fetch(u + '/nhac/on', { method: 'POST', headers: { 'Content-Type': 'text/plain' }, body: JSON.stringify({ d: dv.replace(/[^A-Za-z0-9]/g, ''), s: slug, st: st.f.toFixed(1), p: s.paused() ? 0 : 1 }) })
        .then(function (r) { return r.json(); }).then(function (j) {
          if (!j || !j.ok) return; var r = j.r || 0, lb = top.querySelector('.rtvlis');
          lb.textContent = r > 0 ? '● ' + r + ' đang nghe Radio' : '';
          STN.forEach(function (x) { var c = (j.st || {})[x.f.toFixed(1)] || 0; x.el.textContent = x.n + (c ? ' · 🎧' + c : ''); });
        }).catch(function () {});
    }
    // sóng nhạc + vòng lặp
    var cx = cv.getContext('2d'), N = 56, hh = [], tt = 0; for (var k = 0; k < N; k++) hh.push(0);
    function draw() {
      if (!V) return;
      if (!d.body.contains(v)) { v._leave(); return; }
      var W2 = cv.clientWidth, H2 = cv.clientHeight; if (cv.width !== W2) { cv.width = W2; cv.height = H2; }
      cx.clearRect(0, 0, W2, H2); tt += 0.06;
      var playing = !S().paused(), g = cx.createLinearGradient(0, 0, W2, 0), night = v.classList.contains('night');
      g.addColorStop(0, night ? '#FF7AB6' : '#FF7A1C'); g.addColorStop(0.5, night ? '#C9A7FF' : '#FFB547'); g.addColorStop(1, night ? '#FF7AB6' : '#FF7A1C'); cx.fillStyle = g;
      var bw = W2 / N;
      for (var i = 0; i < N; i++) { var m = Math.sin(i / N * Math.PI), tgt = playing ? (0.25 + 0.75 * Math.abs(Math.sin(tt * 1.7 + i * 0.45) * Math.sin(tt * 0.9 + i * 0.21)) + Math.random() * 0.2) * m : 0.06; hh[i] += (tgt - hh[i]) * 0.25; var b = Math.max(4, hh[i] * H2 * 0.9); cx.fillRect(i * bw + bw * 0.22, (H2 - b) / 2, bw * 0.56, b); }
      stage.classList.toggle('spin', playing); bpl.textContent = playing ? '❚❚' : '▶';
      if (!v._started && songs().length) { v._started = true; if (S().index() < 0 || S().paused()) goNext(); }
      var i2 = S().index(); if (i2 !== lastIdx) { lastIdx = i2; showSong(); }
      timers.raf = setTimeout(draw, 50);
    }
    v.onKeyHook = function (k) {
      if (k === 37) { station(-1); return true; }
      if (k === 39) { station(1); return true; }
      if (k === 38 || k === 412) { prev(); return true; }
      if (k === 40 || k === 417) { next(); return true; }
      if (k === 13 || k === 415 || k === 19 || k === 10252) { toggle(); return true; }
      return false;
    };
    v._enter = function () { V = v; setTimeout(function () { try { if (w.Nav && w.Nav.focus) w.Nav.focus(bpl); } catch (e) { /* bỏ qua */ } }, 120); place(); paintProg(); showSong(); draw(); if (!songs().length) try { S().load(); } catch (e) { /* bỏ qua */ } lvT = setInterval(live, 90e3); setTimeout(live, 2500); };
    v._leave = function () { V = null; clearInterval(lvT); clearTimeout(timers.raf); timers.forEach(clearTimeout); try { S().stop(); } catch (e) { /* bỏ qua */ } };
    w.RadioTV.ended = function () { return V === v ? ended() : false; };
    setTimeout(function () { if (!V) v._enter(); }, 60);
    return { el: v, name: 'radio', onKeyHook: v.onKeyHook, onLeave: v._leave };
  }
  w.RadioTV = { view: view, ended: function () { return false; } };
})(window, document);
