const solutions={interior:[['Decorative wall panelling','WPC louvers, PVC, charcoal and feature-wall finishes.'],['Ceiling solutions','Decorative PVC and gypsum ceiling concepts.'],['Modular kitchens','Cabinetry, storage and practical layouts.'],['Custom woodwork','Wardrobes, partitions and TV units.'],['Flooring','SPC, PVC and wood-look flooring options.'],['Wall finishes','Wallpaper, marble-effect sheets and decorative laminates.']],exterior:[['Exterior cladding','Exterior-grade WPC, ACP and architectural panels.'],['Facade elevation','Contemporary exterior surface treatments.'],['Outdoor decking','Decking concepts for terraces and balconies.'],['Outdoor structures','Decorative pergolas and covered seating concepts.'],['Doors and windows','uPVC and aluminium opening solutions.'],['Decorative finishes','Stone textures and outdoor greenery concepts.']]};
const materials = [
  ["Fluted wall panels", "Wall panels", "Linear texture paired with a stone-effect insert.", "fluted-wall", 400, 800, 600, "Grey fluted wall with a rectangular stone-effect panel"],
  ["Painted fluting", "Wall panels", "Light vertical fluting with timber-toned lighting accents.", "fluted-stair-wall", 400, 800, 1012, "Light fluted stair wall with three warm lights mounted on curved timber-toned panels"],
  ["Marble-effect wall finish", "Surfaces", "A veined feature surface framed by dark panelling.", "marble-effect", 400, 800, 1066, "Marble-effect feature wall against dark fluted panels with two sconces"],
  ["Woodgrain panelling", "Woodwork", "Continuous timber-toned panelling around a window opening.", "woodgrain-panels", 400, 800, 1067, "Warm woodgrain panelling along an interior wall and around a window"],
  ["Glossy linear ceiling", "Ceilings", "A light-coloured linear finish bordered by timber tones.", "glossy-ceiling", 400, 800, 600, "Glossy white ceiling with linear panels and a timber-toned border"],
  ["Roofing colour samples", "Exterior", "Profiled samples in green, red, brown, blue and grey.", "roofing-colours", 400, 800, 600, "Six colours of profiled roofing samples displayed side by side"],
  ["Slatted soffit", "Exterior", "Timber-toned slats follow the angles of the roofline.", "slatted-soffit", 400, 800, 450, "Wood-look slats meeting along a sharply angled soffit"],
  ["Wood-look cladding", "Exterior", "Horizontal boards wrapping an entrance corner.", "exterior-cladding", 400, 800, 600, "Horizontal wood-look cladding on an exterior wall by the front steps"],
  ["Herringbone flooring", "Flooring", "A wood-look floor laid in a herringbone pattern.", "herringbone-floor", 400, 800, 1067, "Sunlit wood-look flooring in a herringbone pattern below a bay of windows"],
];
const filters=['All','Wall panels','Surfaces','Woodwork','Ceilings','Exterior','Flooring'];

const solutionPanel = document.querySelector('#solution-detail');
const solutionButtons = document.querySelectorAll('[data-solution]');

function showSolution(key) {
  solutionPanel.innerHTML = solutions[key].map(([title, description], index) =>
    '<article class="item-enter" style="--item:' + index + '"><h3>' + title +
    '</h3><p>' + description + '</p></article>'
  ).join('');
  solutionButtons.forEach(button => {
    button.setAttribute('aria-pressed', button.dataset.solution === key);
  });
}

showSolution('interior');
solutionButtons.forEach(button => button.addEventListener('click', () => {
  if (button.getAttribute('aria-pressed') !== 'true') {
    showSolution(button.dataset.solution);
  }
  solutionPanel.scrollIntoView({ block: 'nearest' });
}));

const materialTabs = document.querySelector('#tabs');
const materialsGrid = document.querySelector('#materials-grid');
materialTabs.innerHTML = filters.map(filter =>
  '<button type="button" aria-pressed="false">' + filter + '</button>'
).join('');

function setFilter(filter) {
  materialTabs.querySelectorAll('button').forEach(button => {
    button.setAttribute('aria-pressed', button.textContent === filter);
  });
  materialsGrid.innerHTML = materials.filter(material => filter === 'All' || material[1] === filter)
    .map(([title, , description, slug, smallWidth, width, height, alt], index) => `
      <article class="material item-enter" style="--item:${index}">
        <div class="material-media">
          <img class="photo-${slug}" src="gallery/${slug}-800.webp"
            srcset="gallery/${slug}-400.webp ${smallWidth}w, gallery/${slug}-800.webp ${width}w"
            sizes="(max-width: 21rem) 89vw, (max-width: 41rem) 44vw, (max-width: 51rem) 29vw, 320px"
            width="${width}" height="${height}" alt="${alt}" loading="lazy" decoding="async">
        </div>
        <h3>${title}</h3>
        <p>${description}</p>
      </article>
    `).join('');
}

setFilter('All');
materialTabs.addEventListener('click', event => {
  const button = event.target.closest('button');
  if (button && button.getAttribute('aria-pressed') !== 'true') setFilter(button.textContent);
});

const menu = document.querySelector('.menu');
const nav = document.querySelector('.nav');

function setMenu(open) {
  nav.classList.toggle('open', open);
  menu.setAttribute('aria-expanded', open);
}

menu.addEventListener('click', () => setMenu(menu.getAttribute('aria-expanded') !== 'true'));
nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => setMenu(false)));
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
    setMenu(false);
    menu.focus();
  }
});

const form = document.querySelector('#enquiry');
const brief = document.querySelector('#brief');
const result = document.querySelector('#result');
const status = document.querySelector('#status');
const whatsapp = document.querySelector('#whatsapp');

form.addEventListener('submit', event => {
  event.preventDefault();
  brief.value = [
    'Izzart Decor — Project enquiry',
    'Name: ' + form.querySelector('#name').value,
    'Phone: ' + form.querySelector('#phone').value,
    'Location: ' + form.querySelector('#location').value,
    'Project: ' + form.querySelector('#type').value,
    'Details: ' + form.querySelector('#details').value,
  ].join('\n');
  result.hidden = false;
  const messageUrl = new URL(document.querySelector('.contact-link').href);
  messageUrl.searchParams.set('text', brief.value);
  whatsapp.href = messageUrl.href;
  status.textContent = 'Review and send your prefilled enquiry in WhatsApp.';
  whatsapp.click();
});

document.querySelector('#copy').addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(brief.value);
    status.textContent = 'Copied.';
  } catch {
    brief.select();
    status.textContent = 'Select and copy the brief manually.';
  }
});

document.querySelector('#download').addEventListener('click', () => {
  const url = URL.createObjectURL(new Blob([brief.value], { type: 'text/plain' }));
  const link = document.createElement('a');
  link.href = url;
  link.download = 'izzart-project-enquiry.txt';
  link.click();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
});
