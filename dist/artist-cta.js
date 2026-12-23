(() => {
  const card = document.querySelector('#artistCta'), modal = document.querySelector('#artistDialog');
  const tickets = document.querySelector('#ticketOpen'), ticketDialog = document.querySelector('#ticketDialog');
  if (!card || !modal || !tickets || !ticketDialog || !modal.showModal) return;
  const teaser = card.querySelector('video'), player = modal.querySelector('video'), open = card.querySelector('.artist-cta__open');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let dismissed = false;
  try { dismissed = sessionStorage.getItem('klbb-artist-dismissed') === '1'; } catch {}
  if (dismissed) return;
  const play = (video) => { video.play()?.catch(() => {}); };
  const sync = () => {
    if (dismissed || reduced.matches || document.hidden || modal.open || ticketDialog.open || card.hidden) teaser.pause();
    else play(teaser);
  };
  teaser.addEventListener('loadedmetadata', () => { if (!dismissed) { card.hidden = false; sync(); } }, {once:true});
  teaser.addEventListener('error', () => { card.hidden = true; });
  teaser.muted = true;
  teaser.preload = 'metadata';
  teaser.src = teaser.dataset.src;
  reduced.addEventListener('change', sync);
  document.addEventListener('visibilitychange', sync);
  const showError = modal.querySelector('.artist-dialog__error');
  player.addEventListener('error', () => { showError.hidden = false; });
  open.addEventListener('click', () => {
    modal.showModal();
    sync();
    if (!player.hasAttribute('src')) player.src = player.dataset.src;
    player.muted = false;
    play(player);
  });
  card.querySelector('.artist-cta__dismiss').addEventListener('click', () => {
    dismissed = true; card.hidden = true; teaser.pause();
    try { sessionStorage.setItem('klbb-artist-dismissed', '1'); } catch {}
  });
  const stop = () => { player.pause(); player.muted = true; };
  modal.querySelector('.artist-dialog__close').addEventListener('click', () => modal.close());
  modal.addEventListener('click', (event) => { if (event.target === modal) modal.close(); });
  modal.addEventListener('close', () => { stop(); sync(); if (!ticketDialog.open && !card.hidden) open.focus(); });
  modal.querySelector('.artist-dialog__tickets').addEventListener('click', () => {
    stop(); modal.close(); tickets.click();
  });
  ticketDialog.addEventListener('close', sync);
  [tickets, document.querySelector('#heroTicketOpen')].forEach(button => button?.addEventListener('click', sync));
})();
