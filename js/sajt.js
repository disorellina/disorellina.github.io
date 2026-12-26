/* di Sorellina – biranje boje i oblika, i poruka za Instagram */
{
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const mirno = matchMedia('(prefers-reduced-motion: reduce)');

  /* ---------- Smisli svoju ---------- */
  const sekcija = $('#smisli'), forma = $('#biraj'), prikaz = $('#prikaz');
  const boja = () => $('[name=boja]:checked', forma);
  const oblik = () => $('[name=oblik]:checked', forma);
  const boje = input => {
    const s = input.parentElement.style;
    return { b: s.getPropertyValue('--b'), s: s.getPropertyValue('--s'), p: s.getPropertyValue('--p') };
  };
  const oboji = (sloj, c) => { sloj.style.setProperty('--b', c.b); sloj.style.setProperty('--s', c.s); };

  // Kopija torbice iz prikaza, u zadatoj boji
  const kopiraj = (torba, c) => {
    const k = torba.cloneNode(true);
    k.setAttribute('data-on', '');
    $$('.sloj', k).slice(1).forEach(s => s.remove());
    oboji($('.sloj', k), c);
    return k;
  };

  function osvezi(animacija) {
    const c = boje(boja()), o = oblik(), torba = $(`.torba[data-oblik=${o.value}]`, prikaz);
    const [dole, gore] = $$('.sloj', torba), nova = !torba.hasAttribute('data-on');
    sekcija.style.setProperty('--c', c.p);
    forma.style.setProperty('--b', c.b);
    forma.style.setProperty('--s', c.s);
    $('#ime-boje').textContent = boja().value;
    $$('.torba', prikaz).forEach(t => t.toggleAttribute('data-on', t === torba));
    prikaz.setAttribute('role', 'img');
    prikaz.setAttribute('aria-label', `Prikaz: ${o.dataset.opis}, boja ${boja().value}`);

    // Torbica u istoj boji raste i u koracima ispod
    const koraci = $('.koraci'), uzor = $('.torba[data-oblik=klasicna]', prikaz);
    koraci.style.setProperty('--b', c.b);
    koraci.style.setProperty('--s', c.s);
    $$('.pola, .cela').forEach(mesto => mesto.replaceChildren(kopiraj(uzor, c)));

    if (!animacija || nova || mirno.matches) { oboji(dole, c); oboji(gore, c); return; }
    // Nova boja se „hekla“ red po red, odozdo nagore
    gore.getAnimations().forEach(a => a.finish());
    dole.style.cssText = gore.style.cssText;
    oboji(gore, c);
    gore.animate(
      [{ clipPath: 'inset(100% 0 0 0)' }, { clipPath: 'inset(0 0 0 0)' }],
      { duration: 850, easing: 'steps(13, end)' }
    );
  }
  forma.addEventListener('change', () => osvezi(true));
  osvezi(false);

  // Slike za bojenje se učitavaju tek kad se posetilac približi
  const ucitaj = () => document.body.classList.add('spremno');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(e => { if (e.some(x => x.isIntersecting)) { ucitaj(); io.disconnect(); } }, { rootMargin: '900px' });
    io.observe(sekcija);
  } else ucitaj();

  /* ---------- Poruka za Instagram ---------- */
  const prozor = $('#poruka'), tekst = $('#poruka-tekst'), status = $('#poruka-status'), slika = $('#poruka-slika');
  const uputstvo = status.textContent;

  function otvori(naslov, poruka, sadrzaj, podloga, foto) {
    $('#poruka-naslov').textContent = naslov;
    tekst.value = poruka;
    status.textContent = uputstvo;
    slika.replaceChildren(sadrzaj);
    slika.classList.toggle('foto', !!foto);
    slika.style.setProperty('--p', podloga);
    prozor.showModal();
    prozor.scrollTop = 0;
    $('#poruka-posalji').focus({ preventScroll: true });
  }

  $$('.cebe a').forEach(a => a.addEventListener('click', e => {
    if (e.metaKey || e.ctrlKey || !prozor.showModal) return;
    e.preventDefault();
    const li = a.closest('li'), img = $('img', a).cloneNode(), { ime, vrsta } = a.dataset;
    img.alt = ''; img.loading = 'eager';
    otvori(ime, `Ćao! Zanima me ${vrsta} „${ime}“ sa sajta. Da li je dostupna i koja je cena?`,
      img, getComputedStyle(li).getPropertyValue('--p'), li.classList.contains('foto'));
  }));

  forma.addEventListener('submit', e => {
    e.preventDefault();
    const c = boje(boja()), o = oblik(), kopija = kopiraj($(`.torba[data-oblik=${o.value}]`, prikaz), c);
    otvori('Tvoja sestrica', `Ćao! Dopala mi se ova kombinacija sa sajta: ${o.dataset.opis}, boja ${boja().value}. Može li ovakva?`, kopija, c.p);
  });

  async function uKlipbord() {
    try { await navigator.clipboard.writeText(tekst.value); return true; } catch { /* stariji pregledači */ }
    tekst.select();
    try { return document.execCommand('copy'); } catch { return false; }
  }
  $('#poruka-posalji').addEventListener('click', async () => {
    status.textContent = await uKlipbord()
      ? 'Kopirano. Nalepi poruku u ćaskanje sa @disorellina.'
      : 'Označi tekst iznad i kopiraj ga, pa ga nalepi u ćaskanje sa @disorellina.';
  });
  $('.zatvori').addEventListener('click', () => prozor.close());
  prozor.addEventListener('click', e => { if (e.target === prozor) prozor.close(); });

  $('#godina').textContent = new Date().getFullYear();
}
