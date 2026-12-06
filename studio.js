const solutions={interior:[['Decorative wall panelling','WPC louvers, PVC, charcoal and feature-wall finishes.'],['Ceiling solutions','Decorative PVC and gypsum ceiling concepts.'],['Modular kitchens','Cabinetry, storage and practical layouts.'],['Custom woodwork','Wardrobes, partitions and TV units.'],['Flooring','SPC, PVC and wood-look flooring options.'],['Wall finishes','Wallpaper, marble-effect sheets and decorative laminates.']],exterior:[['Exterior cladding','Exterior-grade WPC, ACP and architectural panels.'],['Facade elevation','Contemporary exterior surface treatments.'],['Outdoor decking','Decking concepts for terraces and balconies.'],['Outdoor structures','Decorative pergolas and covered seating concepts.'],['Doors and windows','uPVC and aluminium opening solutions.'],['Decorative finishes','Stone textures and outdoor greenery concepts.']]};
const materials=[['WPC louvers','Wall panels','wood','Linear wood-effect textures'],['Charcoal panels','Wall panels','charcoal','Dark and metallic decorative finishes'],['UV marble sheets','Surfaces','marble','Marble-inspired statements'],['Stone veneers','Surfaces','stone','Natural stone-inspired texture'],['Laminates','Woodwork','oak','Decorative woodgrain finishes'],['PVC ceilings','Ceilings','white','Clean linear ceiling finishes'],['ACP cladding','Exterior','metal','Architectural metal-look finishes'],['WPC decking','Exterior','wood','Outdoor wood-effect surfaces'],['SPC flooring','Flooring','oak','Wood-look flooring'],['Artificial greenery','Exterior','green','Green decorative accents']];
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
    .map(([title, , texture, description], index) =>
      '<article class="material item-enter" style="--item:' + index + '">' +
      '<div class="swatch ' + texture + '" aria-hidden="true"></div><h3>' + title +
      '</h3><p>' + description + '</p></article>'
    ).join('');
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
