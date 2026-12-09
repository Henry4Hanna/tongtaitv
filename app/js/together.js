/* 2.52.0: 📡 Xem chung từ xa — hai nhà ở hai nơi cùng xem một phim, đồng bộ chạy / dừng / tua, thả emoji và câu nhanh.
   Cần máy chủ thống kê (STATS_URL). Phòng mã 4 số, sống 6 tiếng. Máy chủ chỉ giữ: phim, trạng thái phát, tên hồ sơ, hình thú, emoji / câu nhanh. */
(function (w, d) {
  'use strict';
  var R = null, pollT = 0, loopT = 0, hbT = 0, busy = false, lastPos = -1, lastAt = 0, sheet = null;
  var EMO = ['❤️', '😂', '😭', '😡', '🔥'], QUICK = ['Hay quá!', 'Chờ chút', 'Tua lại đi', 'Hả giận!', 'Thương quá', 'Đi ngủ thôi'];
  function C() { return w.APP_CONFIG || {}; }
  function base() { var u = String((w.Settings && w.Settings.get('STATS_URL')) || C().STATS_URL || '').trim(); return u.replace(/\/+$/, ''); }
  function devId() { var v = ''; try { v = localStorage.getItem('tt.devid') || ''; } catch (e) { /* bỏ qua */ } if (!v) { v = 'd' + Date.now().toString(36) + Math.random().toString(36).slice(2, 8); try { localStorage.setItem('tt.devid', v); } catch (e) { /* bỏ qua */ } } return v; }
  function mid() { var p = ''; try { p = w.Store.profile() || 'g'; } catch (e) { p = 'g'; } return (devId() + '_' + p).replace(/[^A-Za-z0-9_-]/g, '').slice(0, 64); }
  function meName() { try { return w.Store.profileName() || 'Khách'; } catch (e) { return 'Khách'; } }
  function meAv() { try { var p = w.Store.profile(), x = w.Store.profiles().filter(function (y) { return y.id === p; })[0]; return x && x.av != null ? x.av : 0; } catch (e) { return 0; } }
  function TV() { return !!(w.tizen || w.AndroidApp); }
  function el(t, c, x) { var e = d.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; return e; }
  function fmt(t) { t = Math.max(0, Math.round(t || 0)); var h = Math.floor(t / 3600), m = Math.floor(t % 3600 / 60), s = t % 60; return (h ? h + ':' + (m < 10 ? '0' : '') : '') + m + ':' + (s < 10 ? '0' : '') + s; }
  function avEl(av, cls) { try { if (w.Screens && w.Screens.avatarEl) return w.Screens.avatarEl({ av: av, name: '' }, cls || 'sm'); } catch (e) { /* bỏ qua */ } return el('span', 'tgav0', '🙂'); }
  function api(body) {
    var u = base(); if (!u) return Promise.reject(new Error('nobase'));
    return fetch(u + '/room', { method: 'POST', headers: { 'Content-Type': 'text/plain' }, body: JSON.stringify(body) }).then(function (r) { return r.json(); });
  }
  function appUrl() {
    var h = location.hostname || '';
    if (/(^|\.)tongtaitv\.com$/.test(h)) return 'https://tongtaitv.com/app/';
    if (/github\.io$/.test(h)) return location.origin + location.pathname.replace(/[^\/]*$/, '');
    return 'https://tongtaitv.com/app/';
  }
  function inviteUrl(code) { return appUrl() + '#room=' + code; }
  function filmOf(it) { it = it || {}; return { id: String(it.id || ''), t: String(it.title || '').slice(0, 160), c: String(it.ch || '').slice(0, 80), i: it.thumb || ('https://i.ytimg.com/vi/' + it.id + '/hqdefault.jpg'), d: Math.round(it.dur || 0) }; }
  function itemOf(f) { return { id: f.id, kind: 'film', title: f.t, ch: f.c, thumb: f.i, hero: 'https://i.ytimg.com/vi/' + f.id + '/maxresdefault.jpg', dur: f.d }; }
  function srvNow() { return Date.now() + (R ? R.off : 0); }
  function expected(st) { if (!st) return 0; return (st.t || 0) + (st.p ? Math.max(0, (srvNow() - st.at) / 1000) : 0); }
  function nameOf(m) { if (!R) return ''; var x = (R.mem || []).filter(function (y) { return y.mid === m; })[0]; return x ? x.name : 'Người kia'; }
  function avOf(m) { if (!R) return 0; var x = (R.mem || []).filter(function (y) { return y.mid === m; })[0]; return x ? x.av : 0; }

  /* ---------- phòng ---------- */
  function start(code, film, st, host) {
    R = { code: code, mid: mid(), film: film, st: st || { p: 0, t: 0, at: Date.now(), seq: 0 }, seq: (st && st.seq) || 0, since: 0, mem: [], off: 0, ign: 0, host: host, opened: false };
    try { w.Store.keep('tgroom', { c: code, at: Date.now() }); } catch (e) { /* bỏ qua */ }
    clearInterval(pollT); clearInterval(loopT); clearInterval(hbT);
    pollT = setInterval(poll, 1500); loopT = setInterval(loop, 1000);
    hbT = setInterval(function () { if (R) api({ a: 'hb', c: R.code, m: R.mid, n: meName(), av: meAv() }).catch(function () {}); }, 12000);
    poll(); paintBar();
  }
  function create(item) {
    if (!base()) { w.UI.toast('Cần máy chủ thống kê (Cài đặt → Máy chủ) để xem chung từ xa'); return; }
    var info = w.Player.tg.info(), t = info.open && info.id === item.id ? info.t : 0, f = filmOf(item);
    try { var pr = w.Store.getProgress && w.Store.getProgress(item.id); if (!t && pr && pr.p > 30 && !(pr.d && pr.p > pr.d - 60)) t = pr.p; } catch (e) { /* bỏ qua */ }
    w.UI.toast('Đang tạo phòng xem chung…');
    api({ a: 'new', m: mid(), n: meName(), av: meAv(), f: f, t: t }).then(function (j) {
      if (!j || !j.ok) throw new Error((j && j.error) || 'x');
      start(j.code, f, { p: 0, t: t, at: Date.now(), seq: 1, by: mid() }, mid());
      openSheet();
    }).catch(function () { w.UI.toast('Chưa tạo được phòng. Kiểm tra mạng hoặc máy chủ (cần dán worker mới).'); });
  }
  function join(code, then) {
    code = String(code || '').replace(/\D/g, '').slice(0, 4);
    if (code.length !== 4) { w.UI.toast('Mã phòng gồm 4 số'); return; }
    if (!base()) { w.UI.toast('Cần máy chủ thống kê để xem chung từ xa'); return; }
    if (R && R.code === code) { openFilm(true); return; }
    if (R) leave(true);
    var u = base();
    fetch(u + '/room?c=' + code + '&m=' + mid() + '&s=0').then(function (r) { return r.json(); }).then(function (j) {
      if (!j || !j.ok) { w.UI.toast('Không tìm thấy phòng ' + code + ' (sai mã hoặc đã hết hạn)'); return; }
      return api({ a: 'join', c: code, m: mid(), n: meName(), av: meAv() }).then(function () {
        start(code, j.film, j.st, j.host); R.off = j.now - Date.now(); R.mem = j.mem || [];
        R.since = (j.ev && j.ev.length) ? j.ev[j.ev.length - 1].id : 0;
        if (then) then(j); else openFilm(true);
      });
    }).catch(function () { w.UI.toast('Không vào được phòng. Kiểm tra mạng.'); });
  }
  function leave(quiet) {
    if (!R) return;
    var r = R; R = null;
    clearInterval(pollT); clearInterval(loopT); clearInterval(hbT);
    try { w.Store.keep('tgroom', null); } catch (e) { /* bỏ qua */ }
    api({ a: 'leave', c: r.code, m: r.mid }).catch(function () {});
    paintBar(); closeSheet();
    if (!quiet) w.UI.toast('Đã rời phòng xem chung');
  }
  function openFilm(gesture) {
    if (!R || !R.film || !R.film.id) return;
    var info = w.Player.tg.info(), t = expected(R.st);
    R.ign = Date.now() + 4000;
    if (info.open && info.id === R.film.id) { w.Player.tg.seek(t); if (R.st.p) w.Player.tg.play(); else w.Player.tg.pause(); paintBar(); return; }
    var it = itemOf(R.film);
    w.Player.open({ items: [it], index: 0, heading: it.title, key: 'v:' + it.id, series: it, startAt: t > 5 ? t : 0 });
    R.opened = true;
    setTimeout(paintBar, 300);
  }
  // gửi trạng thái khi CHÍNH người này bấm chạy / dừng / tua
  function send(p, t, kind, film) {
    if (!R) return;
    var st = { p: p ? 1 : 0, t: t, at: srvNow(), by: R.mid, seq: R.seq };
    R.st = st;
    var body = { a: 'st', c: R.code, m: R.mid, p: st.p, t: t, k: kind || '' };
    if (film) { body.f = film; R.film = film; }
    api(body).then(function (j) { if (j && j.ok && j.st && R) { R.seq = Math.max(R.seq, j.st.seq); R.st.seq = j.st.seq; } }).catch(function () {});
    paintBar();
  }
  function pstate(s) {   // từ trình phát: 1 = đang chạy, 2 = dừng
    if (!R) return;
    var info = w.Player.tg.info(); if (!info.open) return;
    if (info.id !== R.film.id) {   // người này đổi sang phim / tập khác: cả phòng đổi theo
      if (s === 1 && Date.now() > R.ign) send(1, info.t, 'film', filmOf(info.item));
      return;
    }
    if (Date.now() < R.ign) return;   // do app làm theo người khác: không gửi lại
    if (s === 1 && !R.st.p) send(1, info.t);
    else if (s === 2 && R.st.p) send(0, info.t);
  }
  function apply(st, film) {
    if (!R || !st || st.seq <= R.seq) return;
    R.seq = st.seq;
    var by = st.by, filmCh = film && film.id && film.id !== R.film.id;
    if (film && film.id) R.film = film;
    R.st = st;
    if (by === R.mid) return;
    var info = w.Player.tg.info();
    if (filmCh) { if (info.open) openFilm(false); return; }
    if (!info.open || info.id !== R.film.id) return;
    R.ign = Date.now() + 2500;
    var t = expected(st);
    if (Math.abs(info.t - t) > 1.5) w.Player.tg.seek(t);
    if (st.p) w.Player.tg.play(); else w.Player.tg.pause();
    lastPos = t; lastAt = Date.now();
  }
  function poll() {
    if (!R || busy) return;
    if (d.hidden && !w.Player.tg.info().open) return;
    busy = true;
    var r = R;
    fetch(base() + '/room?c=' + r.code + '&m=' + r.mid + '&s=' + r.since).then(function (x) { return x.json(); }).then(function (j) {
      busy = false;
      if (!R || R !== r) return;
      if (!j || !j.ok) { if (j && j.error === 'gone') { leave(true); w.UI.toast('Phòng xem chung đã hết hạn'); } return; }
      R.off = j.now - Date.now(); R.mem = j.mem || []; R.host = j.host;
      apply(j.st, j.film);
      (j.ev || []).forEach(function (e) { if (e.id > R.since) R.since = e.id; if (e.m !== R.mid) showEv(e); });
      paintBar(); paintSheet();
    }).catch(function () { busy = false; });
  }
  // mỗi giây: phát hiện người này tua; giữ đúng giờ với phòng
  function loop() {
    if (!R) return;
    var info = w.Player.tg.info(), now = Date.now();
    if (!info.open || info.id !== R.film.id) { lastPos = -1; return; }
    if (lastPos >= 0 && now > R.ign) {
      var exp = lastPos + (info.p ? (now - lastAt) / 1000 : 0);
      if (Math.abs(info.t - exp) > 3.5) { send(info.p ? 1 : 0, info.t, 'seek'); R.ign = now + 1500; }
    }
    lastPos = info.t; lastAt = now;
    if (now < R.ign || info.st === 3) return;   // đang tải: chờ
    var t = expected(R.st);
    if (R.st.p && !info.p && info.st !== 3 && info.st !== 0) { R.ign = now + 2000; w.Player.tg.play(); }
    else if (!R.st.p && info.p) { R.ign = now + 2000; w.Player.tg.pause(); }
    else if (R.st.p && Math.abs(info.t - t) > 2.5) { R.ign = now + 2000; w.Player.tg.seek(t); }
    paintSync(Math.abs(info.t - t));
  }
  function closed() { paintBar(); }

  /* ---------- giao diện trên trình phát ---------- */
  function pl() { return d.getElementById('player'); }
  var bar = null, tray = null, syncTxt = null;
  function paintBar() {
    var p = pl(); if (!p) return;
    var info = w.Player.tg.info(), show = !!R && info.open;
    if (!show) { if (bar) bar.classList.add('hidden'); if (tray) tray.classList.add('hidden'); paintPill(); return; }
    paintPill();
    if (!bar) {
      bar = el('div', 'tgbar'); bar.onclick = function (e) { e.stopPropagation(); };
      ['touchstart', 'mousedown', 'pointerdown'].forEach(function (n) { bar.addEventListener(n, function (e) { e.stopPropagation(); }); });
      p.appendChild(bar);
      tray = el('div', 'tgtray'); tray.onclick = function (e) { e.stopPropagation(); };
      ['touchstart', 'mousedown', 'pointerdown'].forEach(function (n) { tray.addEventListener(n, function (e) { e.stopPropagation(); }); });
      EMO.forEach(function (x) { var b = el('div', 'tgr e f', x); b._ok = b.onclick = function (ev) { if (ev && ev.stopPropagation) ev.stopPropagation(); react('e', x); }; tray.appendChild(b); });
      QUICK.forEach(function (x) { var b = el('div', 'tgr f', x); b._ok = b.onclick = function (ev) { if (ev && ev.stopPropagation) ev.stopPropagation(); react('q', x); }; tray.appendChild(b); });
      p.appendChild(tray);
    }
    bar.classList.remove('hidden'); tray.classList.remove('hidden');
    bar.innerHTML = '';
    var av = el('div', 'tgavs'); (R.mem || []).slice(0, 5).forEach(function (m) { var a = avEl(m.av, 'sm'); a.classList.add('tga'); a.title = m.name; av.appendChild(a); }); bar.appendChild(av);
    var others = (R.mem || []).filter(function (m) { return m.mid !== R.mid; }).map(function (m) { return m.name; });
    var tx = el('div', 'tgt'); tx.appendChild(el('b', '', others.length ? 'Xem chung với ' + others.slice(0, 3).join(', ') + (others.length > 3 ? '…' : '') : 'Phòng ' + R.code + ' · chờ người vào'));
    syncTxt = el('span', '', others.length ? '● Đồng bộ' : 'Mã phòng ' + R.code); tx.appendChild(syncTxt); bar.appendChild(tx);
    var inv = el('div', 'tgbtn', '➕ Mời'); inv.onclick = function (e) { e.stopPropagation(); openSheet(); }; bar.appendChild(inv);
    var lv = el('div', 'tgbtn', 'Rời'); lv.onclick = function (e) { e.stopPropagation(); leave(); }; bar.appendChild(lv);
  }
  function paintSync(diff) { if (!syncTxt || !R) return; var others = (R.mem || []).length > 1; if (others) syncTxt.textContent = diff > 2.5 ? '⏳ Đang khớp giờ…' : '● Đồng bộ'; }
  function toastP(t) {
    var p = pl(); if (!p) { w.UI.toast(t); return; }
    var o = el('div', 'tgtoast', t); p.appendChild(o); setTimeout(function () { if (o.parentNode) o.parentNode.removeChild(o); }, 3200);
    if (!w.Player.tg.info().open) w.UI.toast(t);
  }
  function fly(x) {
    var p = pl(); if (!p || !w.Player.tg.info().open) return;
    var f = el('div', 'tgfly', x); f.style.left = (10 + Math.random() * 70) + '%'; f.style.setProperty('--dx', (Math.random() * 80 - 40) + 'px');
    p.appendChild(f); setTimeout(function () { if (f.parentNode) f.parentNode.removeChild(f); }, 3000);
  }
  function bubble(name, av, txt) {
    var p = pl(); if (!p) return;
    var b = el('div', 'tgbub'); var h = el('small'); h.appendChild(avEl(av, 'sm')); h.appendChild(d.createTextNode(' ' + name)); b.appendChild(h); b.appendChild(d.createTextNode(txt));
    p.appendChild(b); setTimeout(function () { if (b.parentNode) b.parentNode.removeChild(b); }, 4200);
  }
  function react(k, v) {
    if (!R) return;
    if (k === 'e') { fly(v); fly(v); } else bubble(meName(), meAv(), v);
    api({ a: 'ev', c: R.code, m: R.mid, k: k, v: v }).catch(function () {});
    w.Player.tg.ui();
  }
  function showEv(e) {
    var n = e.n || nameOf(e.m) || 'Người kia';
    if (e.k === 'j') { toastP('👋 ' + n + ' đã vào phòng'); paintSheet(); }
    else if (e.k === 'l') toastP(n + ' đã rời phòng');
    else if (e.k === 'e') { fly(e.v); fly(e.v); }
    else if (e.k === 'q') bubble(n, avOf(e.m), e.v);
    else if (e.k === 'z') toastP('⏸ ' + n + ' đã tạm dừng · ' + fmt(+e.v));
    else if (e.k === 'p') toastP('▶ ' + n + ' tiếp tục xem');
    else if (e.k === 's') toastP('⏩ ' + n + ' tua tới ' + fmt(+e.v));
    else if (e.k === 'f') toastP('🎬 ' + n + ' đổi phim');
  }
  // đang ở phòng mà đã đóng phim: nút nhỏ để quay lại
  var pill = null;
  function paintPill() {
    var info = w.Player.tg.info(), show = !!R && !info.open;
    if (!show) { if (pill) pill.classList.add('hidden'); tvChip(); return; }
    if (!pill) { pill = el('div', 'tgpill f'); pill._ok = pill.onclick = function () { openFilm(true); }; (d.getElementById('app') || d.body).appendChild(pill); }
    pill.innerHTML = ''; pill.appendChild(el('span', 'dot')); pill.appendChild(d.createTextNode('📡 Phòng ' + R.code + ' · ' + Math.max(1, (R.mem || []).length) + ' người · Xem tiếp'));
    var x = el('b', '', '✕'); x.onclick = function (e) { e.stopPropagation(); leave(); }; pill.appendChild(x);
    pill.classList.remove('hidden');
    tvChip();
  }
  // 2.52.7: TV (remote): nút phòng trên thanh trên — bấm ▲ lên thanh trên, chọn ✕ để rời phòng
  function tvChip() {
    if (!(w.tizen || w.AndroidApp)) return;
    var tb = d.getElementById('topbar'), on = !!R && !(w.Player.tg.info() || {}).open;
    var c = d.getElementById('tbroom'), x = d.getElementById('tbroomx');
    if (!on) { var hadF = (c && c.classList.contains('focus')) || (x && x.classList.contains('focus')); if (c) c.parentNode.removeChild(c); if (x) x.parentNode.removeChild(x); if (hadF && w.Nav) { var t = d.getElementById('tbradio') || d.getElementById('thbtn'); if (t) w.Nav.focus(t); } return; }
    if (!tb) return;
    if (!c) {
      c = el('div', 'tbroom f'); c.id = 'tbroom'; c._ok = function () { openFilm(true); };
      x = el('div', 'tbroom tbroomx f', '✕'); x.id = 'tbroomx'; x.title = 'Rời phòng xem chung'; x._ok = function () { leave(); };
      var a = d.getElementById('tblive') || d.getElementById('thbtn');
      if (a && a.parentNode) { a.parentNode.insertBefore(c, a); a.parentNode.insertBefore(x, a); } else { tb.appendChild(c); tb.appendChild(x); }
    }
    c.textContent = '📡 ' + R.code;
  }

  /* ---------- bảng mời (mã 4 số + QR + gửi link) ---------- */
  function closeSheet() { if (sheet) { var s = sheet; sheet = null; s.classList.remove('on'); setTimeout(function () { if (s.parentNode) s.parentNode.removeChild(s); }, 350); } }
  function openSheet() {
    if (!R) return; closeSheet();
    var o = el('div', 'tgsh'); sheet = o; var b = el('div', 'tgshb'); o.appendChild(b);
    o.onclick = function (e) { if (e.target === o) closeSheet(); };
    b.appendChild(el('div', 'grab'));
    b.appendChild(el('h3', '', '📡 Xem chung từ xa'));
    b.appendChild(el('p', '', 'Gửi mã cho người thân. Ai có mã sẽ vào xem cùng lúc với bạn.'));
    var cd = el('div', 'tgcode'); R.code.split('').forEach(function (c, i) { var s = el('span', '', c); s.style.animationDelay = (i * 0.1) + 's'; cd.appendChild(s); }); b.appendChild(cd);
    b.appendChild(el('div', 'tghint', 'Mã phòng · dùng được 6 tiếng · TV: vào Tìm kiếm, gõ 4 số này'));
    var q = el('div', 'tgqr'); q.innerHTML = w.QR ? (w.QR.svg(inviteUrl(R.code), 300) || '') : ''; b.appendChild(q);
    var fm = el('div', 'tgfilm'); fm.appendChild(el('b', '', R.film.t || '')); fm.appendChild(el('small', '', R.film.c || '')); b.appendChild(fm);
    var mem = el('div', 'tgmem'); mem.id = 'tgmem'; b.appendChild(mem);
    var bt = el('div', 'tgbtns');
    if (!TV()) {
      var sh = el('div', 'btn f tgb', '💬 Gửi link'); sh._ok = sh.onclick = function () { shareLink(); }; bt.appendChild(sh);
    }
    var go = el('div', 'btn f tgb y', w.Player.tg.info().open ? '✓ Xong' : '▶ Bắt đầu xem'); go._ok = go.onclick = function () { closeSheet(); openFilm(true); }; bt.appendChild(go);
    b.appendChild(bt);
    (pl() && w.Player.tg.info().open ? pl() : (d.getElementById('app') || d.body)).appendChild(o);
    setTimeout(function () { o.classList.add('on'); try { if (w.Nav && w.Nav.focus) w.Nav.focus(go); } catch (e) { /* bỏ qua */ } }, 20);
    paintSheet();
  }
  function paintSheet() {
    var m = d.getElementById('tgmem'); if (!m || !R) return; m.innerHTML = '';
    var others = (R.mem || []).filter(function (x) { return x.mid !== R.mid; });
    if (!others.length) { var wt = el('div', 'tgwait'); wt.appendChild(el('i')); wt.appendChild(d.createTextNode('Đang chờ người vào phòng…')); m.appendChild(wt); return; }
    others.forEach(function (x) { var r = el('div', 'tgm'); r.appendChild(avEl(x.av, 'sm')); r.appendChild(el('span', '', x.name + ' đã vào phòng')); m.appendChild(r); });
  }
  function shareLink() {
    if (!R) return;
    var url = inviteUrl(R.code), txt = meName() + ' mời bạn xem chung “' + (R.film.t || 'phim') + '” trên Tổng Tài TV. Bấm link để vào, hoặc trên TV nhập mã ' + R.code + ':';
    if (navigator.share) { navigator.share({ title: 'Xem chung trên Tổng Tài TV', text: txt, url: url }).catch(function () {}); return; }
    var all = txt + ' ' + url;
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(all).then(function () { w.UI.toast('Đã chép link mời. Dán vào tin nhắn để gửi.'); }, function () { w.UI.toast(url); });
    else w.UI.toast(url);
  }

  /* ---------- lời mời (mở từ link #room=1234) ---------- */
  function invite(code) {
    if (!base()) { w.UI.toast('Máy này chưa có máy chủ thống kê nên chưa xem chung được'); return; }
    fetch(base() + '/room?c=' + code + '&m=' + mid() + '&s=0').then(function (r) { return r.json(); }).then(function (j) {
      if (!j || !j.ok) { w.UI.toast('Phòng xem chung ' + code + ' không còn (hết hạn hoặc sai mã)'); return; }
      var host = (j.mem || []).filter(function (m) { return m.mid === j.host; })[0] || (j.mem || [])[0] || { name: 'Người thân', av: 0 };
      var o = el('div', 'tginv'), b = el('div', 'tginvb'); o.appendChild(b);
      var ring = el('div', 'tgring'); ring.appendChild(avEl(host.av, 'md')); b.appendChild(ring);
      b.appendChild(el('h3', '', host.name + ' mời bạn xem chung'));
      b.appendChild(el('p', '', 'Bấm vào xem là phim chạy cùng lúc với ' + host.name));
      var cardx = el('div', 'tgcard'), im = el('div', 'im'); im.style.backgroundImage = 'url("' + String(j.film.i || '').replace(/"/g, '') + '")'; cardx.appendChild(im);
      var tx = el('div'); tx.appendChild(el('b', '', j.film.t || '')); tx.appendChild(el('small', '', (j.film.c || '') + ' · Hồ sơ của bạn: ' + meName())); cardx.appendChild(tx); b.appendChild(cardx);
      var go = el('div', 'btn f tgb y', '📡 Vào xem chung'); go._ok = go.onclick = function () { close(); join(code); }; b.appendChild(go);
      var no = el('div', 'btn f tgb', 'Để sau'); no._ok = no.onclick = close; b.appendChild(no);
      function close() { o.classList.remove('on'); setTimeout(function () { if (o.parentNode) o.parentNode.removeChild(o); }, 300); }
      var dq = d.querySelector('.dqov'); if (dq && dq.parentNode) dq.parentNode.removeChild(dq);
      d.body.appendChild(o);
      setTimeout(function () { o.classList.add('on'); try { if (w.Nav && w.Nav.focus) w.Nav.focus(go); } catch (e) { /* bỏ qua */ } }, 20);
    }).catch(function () { w.UI.toast('Không mở được lời mời xem chung'); });
  }
  // mở lại app giữa chừng: tự vào lại phòng cũ (nếu còn)
  function resume() {
    try { var k = w.Store.keep('tgroom'); if (k && k.c && Date.now() - k.at < 6 * 3600e3 && !R) join(k.c, function () { paintPill(); }); } catch (e) { /* bỏ qua */ }
  }

  w.Together = { appUrl: appUrl, create: create, join: join, leave: leave, invite: invite, pstate: pstate, closed: closed, resume: resume, on: function () { return !!base(); }, inRoom: function () { return !!R; }, code: function () { return R ? R.code : ''; } };
})(window, document);
