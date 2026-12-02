// Each project uses title, artist, YouTube url, role, and year.
// Separate credits with +. Add projects to both lists if they belong in both portfolios.
const MIXING_PROJECTS = [
  {
    title: 'Heartbreaker',
    artist: 'AMBER CREEK',
    url: 'https://www.youtube.com/watch?v=CmQo2cJA9JA',
    role: 'PRODUCTION + RECORDING + MIX + MASTER',
    year: '2026'
  },
  {
    title: 'Shapeshifter',
    artist: 'AMBER CREEK',
    url: 'https://www.youtube.com/watch?v=DBO_JRv5d7g',
    role: 'PRODUCTION + RECORDING + MIX + MASTER',
    year: '2026'
  },
  {
    title: "Don't Run Away",
    artist: 'AMBER CREEK',
    url: 'https://www.youtube.com/watch?v=JlD63GrqSys',
    role: 'MUSIC VIDEO + PRODUCTION + RECORDING + MIX + MASTER',
    year: '2026'
  },
  {
    title: 'Avoidant feat. Distant',
    artist: 'UNSAINTED',
    url: 'https://www.youtube.com/watch?v=DKD2wcLvx4E',
    role: 'PRODUCTION + RECORDING + MIX + MASTER',
    year: '2024'
  },
  {
    title: 'The Anchorite',
    artist: 'EREMOS-IX',
    url: 'https://www.youtube.com/watch?v=2OTNk9fdnWw',
    role: 'MUSIC VIDEO + MIX + MASTER',
    year: '2026'
  },
  {
    title: 'Reverie',
    artist: 'UNSAINTED',
    url: 'https://www.youtube.com/watch?v=t8YyC_G28DY',
    role: 'PRODUCTION + RECORDING + MIX + MASTER',
    year: '2024'
  },
  {
    title: 'Dead & Gone | Sound Mousse Live @ The Lodge',
    artist: 'SEVER',
    url: 'https://www.youtube.com/watch?v=d3Do3N-l-U0',
    role: 'RECORDING + MIX + MASTER',
    year: '2026'
  },
  {
    title: 'Toxic (Rock Cover)',
    artist: 'BLANK MAGIC',
    url: 'https://www.youtube.com/watch?v=npFDRGxgqZI',
    role: 'MIX + MASTER',
    year: '2026'
  },
  {
    title: 'Essential',
    artist: 'DARYN BLANK',
    url: 'https://www.youtube.com/watch?v=tBslc5YPKzY',
    role: 'RECORDING + MIX + MASTER',
    year: '2026'
  },
  {
    title: 'Live session at THE LODGE',
    artist: 'EKLEKTIKA',
    url: 'https://www.youtube.com/watch?v=rpuk6BXJF44',
    role: 'RECORDING + MIX + MASTER',
    year: '2025'
  },
  {
    title: 'Shame',
    artist: 'SEIRA',
    url: 'https://www.youtube.com/watch?v=v6jKu8A_VHU',
    role: 'PRODUCTION + RECORDING + MIX + MASTER',
    year: '2025'
  },
  {
    title: 'Torch',
    artist: 'SEIRA',
    url: 'https://www.youtube.com/watch?v=AMy_pgcXjw8',
    role: 'MIX + MASTER',
    year: '2025'
  },
  {
    title: 'Stay',
    artist: 'ASKIN feat St.Levica',
    url: 'https://www.youtube.com/watch?v=prAqZVsLh-k',
    role: 'MIX + MASTER',
    year: '2025'
  },
  {
    title: 'Swarm City',
    artist: 'THE MISTO',
    url: 'https://www.youtube.com/watch?v=PMp3QJgCDtU',
    role: 'MIX + MASTER',
    year: '2025'
  },
  {
    title: 'Live at Melna Piektdiena [Latvian Annual Metal Awards 2023]',
    artist: 'SXIMA',
    url: 'https://www.youtube.com/watch?v=wfCKULsZQeA',
    role: 'RECORDING + MIX + MASTER',
    year: '2025'
  },
  {
    title: 'The World Of War (LIVE at Fontaine Palace)',
    artist: 'AMBER CREEK',
    url: 'https://www.youtube.com/watch?v=3BmQ-CyX8qU',
    role: 'RECORDING + MIX + MASTER',
    year: '2025'
  },
  {
    title: 'Put Your Spell On Me',
    artist: 'AMBER CREEK',
    url: 'https://www.youtube.com/watch?v=057ETYmok-I',
    role: 'MUSIC VIDEO + PRODUCTION + RECORDING + MIX + MASTER',
    year: '2026'
  }
];

const MUSIC_VIDEO_PROJECTS = [
  {
    title: "Don't Run Away",
    artist: 'AMBER CREEK',
    url: 'https://www.youtube.com/watch?v=JlD63GrqSys',
    role: 'MUSIC VIDEO + PRODUCTION + RECORDING + MIX + MASTER',
    year: '2026'
  },
  {
    title: 'The Anchorite',
    artist: 'EREMOS-IX',
    url: 'https://www.youtube.com/watch?v=2OTNk9fdnWw',
    role: 'MUSIC VIDEO + MIX + MASTER',
    year: '2026'
  },
  {
    title: '(world) so cold',
    artist: 'TOMORROW WAS THE WAR',
    url: 'https://www.youtube.com/watch?v=xCPHiLnGSL0',
    role: 'MUSIC VIDEO',
    year: '2026'
  },
  {
    title: 'Put Your Spell On Me',
    artist: 'AMBER CREEK',
    url: 'https://www.youtube.com/watch?v=057ETYmok-I',
    role: 'MUSIC VIDEO + PRODUCTION + RECORDING + MIX + MASTER',
    year: '2026'
  },
  {
    title: 'Имя',
    artist: 'Symphodia',
    url: 'https://www.youtube.com/watch?v=zg8hBlOH9n8',
    role: 'MUSIC VIDEO',
    year: '2026'
  },
  {
    title: 'Borsch',
    artist: 'Don Brass',
    url: 'https://www.youtube.com/watch?v=JLwbOF3tmuc',
    role: 'MUSIC VIDEO',
    year: '2026'
  }
];

  function getYouTubeId(url) {
    const m = url.match(/(?:youtu\.be\/|youtube\.com\/(?:embed\/|v\/|watch\?v=|watch\?.+&v=))([\w-]{11})/);
    return m ? m[1] : null;
  }


const audioGrid = document.getElementById('audioGrid');
const videoGrid = document.getElementById('videoGrid');
const dialog = document.getElementById('videoDialog');
const videoWrap = document.getElementById('modalVideoWrap');

function openModal(item, videoId) {
  const iframe = document.createElement('iframe');
  iframe.src = `https://www.youtube.com/embed/${videoId}?autoplay=1`;
  iframe.title = `${item.artist} — ${item.title}`;
  iframe.allow = 'autoplay; encrypted-media; fullscreen; picture-in-picture';
  iframe.allowFullscreen = true;

  document.getElementById('modalTitle').textContent = item.title;
  document.getElementById('modalMeta').textContent = `${item.artist} · ${item.year}`;
  document.getElementById('modalWatch').href = item.url;
  videoWrap.replaceChildren(iframe);
  dialog.showModal();
}

function closeModal(event) {
  event.preventDefault();
  if (dialog.classList.contains('closing')) return;

  dialog.classList.add('closing');
  const fade = dialog.getAnimations().find(animation => animation.animationName === 'fade-out');
  if (fade) {
    fade.finished.then(() => dialog.close(), () => dialog.close());
  } else {
    dialog.close();
  }
}

if (dialog) {
  dialog.addEventListener('click', event => {
    if (event.target === dialog) closeModal(event);
  });
  dialog.addEventListener('cancel', closeModal);
  dialog.querySelector('form').addEventListener('submit', closeModal);
  dialog.addEventListener('close', () => {
    videoWrap.replaceChildren();
    dialog.classList.remove('closing');
  });
}

function buildCard(item, videoId, roles, index) {
  const card = document.createElement('button');
  card.type = 'button';
  card.className = 'project-card';
  card.setAttribute('aria-haspopup', 'dialog');
  card.innerHTML = `
    <img alt="">
    <span class="project-details">
      <span class="project-artist"></span>
      <span class="project-name"></span>
      <span class="project-year"></span>
      <span class="project-tags"></span>
    </span>`;

  card.querySelector('.project-artist').textContent = item.artist;
  card.querySelector('.project-name').textContent = item.title;
  card.querySelector('.project-year').textContent = item.year;
  const tags = card.querySelector('.project-tags');
  roles.forEach(role => {
    const tag = document.createElement('span');
    tag.className = 'project-tag';
    tag.textContent = role;
    tags.append(tag);
  });

  const image = card.querySelector('img');
  const thumbnailBase = `https://img.youtube.com/vi/${videoId}/`;
  const fallback = `${thumbnailBase}hqdefault.jpg`;
  function useFallback() {
    if (image.src !== fallback) {
      image.src = fallback;
      return;
    }
    image.remove();
    card.classList.add('thumbnail-missing');
  }
  if (index > 2) image.loading = 'lazy';
  image.addEventListener('error', useFallback);
  image.addEventListener('load', () => {
    if (image.naturalWidth <= 120) useFallback();
  });
  image.src = `${thumbnailBase}maxresdefault.jpg`;
  card.addEventListener('click', () => openModal(item, videoId));
  return card;
}

const views = new Map(
  [...document.querySelectorAll('[data-view]')].map(view => [view.dataset.view, view])
);
const viewButtons = document.querySelectorAll('.section-nav [data-target-view]');
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
let currentView;

const hero = document.getElementById('hero');
const heroPhoto = hero.querySelector('.hero-photo');

hero.addEventListener('pointermove', event => {
  if (event.pointerType !== 'mouse' || reduceMotion.matches) return;
  const { left, top, width, height } = hero.getBoundingClientRect();
  const x = ((event.clientX - left) / width - 0.5) * 18;
  const y = ((event.clientY - top) / height - 0.5) * 18;
  heroPhoto.style.setProperty('--hero-x', `${x}px`);
  heroPhoto.style.setProperty('--hero-y', `${y}px`);
});

hero.addEventListener('pointerleave', () => {
  heroPhoto.style.removeProperty('--hero-x');
  heroPhoto.style.removeProperty('--hero-y');
});

document.getElementById('heroScroll').addEventListener('click', () => {
  audioGrid.focus({ preventScroll: true });
  audioGrid.scrollIntoView({ behavior: reduceMotion.matches ? 'instant' : 'smooth' });
});

function showView(animate = false) {
  const update = () => {
    const hash = window.location.hash.slice(1);
    const nextView = views.has(hash) ? hash : 'recording';
    if (nextView === currentView) return;

    currentView = nextView;
    for (const [name, view] of views) view.hidden = name !== nextView;
    for (const button of viewButtons) {
      if (button.dataset.targetView === nextView) button.setAttribute('aria-current', 'page');
      else button.removeAttribute('aria-current');
    }
    const title = views.get(nextView).dataset.title;
    document.title = `${title} | Macevskis Audio`;
    if (animate) window.scrollTo(0, 0);
  };

  if (animate && !reduceMotion.matches && document.startViewTransition && !dialog.open) {
    document.startViewTransition(update);
  } else {
    update();
  }
}

showView();
window.addEventListener('hashchange', () => showView(true));
document.querySelectorAll('[data-target-view]').forEach(button => {
  button.addEventListener('click', () => {
    if (button.dataset.targetView === currentView) window.scrollTo(0, 0);
    else window.location.hash = button.dataset.targetView;
  });
});

for (const [grid, projects] of [[audioGrid, MIXING_PROJECTS], [videoGrid, MUSIC_VIDEO_PROJECTS]]) {
  for (const item of projects) {
    const videoId = getYouTubeId(item.url);
    if (!videoId) continue;

    const roles = item.role.split('+').map(role => role.trim()).filter(Boolean);
    grid.append(buildCard(item, videoId, roles, grid.childElementCount));
  }
}

if (!reduceMotion.matches && 'IntersectionObserver' in window) {
  const revealObserver = new IntersectionObserver(entries => {
    for (const { target, isIntersecting } of entries) {
      target.classList.toggle('awaiting-reveal', !isIntersecting);
      if (isIntersecting) revealObserver.unobserve(target);
    }
  });

  document.querySelectorAll('.project-card').forEach(card => revealObserver.observe(card));
}

const copyAddress = document.getElementById('copyAddress');
if (copyAddress && navigator.clipboard) {
  const email = document.getElementById('contactAddress').textContent;
  const status = document.getElementById('copyStatus');
  copyAddress.hidden = false;
  copyAddress.addEventListener('click', async () => {
    status.textContent = '';
    try {
      await navigator.clipboard.writeText(email);
      status.textContent = 'Address copied.';
    } catch {
      status.textContent = 'Could not copy. Select the email address to copy it.';
    }
  });
}
