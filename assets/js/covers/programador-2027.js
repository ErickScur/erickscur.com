/* Cover — Programador 2027. Script clássico; só registra, não roda nada sozinho.
   Cada comando digitado move os arquivos uma casa; no fim, o nível fecha e o roadmap acende. */
(function () {
'use strict';
window.SiteCovers = window.SiteCovers || {};

window.SiteCovers['programador-2027'] = function (el, gsap) {
  const $ = (s) => el.querySelector(s);
  const $$ = (s) => Array.prototype.slice.call(el.querySelectorAll(s));
  if (el._coverTl) el._coverTl.kill();
  const tl = gsap.timeline({ defaults: { ease: 'expo.out', duration: 0.48 } });
  el._coverTl = tl;

  const zones = $$('.pg-zone'), files = $('.pg-files');
  const step = () => zones[1].offsetTop - zones[0].offsetTop;
  const glow = $$('.pg-zone > u');
  const cmds = $$('.pg-cmd'), outs = $$('.pg-out');

  tl.set(glow, { opacity: 0 }, 0)
    .set(files, { y: () => -2 * step() }, 0)
    .set($$('.pg-term p'), { opacity: 0 }, 0)
    .set($('.pg-lv em'), { scaleX: 0, transformOrigin: '0 50%' }, 0)
    .set($$('.pg-step'), { '--lit': 0 }, 0)
    .set($('.pg-rail i'), { scaleX: 0 }, 0)
    .from($('.pg-win'), { y: 14, opacity: 0, duration: 0.7 }, 0.05);

  const type = (i, at) => {
    const n = cmds[i].textContent.length + 2;
    tl.set(cmds[i], { opacity: 1 }, at)
      .fromTo(cmds[i], { clipPath: 'inset(0 100% 0 0)' }, { clipPath: 'inset(0 0% 0 0)', duration: n * 0.035, ease: 'steps(' + n + ')' }, at)
      .to(outs[i], { opacity: 1, duration: 0.15 }, at + n * 0.035 + 0.15);
    return at + n * 0.035 + 0.2;
  };
  const light = (i, at) => {
    glow.forEach((g, k) => tl.to(g, { opacity: k === i ? 1 : 0, duration: 0.24 }, at));
  };

  let t = type(0, 0.8);
  light(0, t);
  t = type(1, t + 0.7);
  tl.to(files, { y: () => -step(), duration: 0.6, ease: 'back.out(1.5)' }, t);
  light(1, t);
  t = type(2, t + 0.9);
  tl.to(files, { y: 0, duration: 0.6, ease: 'back.out(1.5)' }, t);
  light(2, t);
  tl.to($('.pg-ok'), { opacity: 1, duration: 0.2 }, t + 0.6)
    .to($('.pg-lv em'), { scaleX: 1, duration: 0.6 }, t + 0.6)
    .to($('.pg-rail i'), { scaleX: 1, duration: 1.3, ease: 'power1.inOut' }, t + 0.9);
  $$('.pg-step').forEach((s, i) => tl.to(s, { '--lit': 1, duration: 0.24 }, t + 0.9 + i * 0.31));
  return tl;
};
})();
