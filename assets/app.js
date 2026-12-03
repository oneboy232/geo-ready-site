/* GEO-Ready — 轻量交互 */
(function () {
  'use strict';

  /* 导航：滚动状态 */
  var nav = document.getElementById('nav');
  var onScroll = function () {
    if (!nav) return;
    nav.classList.toggle('is-scrolled', window.scrollY > 8);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* 移动端菜单 */
  var toggle = document.getElementById('navToggle');
  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      var open = nav.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      toggle.setAttribute('aria-label', open ? '关闭菜单' : '打开菜单');
    });
    nav.querySelectorAll('.nav__links a').forEach(function (a) {
      a.addEventListener('click', function () {
        nav.classList.remove('is-open');
        toggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  /* 滚动进场 */
  var items = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && items.length) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          e.target.classList.add('is-in');
          io.unobserve(e.target);
        }
      });
    }, { rootMargin: '0px 0px -10% 0px', threshold: 0.08 });
    items.forEach(function (el) { io.observe(el); });
  } else {
    items.forEach(function (el) { el.classList.add('is-in'); });
  }

  /* 表单：前端校验 + 占位提交 */
  var form = document.getElementById('leadForm');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var company = form.querySelector('#company');
      var contact = form.querySelector('#contact');
      if (!company.value.trim()) { company.focus(); return; }
      if (!contact.value.trim()) { contact.focus(); return; }

      /* TODO: 接入真实接口，例如 fetch('/api/lead', {method:'POST', body: new FormData(form)}) */
      var btn = form.querySelector('button[type="submit"]');
      var old = btn.textContent;
      btn.disabled = true;
      btn.textContent = '已提交，我们尽快联系你';
      setTimeout(function () {
        btn.disabled = false;
        btn.textContent = old;
        form.reset();
      }, 3200);
    });
  }
})();
