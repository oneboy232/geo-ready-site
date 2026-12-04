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


  /* Hero 示例卡：自动轮播 + 圆点切换 */
  var chat = document.querySelector('[data-chat]');
  if (chat) {
    var slides = chat.querySelectorAll('.chat__slide');
    var dots = chat.querySelectorAll('.chat__dot');
    var current = 0, timer = null;
    var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    function show(n) {
      current = (n + slides.length) % slides.length;
      slides.forEach(function (s, i) { s.classList.toggle('is-on', i === current); });
      dots.forEach(function (d, i) {
        d.classList.toggle('is-on', i === current);
        d.setAttribute('aria-selected', i === current ? 'true' : 'false');
      });
    }
    function start() {
      if (reduceMotion || timer) return;
      timer = setInterval(function () { show(current + 1); }, 6000);
    }
    function stop() { clearInterval(timer); timer = null; }

    dots.forEach(function (d, i) {
      d.addEventListener('click', function () { stop(); show(i); start(); });
    });
    chat.addEventListener('mouseenter', stop);
    chat.addEventListener('mouseleave', start);
    chat.addEventListener('focusin', stop);
    chat.addEventListener('focusout', start);
    start();
  }

  /* 页内锚点：统一滚动行为，并让"重复点击同一个按钮"也能回到目标 */
  var navHeight = function () {
    var n = document.getElementById('nav');
    return n ? n.offsetHeight : 0;
  };
  document.querySelectorAll('a[href^="#"]').forEach(function (link) {
    link.addEventListener('click', function (e) {
      var id = link.getAttribute('href').slice(1);
      if (!id) return;
      var target = document.getElementById(id);
      if (!target) return;
      e.preventDefault();

      var top = target.getBoundingClientRect().top + window.pageYOffset - navHeight() - 12;
      var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      window.scrollTo({ top: Math.max(top, 0), behavior: reduce ? 'auto' : 'smooth' });

      /* 更新地址栏但不触发二次跳转 */
      if (history.pushState) history.pushState(null, '', '#' + id);
      else location.hash = '#' + id;

      /* 移动端菜单里的链接，点完顺手收起菜单 */
      if (nav && nav.classList.contains('is-open')) {
        nav.classList.remove('is-open');
        if (toggle) toggle.setAttribute('aria-expanded', 'false');
      }
    });
  });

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
  var form = document.getElementById('book');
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
