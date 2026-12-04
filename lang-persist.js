/* 언어 설정: 처음 방문은 접속 위치(시간대)로 KR/EN 결정, 이후엔 직접 고른 KR/EN을 저장해 모든 페이지에 동일하게 적용 */
(function () {
  var KEY = 'siteLang';
  function get() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
  function set(v) { try { localStorage.setItem(KEY, v); } catch (e) {} }

  /* 저장된 선택이 없으면 접속 위치로 판단: 한국 시간대(Asia/Seoul)면 KR, 그 외는 EN */
  function detect() {
    try {
      var tz = Intl.DateTimeFormat().resolvedOptions().timeZone || '';
      if (tz === 'Asia/Seoul') return 'ko';
      if (tz) return 'en';
    } catch (e) {}
    var l = (navigator.languages && navigator.languages[0]) || navigator.language || '';
    return /^ko/i.test(l) ? 'ko' : 'en';
  }

  function init() {
    var toggle = document.getElementById('langToggle');
    if (!toggle) return;
    var saved = get() || detect();
    if (saved) {
      var active = toggle.querySelector('.lang-btn.active');
      var target = toggle.querySelector('.lang-btn[data-lang="' + saved + '"]');
      if (target && (!active || active.dataset.lang !== saved)) target.click();
    }
    toggle.addEventListener('click', function (e) {
      var btn = e.target.closest('.lang-btn');
      if (btn && btn.dataset.lang) set(btn.dataset.lang);
    });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
