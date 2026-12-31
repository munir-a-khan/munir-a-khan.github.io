import {projects} from './work.js?v=ledger2';

const form = document.querySelector('#project-search');
const query = document.querySelector('#query');
const area = document.querySelector('#area');
const list = document.querySelector('#directory-list');
const count = document.querySelector('#result-count');
const labels = new Map([...area.options].map(o => [o.value, o.textContent]));
const github = 'https://github.com/munir-a-khan/';
const studies = new Map([['warframe', 'warframe.html'], ['skyflip', 'skyflip.html']]);

function node(tag, text, className) {
  const el = document.createElement(tag);
  if (text) el.textContent = text;
  if (className) el.className = className;
  return el;
}

function link(title, href, name) {
  const a = node('a', title);
  a.href = href;
  a.setAttribute('aria-label', title + ' for ' + name);
  return a;
}

function createEntry(project) {
  const {id, name, access, group, url, repo, languages, tools, concepts, result} = project;
  const item = node('li');
  item.id = id;
  const title = node('div');
  title.append(node('h3', name), node('p', labels.get(group), 'entry-area'));
  const body = node('div');
  const stack = [...languages, ...tools];
  body.append(node('p', result), node('p', stack.join(', '), 'entry-stack'));

  const links = node('div', null, 'entry-links');
  if (studies.has(id)) {
    links.append(link('Case study', studies.get(id), name));
  } else if (url.startsWith('#')) {
    links.append(link(access === 'research' ? 'Results' : 'Overview', 'index.html' + url, name));
  } else if (access === 'team') {
    if (id === 'indyscc' || id === 'mlperf') {
      links.append(link('Explore results', id === 'indyscc' ? 'index.html#cluster' : 'index.html#mlperf', name));
    }
    links.append(link('Merged work', url, name));
  }
  if (repo) {
    const text = id === 'nr-chalices' ? 'Relics source' : access === 'team' ? 'Team repository' : 'Source';
    links.append(link(text, github + repo, name));
  }
  if (access === 'private') links.append(node('span', 'Private source'));

  item.append(title, body, links);
  const search = [name, labels.get(group), result, access, repo, ...stack, ...concepts]
    .join(' ').toLowerCase();
  return {item, group, search};
}

const entries = projects.map(createEntry);
list.append(...entries.map(entry => entry.item));

function filter() {
  const terms = query.value.trim().toLowerCase().split(/\s+/);
  let visible = 0;
  for (const {item, group, search} of entries) {
    item.hidden = Boolean(area.value && area.value !== group) || !terms.every(term => search.includes(term));
    if (!item.hidden) visible++;
  }
  count.textContent = visible === entries.length ? visible + ' projects' :
    visible === 0 ? 'No matching projects' : visible + ' of ' + entries.length + ' projects';
  document.querySelector('#no-results').hidden = visible !== 0;
  form.querySelector('button').disabled = !area.value && !query.value;
}

function sync() {
  filter();
  const url = new URL(location.href);
  if (query.value) url.searchParams.set('q', query.value);
  else url.searchParams.delete('q');
  if (area.value) url.searchParams.set('area', area.value);
  else url.searchParams.delete('area');
  url.hash = '';
  history.replaceState(null, '', url);
}

function load() {
  const params = new URLSearchParams(location.search);
  query.value = params.get('q') || '';
  area.value = labels.has(params.get('area')) ? params.get('area') : '';
  const anchor = document.getElementById(location.hash.slice(1));
  if (anchor?.parentElement === list) {
    query.value = '';
    area.value = '';
  }
  filter();
  // Rows are added by the module after the browser's initial fragment lookup.
  if (anchor?.parentElement === list) anchor.scrollIntoView({behavior:'instant', block:'start'});
}

query.addEventListener('input', sync);
area.addEventListener('change', sync);
form.addEventListener('submit', event => {
  event.preventDefault();
  sync();
});
form.addEventListener('reset', event => {
  event.preventDefault();
  query.value = '';
  area.value = '';
  sync();
  query.focus();
});
window.addEventListener('popstate', load);

document.querySelector('#directory-fallback').hidden = true;
document.querySelector('#directory-browser').hidden = false;
load();
