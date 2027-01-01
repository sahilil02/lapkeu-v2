/* Konfigurasi publik (nama, warna, logo) diambil dari API di js/app.js saat aplikasi dibuka */
    window.__PUBLIC__ = {};
    /* Terapkan warna & mode gelap SEBELUM render agar tidak berkedip */
    window.__applyColors = function (p, a) {
      function rgb(h) { h = String(h || '#12B886').replace('#', ''); return [0, 2, 4].map(function (i) { return parseInt(h.substr(i, 2), 16) || 0; }); }
      function lum(c) { var x = c.map(function (v) { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); }); return 0.2126 * x[0] + 0.7152 * x[1] + 0.0722 * x[2]; }
      function shade(c, f) { return '#' + c.map(function (v) { var x = Math.max(0, Math.min(255, Math.round(v * f))); return ('0' + x.toString(16)).slice(-2); }).join(''); }
      var s = document.documentElement.style, P = rgb(p), A = rgb(a);
      s.setProperty('--c-primary', p); s.setProperty('--c-primary-rgb', P.join(',')); s.setProperty('--c-primary-strong', shade(P, 0.86));
      s.setProperty('--c-on-primary', lum(P) > 0.6 ? '#1F2A37' : '#FFFFFF');
      s.setProperty('--c-accent', a); s.setProperty('--c-accent-rgb', A.join(',')); s.setProperty('--c-accent-strong', shade(A, 0.86));
      s.setProperty('--c-on-accent', lum(A) > 0.6 ? '#1F2A37' : '#FFFFFF');
      var m = document.querySelector('meta[name="theme-color"]'); if (m) m.setAttribute('content', p);
    };
    (function () {
      var P = window.__PUBLIC__ || {}, pref = {};
      try { pref = JSON.parse(localStorage.getItem('lk2-prefs') || '{}'); } catch (e) {}
      if (pref.dark) document.documentElement.setAttribute('data-theme', 'dark');
      if (pref.motion === false) document.documentElement.classList.add('reduce-motion');
      var c = pref.lastColors || { utama: P.warnaUtama, aksen: P.warnaAksen };
      window.__applyColors(c.utama || '#12B886', c.aksen || '#7C5CFC');
    })();
