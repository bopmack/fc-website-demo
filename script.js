/* Thornwood Athletic FC — interactions */
(function () {
  'use strict';

  /* ----- Mobile nav ----- */
  const burger = document.getElementById('burger');
  const nav = document.getElementById('nav');
  if (burger && nav) {
    burger.addEventListener('click', () => {
      const open = nav.classList.toggle('is-open');
      burger.setAttribute('aria-expanded', String(open));
    });
    nav.addEventListener('click', (e) => {
      if (e.target.closest('a')) {
        nav.classList.remove('is-open');
        burger.setAttribute('aria-expanded', 'false');
      }
    });
  }

  /* ----- Kickoff countdown ----- */
  // Next fixture: Sat 2 Jan 2027, 16:00
  const KICKOFF = new Date('2027-01-02T16:00:00').getTime();
  const cd = document.getElementById('countdown');
  if (cd) {
    const out = {
      d: cd.querySelector('[data-d]'),
      h: cd.querySelector('[data-h]'),
      m: cd.querySelector('[data-m]'),
      s: cd.querySelector('[data-s]'),
    };
    const pad = (n) => String(Math.max(0, n)).padStart(2, '0');
    const tick = () => {
      let diff = Math.floor((KICKOFF - Date.now()) / 1000);
      if (diff < 0) diff = 0;
      out.d.textContent = pad(Math.floor(diff / 86400));
      out.h.textContent = pad(Math.floor((diff % 86400) / 3600));
      out.m.textContent = pad(Math.floor((diff % 3600) / 60));
      out.s.textContent = pad(diff % 60);
    };
    tick();
    setInterval(tick, 1000);
  }

  /* ----- Squad ----- */
  const squad = [
    { no: 1,  name: 'Owen Marsh',     pos: 'Goalkeeper',    group: 'gk',  s1: [38, 'Apps'], s2: [19, 'Clean sheets'], kit: 'gk' },
    { no: 4,  name: 'Idris Boateng',  pos: 'Centre-back · C',group: 'def', s1: [37, 'Apps'], s2: [4,  'Goals'],        kit: 'out' },
    { no: 3,  name: 'Leo Carver',     pos: 'Left-back',     group: 'def', s1: [34, 'Apps'], s2: [6,  'Assists'],      kit: 'out' },
    { no: 6,  name: 'Sam Okafor',     pos: 'Centre-back',   group: 'def', s1: [31, 'Apps'], s2: [3,  'Goals'],        kit: 'out' },
    { no: 8,  name: 'Ruben Diaz',     pos: 'Midfield',      group: 'mid', s1: [36, 'Apps'], s2: [9,  'Assists'],      kit: 'out' },
    { no: 10, name: 'Jack Fenton',    pos: 'Attacking mid', group: 'mid', s1: [35, 'Apps'], s2: [11, 'Goals'],        kit: 'out' },
    { no: 7,  name: 'Tariq Noble',    pos: 'Winger',        group: 'mid', s1: [33, 'Apps'], s2: [8,  'Goals'],        kit: 'out' },
    { no: 9,  name: 'Marcus Vela',    pos: 'Striker',       group: 'fwd', s1: [12, 'Apps'], s2: [10, 'Goals'],        kit: 'out' },
  ];

  const kitSVG = (no, type) => {
    const body = type === 'gk' ? '#1c1c22' : '#0A3A2A';
    const trim = type === 'gk' ? '#D4A537' : '#D4A537';
    const sleeve = type === 'gk' ? '#2a2a33' : '#06281D';
    return `
    <svg viewBox="0 0 120 120" aria-hidden="true" width="92" height="92">
      <path d="M44 16 L34 20 L14 34 L22 52 L34 46 L34 104 L86 104 L86 46 L98 52 L106 34 L86 20 L76 16 C72 26 48 26 44 16 Z" fill="${body}" stroke="${trim}" stroke-width="2"/>
      <path d="M44 16 L34 20 L14 34 L22 52 L34 46 Z" fill="${sleeve}"/>
      <path d="M76 16 L86 20 L106 34 L98 52 L86 46 Z" fill="${sleeve}"/>
      <path d="M44 16 C48 26 72 26 76 16 L70 14 C66 20 54 20 50 14 Z" fill="${trim}"/>
      <text x="60" y="88" text-anchor="middle" font-family="Oswald, sans-serif" font-weight="700" font-size="44" fill="#F3EFE6">${no}</text>
    </svg>`;
  };

  const grid = document.getElementById('squadGrid');
  if (grid) {
    grid.innerHTML = squad.map((p) => `
      <article class="player" data-group="${p.group}">
        <span class="player__no" aria-hidden="true">${p.no}</span>
        <div class="player__kit">${kitSVG(p.no, p.kit)}</div>
        <div class="player__pos">${p.pos}</div>
        <div class="player__name">${p.name}</div>
        <div class="player__stats">
          <div><b>${p.s1[0]}</b><span>${p.s1[1]}</span></div>
          <div><b>${p.s2[0]}</b><span>${p.s2[1]}</span></div>
        </div>
      </article>`).join('');

    const chips = document.querySelectorAll('.chip');
    const cards = grid.querySelectorAll('.player');
    chips.forEach((chip) => {
      chip.addEventListener('click', () => {
        chips.forEach((c) => { c.classList.remove('is-on'); c.setAttribute('aria-selected', 'false'); });
        chip.classList.add('is-on');
        chip.setAttribute('aria-selected', 'true');
        const f = chip.dataset.filter;
        cards.forEach((card) => {
          card.hidden = !(f === 'all' || card.dataset.group === f);
        });
      });
    });
  }

  /* ----- Newsletter ----- */
  const form = document.querySelector('.join__form');
  if (form) {
    const note = document.getElementById('join-note');
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const input = form.querySelector('input');
      const ok = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.value.trim());
      if (!ok) {
        note.textContent = 'Enter a valid email so we can reach you.';
        note.style.color = '#f0a89d';
        input.focus();
        return;
      }
      note.textContent = 'You\u2019re on the list. We\u2019ll be in touch before tickets drop.';
      note.style.color = 'var(--gold)';
      form.reset();
    });
  }

  /* ----- Scroll-spy nav ----- */
  const sections = ['fixtures', 'table', 'squad', 'news', 'partners']
    .map((id) => document.getElementById(id)).filter(Boolean);
  const links = new Map();
  document.querySelectorAll('.nav a').forEach((a) => {
    links.set(a.getAttribute('href').slice(1), a);
  });
  if ('IntersectionObserver' in window && sections.length) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting) {
          links.forEach((a) => a.classList.remove('is-active'));
          const a = links.get(en.target.id);
          if (a) a.classList.add('is-active');
        }
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    sections.forEach((s) => io.observe(s));
  }
})();
