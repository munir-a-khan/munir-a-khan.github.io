// Keep the actual case studies, charts and their listeners in reading order.
const switcher = document.getElementById('work');
const options = [...switcher.querySelectorAll('[data-track]')];
const current = document.getElementById('featured');
const profiles = new Map([
  ['overview', {ids: [], label: 'Warframe Market Bot'}],
  ['systems', {ids: ['experience', 'cluster', 'mlperf'], label: 'NREL Kestrel, IndySCC 2024 and MLPerf Inference'}],
  ['full-stack', {ids: ['rivenforge'], label: 'rivenforge, the Windows desktop application'}],
  ['it', {ids: ['support'], label: 'Hyper-V graphics troubleshooting'}]
]);
const homes = new Map();
for (const {ids} of profiles.values()) {
  for (const id of ids) {
    const node = document.getElementById(id);
    const home = document.createComment(id);
    node.before(home);
    homes.set(id, home);
  }
}

function placeBefore(id, anchor) {
  const parent = anchor.parentElement;
  const node = document.getElementById(id);
  if (parent.moveBefore) parent.moveBefore(node, anchor);
  else parent.insertBefore(node, anchor);
}

let active;
function setTrack(track, fromUser = false, fragment = 'work') {
  if (!profiles.has(track)) track = 'overview';
  if (active !== track) {
    if (active) for (const id of profiles.get(active).ids) placeBefore(id, homes.get(id));
    const profile = profiles.get(track);
    for (const id of profile.ids) {
      placeBefore(id, id === 'rivenforge' ? document.getElementById('warframe') : current);
    }
    active = track;
    for (const button of options) button.setAttribute('aria-pressed', String(button.dataset.track === track));
    document.getElementById('work-title').textContent =
      track === 'full-stack' ? 'Agricultural robotics' : 'Desktop software and robotics';
    if (fromUser) switcher.querySelector('.track-status').textContent = 'First in this view: ' + profile.label + '. All projects are still available.';
  }
  if (!fromUser) return;
  const url = new URL(location.href);
  if (track === 'overview') url.searchParams.delete('track');
  else url.searchParams.set('track', track);
  url.hash = fragment;
  history.replaceState(history.state, '', url);
  switcher.scrollIntoView({block: 'start', behavior: 'instant'});
}

for (const [i, button] of options.entries()) {
  button.addEventListener('click', () => setTrack(button.dataset.track, true));
  button.addEventListener('keydown', event => {
    if (event.altKey || event.metaKey || event.ctrlKey) return;
    const next = {ArrowLeft: (i + options.length - 1) % options.length,
      ArrowRight: (i + 1) % options.length, Home: 0, End: options.length - 1}[event.key];
    if (next === undefined) return;
    event.preventDefault();
    options[next].focus({preventScroll:true});
    setTrack(options[next].dataset.track, true);
  });
}
// With scripting disabled these links still go straight to the case study.
for (const link of document.querySelectorAll('.role [data-lead]')) {
  link.addEventListener('click', event => {
    if (event.button || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || event.defaultPrevented) return;
    event.preventDefault();
    setTrack(link.dataset.lead, true, link.hash);
    switcher.querySelector('[aria-pressed=true]').focus({preventScroll:true});
  });
}
switcher.querySelector('.track-options').hidden = false;
const restore = () => setTrack(new URL(location.href).searchParams.get('track'));
restore();
window.addEventListener('popstate', restore);

// Open the hidden plots before the browser follows a citation, including a
// second click on an unchanged fragment after someone closes the drawer.
const drawer = document.getElementById('more-benchmarks');
const summary = drawer.querySelector('summary');
const collapse = drawer.querySelector('.drawer-close');
function revealPlot(hash) {
  const target = document.getElementById(hash.slice(1));
  if (!target || target === drawer || !drawer.contains(target)) return;
  drawer.open = true;
  return target;
}
document.addEventListener('click', event => {
  if (event.button || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || event.defaultPrevented) return;
  const link = event.target.closest('a[href^="#"]');
  if (link) revealPlot(link.hash);
});
function followCitation() {
  const target = revealPlot(location.hash);
  if (target) target.scrollIntoView({behavior:'instant'});
}
followCitation();
window.addEventListener('hashchange', followCitation);
collapse.hidden = false;
collapse.addEventListener('click', () => {
  drawer.open = false;
  summary.focus({preventScroll:true});
  summary.scrollIntoView({block:'center', behavior:'instant'});
});
drawer.addEventListener('toggle', () => {
  if (!drawer.open && drawer.contains(document.getElementById(location.hash.slice(1)))) {
    history.replaceState(history.state, '', '#more-benchmarks');
  }
});
