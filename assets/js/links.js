/* Página de links: botão de compartilhar. Sem suporte a nada, o botão continua escondido. */
(function () {
  'use strict';
  var btn = document.querySelector('.lk-share'), status = document.querySelector('.lk-status');
  if (!btn || !(navigator.share || (navigator.clipboard && navigator.clipboard.writeText))) return;
  btn.hidden = false;
  btn.addEventListener('click', function () {
    var url = 'https://erickscur.com.br/links';
    if (navigator.share) { navigator.share({ title: 'Erick Scur', url: url }).catch(function () { /* cancelou */ }); return; }
    navigator.clipboard.writeText(url).then(function () {
      status.textContent = 'link copiado';
      btn.classList.add('is-ok');
      setTimeout(function () { status.textContent = ''; btn.classList.remove('is-ok'); }, 2400);
    }, function () { status.textContent = 'não consegui copiar: ' + url; });
  });
})();
