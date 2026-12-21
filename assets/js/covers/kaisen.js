/* Cover — Kaisen. Script clássico; só registra, não roda nada sozinho.
   Três entregas em sequência: o contêiner acende, o pacote sobe pelo cabo e o
   post aparece no canal daquele agente. No fim, o do e-mail tenta alcançar o
   vizinho e para na parede. */
(function () {
'use strict';
window.SiteCovers = window.SiteCovers || {};

window.SiteCovers['kaisen'] = function (el, gsap) {
  const $ = (s) => el.querySelector(s);
  const $$ = (s) => Array.prototype.slice.call(el.querySelectorAll(s));
  const D = { quick: 0.24, base: 0.48, slow: 0.9 };

  if (el._coverTl) el._coverTl.kill();
  const tl = gsap.timeline({ defaults: { ease: 'expo.out', duration: D.base } });
  el._coverTl = tl;

  // estado inicial: tudo aceso apaga; o CSS (.is-on) volta a valer se o JS não rodar
  tl.set($$('.kz-lit, .kz-on, .kz-post, .kz-new'), { opacity: 0 }, 0)
    .set($$('.kz-wire i'), { scaleY: 0 }, 0)
    .set($$('.kz-ch[data-a]'), { color: 'var(--on-night-2)' }, 0);
  tl.from($$('.kz-box'), { y: -26, opacity: 0, duration: D.slow, stagger: 0.12, ease: 'bounce.out' }, 0.05)
    .from($$('.kz-wall'), { scaleY: 0, transformOrigin: '50% 100%', stagger: 0.1 }, 0.75);

  const deliver = (a, at, last) => {
    const box = $('.kz-box[data-a="' + a + '"]');
    const wire = $('.kz-wire[data-a="' + a + '"]');
    const ch = $('.kz-ch[data-a="' + a + '"]');
    const post = $('.kz-post[data-a="' + a + '"]');
    const pkt = wire.querySelector('.kz-pkt');
    const badge = ch.querySelector('.kz-new');
    const up = () => -(wire.offsetHeight - pkt.offsetHeight * 0.4);

    tl.to(box.querySelector('.kz-lit'), { opacity: 1, duration: D.quick, ease: 'power2.out' }, at)
      .fromTo(pkt, { y: 0, opacity: 0, scale: 0.5 }, { opacity: 1, scale: 1, duration: 0.16 }, at + 0.22)
      .to(pkt, { y: up, duration: 0.5, ease: 'power2.inOut' }, at + 0.34)
      .to(wire.querySelector('i'), { scaleY: 1, duration: 0.5, ease: 'power2.inOut' }, at + 0.34)
      .to(pkt, { opacity: 0, scale: 0.4, duration: 0.14 }, at + 0.82)
      .fromTo(badge, { opacity: 0, scale: 0.4 }, { opacity: 1, scale: 1, duration: 0.3, ease: 'back.out(2.4)' }, at + 0.82)
      .to(ch.querySelector('.kz-on'), { opacity: 1, duration: D.quick }, at + 1.12)
      .to(ch, { color: 'var(--on-night)', duration: D.quick }, at + 1.12)
      .to(badge, { opacity: 0, duration: 0.18 }, at + 1.2)
      .set(post, { opacity: 1 }, at + 1.14)
      .fromTo(post.children, { opacity: 0, y: 8 }, { opacity: 1, y: 0, stagger: 0.07 }, at + 1.14)
      .fromTo(post.querySelectorAll('.kz-row'), { opacity: 0, x: -10 }, { opacity: 1, x: 0, stagger: 0.12 }, at + 1.32);
    if (last) return;
    // o post fica na tela até o próximo chegar; o contêiner apaga antes
    const out = at + 3.6, off = at + 2.45;
    tl.to(post, { opacity: 0, duration: 0.2, ease: 'none' }, out)
      .to(ch.querySelector('.kz-on'), { opacity: 0, duration: 0.2 }, out)
      .to(ch, { color: 'var(--on-night-2)', duration: 0.2 }, out)
      .to(box.querySelector('.kz-lit'), { opacity: 0, duration: D.base, ease: 'none' }, off)
      .to(wire.querySelector('i'), { scaleY: 0, transformOrigin: '50% 0%', duration: D.base }, off);
  };

  deliver('agenda', 1.1);
  deliver('noticias', 3.7);
  deliver('email', 6.3, true);

  // a parede: o do e-mail encosta no vizinho e não passa
  const b2 = $('.kz-b2'), lock = $('.kz-wa .kz-lock');
  tl.to(b2, { x: () => -b2.offsetWidth * 0.05, duration: 0.22, ease: 'power2.in' }, 8.7)
    .to(b2, { x: 0, duration: 0.6, ease: 'elastic.out(1, 0.5)' }, 8.92)
    .fromTo($('.kz-wa .kz-hit'), { opacity: 1, scale: 0.9 }, { opacity: 0, scale: 2, duration: D.slow, immediateRender: false }, 8.92)
    .fromTo(lock, { rotation: 0 }, { rotation: 10, duration: 0.07, ease: 'none', yoyo: true, repeat: 5, immediateRender: false }, 8.92);

  return tl;
};
})();
