// One entry per project, with each documented tag listed once per category.
const projects = [
  {
    name: 'Reliable Job Runner', url: '#reliable-job-runner',
    result: 'Recovers a job after a worker crashes without saving a second result.',
    languages: ['Python'], tools: ['SQLite'], concepts: ['Fault tolerance']
  },
  {
    name: 'SkyFlip', url: '#skyflip',
    result: 'Checks pending orders against inventory before spending again.',
    languages: ['Rust', 'JavaScript'], tools: ['SQLite'], concepts: ['Fault tolerance', 'Market analysis']
  },
  {
    name: 'AMIGA', url: '#amiga-title',
    result: 'Connected camera and GPS data to the operator’s controls on our team’s field robot.',
    languages: ['Python', 'TypeScript'], tools: ['React', 'FastAPI', 'WebSockets'], concepts: ['Robotics', 'Real-time data']
  },
  {
    name: 'DocShots', url: '#docshots',
    result: 'Kept 347 screenshots in order across 248 document entries.',
    languages: ['JavaScript'], tools: ['React', 'Node.js', 'Express', 'PostgreSQL'], concepts: ['Document processing', 'Automation']
  },
  {
    name: 'NREL Kestrel', url: '#nrel',
    result: 'Measured how a parallel workload scaled to 208 CPU cores.',
    languages: ['Python', 'Bash'], tools: ['MPI', 'Slurm', 'Docker', 'Apptainer'], concepts: ['Parallel computing', 'Benchmarking']
  },
  {
    name: 'Rental Yield Scanner', url: '#rental-yield-scanner',
    result: 'Checks GPU rental costs against bids, fees and available depth.',
    languages: ['Python', 'C'], tools: ['Docker'], concepts: ['Market analysis']
  },
  {
    name: 'rivenforge', url: '#riven-title',
    result: 'Reads item stats from screenshots and flags uncertain results for review.',
    languages: ['Python', 'TypeScript', 'Rust'], tools: ['React', 'Tauri', 'FastAPI'], concepts: ['OCR', 'Market analysis']
  },
  {
    name: 'NR Chalices Relics', url: '#nr-chalices',
    result: 'Builds 30 weapon gem recipes across six root chalices.',
    languages: ['Python'], tools: ['unittest'], concepts: ['Automation', 'Testing']
  },
  {
    name: 'AION 2 Progress', url: '#aion-progress',
    result: 'Tracks quests in a spreadsheet and compares character snapshots.',
    languages: ['Python'], tools: ['Google Sheets', 'Codex'], concepts: ['Automation']
  },
  {
    name: 'Job Search Command Center', url: 'https://github.com/munir-a-khan/job-search-command-center',
    result: 'Extracts job requirements and tracks applications and follow-ups.',
    languages: ['Python', 'JavaScript'], tools: ['React', 'FastAPI', 'SQLite'], concepts: ['Automation', 'Document processing']
  }
];

export function projectsFor(tech) {
  return projects.filter(p => !tech || p.languages.includes(tech) || p.tools.includes(tech));
}

// Keep percentages additive at whole-number precision, even for ties.
function apportion(items, total) {
  const values = items.map(item => item.count * 100 / total);
  const whole = values.map(Math.floor);
  const ranked = values.map((value, i) => ({i, remainder: value - whole[i]}))
    .sort((a, b) => b.remainder - a.remainder);
  for (const {i} of ranked.slice(0, 100 - whole.reduce((a,b) => a+b, 0))) whole[i]++;
  items.forEach((item, i) => item.percent = whole[i]);
}

function shares(selected, by) {
  const counts = new Map();
  for (const p of selected) {
    for (const tag of p[by]) counts.set(tag, (counts.get(tag) || 0) + 1);
  }
  const tags = Array.from(counts, ([label, count]) => ({label, count, tags: [label]}))
    .sort((a,b) => b.count - a.count || a.label.localeCompare(b.label, 'en'));
  const total = tags.reduce((sum, tag) => sum + tag.count, 0);
  const rest = tags.length > 5 ? tags.splice(4) : [];
  if (rest.length) tags.push({
    label: 'Other', tags: rest.map(x => x.label), count: rest.reduce((count, x) => count + x.count, 0)
  });
  if (total) apportion(tags, total);
  return {tags, total, rest};
}

function element(type, text) {
  const node = document.createElement(type);
  if (text !== undefined) node.textContent = text;
  return node;
}

export function initBreakdown(peaks, switchPeak, close) {
  const panel = document.getElementById('project-mix');
  const get = selector => panel.querySelector(selector);
  const chooser = get('select');
  const list = get('.project-list');
  const reset = get('.mix-count button');
  const mode = [...panel.querySelectorAll('[data-by]')];
  const graph = get('.donut svg');
  const legend = get('.chart-key');
  const rest = get('.remaining');
  const note = get('.mix-explainer');
  const initialView = new URLSearchParams(location.search).get('by');
  let by = mode.some(item => item.dataset.by === initialView) ? initialView : 'languages';
  let rows = [];

  for (const {name} of peaks) chooser.add(new Option(name, name));
  chooser.addEventListener('change', () => {
    switchPeak(chooser.value);
    show(chooser.value);
  });
  reset.addEventListener('click', () => {
    const firstMissing = rows.find(row => !row.input.checked);
    rows.forEach(row => row.input.checked = true);
    render();
    firstMissing?.input.focus();
  });
  get('.close-mix').addEventListener('click', close);
  for (const button of mode) {
    button.addEventListener('click', () => {
      by = button.dataset.by;
      render();
    });
  }

  function buildRow(project) {
    const li = element('li');
    const input = element('input');
    input.type = 'checkbox';
    input.checked = true;
    input.name = 'include-project';
    input.value = project.name;
    input.setAttribute('aria-label', 'Include ' + project.name + ' in chart');
    input.addEventListener('change', render);
    const label = element('label');
    label.append(input);
    const link = element('a', project.name);
    link.href = project.url;
    const text = element('div');
    const topics = element('small');
    text.append(link, element('p', project.result), topics);
    li.append(label, text);
    return {project, li, input, topics};
  }
  const entries = new Map(projects.map(p => [p,buildRow(p)]));
  function show(tech, expand = true) {
    chooser.value = tech;
    panel.hidden = !expand;
    rows = projectsFor(tech).map(project => entries.get(project));
    for (const {input} of rows) input.checked = true;
    list.replaceChildren(...rows.map(r => r.li));
    list.scrollTop = 0;
    render();
  }

  function render() {
    for (const item of mode) item.setAttribute('aria-pressed', String(item.dataset.by === by));
    const selected = rows.filter(r => r.input.checked).map(r => r.project);
    const {tags, total, rest: other} = shares(selected, by);
    const size = selected.length;
    get('.mix-count h3').textContent = size + ' of ' + rows.length + (rows.length === 1 ? ' project' : ' projects') + ' selected';
    reset.disabled = size === rows.length;
    rest.hidden = !other.length;
    rest.open = false;
    get('.remaining summary').textContent = 'Other ' + by + ' (' + other.length + ')';
    get('.remaining ul').replaceChildren(...other.map(t => {
      const li = element('li', t.label);
      li.append(element('span', t.count + ' of ' + total + '  (' + (100*t.count/total).toFixed(1) + '%)'));
      return li;
    }));
    for (const {li, topics, project, input} of rows) {
      topics.textContent = project[by].join(', ');
      li.classList.toggle('excluded', !input.checked);
    }
    legend.replaceChildren();
    graph.replaceChildren();
    const singular = {languages: 'language', tools: 'tool', concepts: 'concept'}[by];
    note.textContent = total
      ? 'Share of ' + total + ' ' + singular + (total === 1 ? ' entry. ' : ' entries. ') +
        'Each project counts once for each ' + singular + ' it uses.'
      : 'Select a project to see its ' + by + '.';
    let pinned = null;
    function highlight(tag) {
      get('.donut b').textContent = tag ? tag.percent + '%' : total;
      get('.donut span').textContent = tag ? tag.count + ' of ' + total : total === 1 ? 'entry' : 'entries';
      tags.forEach(t => {
        t.key.classList.toggle('marked', t === tag);
        t.key.setAttribute('aria-pressed', String(t === pinned));
        t.arc.classList.toggle('muted', Boolean(tag) && t !== tag);
      });
      for (const {project, li, input} of rows) {
        li.classList.toggle('matches', Boolean(tag) && input.checked && tag.tags.some(t => project[by].includes(t)));
      }
    }
    let offset = 0;
    for (const [i, tag] of tags.entries()) {
      // One circle per segment preserves a complete ring for a single project with one tag.
      const arc = document.createElementNS(graph.namespaceURI, 'circle');
      const share = tag.count / total * 100;
      const length = tags.length > 1 ? share - .55 : share;
      const style = 'var(--slice-' + i + ')';
      for (const [key,value] of Object.entries({
        cx:100, cy:100, r:80, pathLength:100, stroke:style,
        'stroke-dasharray':length + ' ' + (100-length), 'stroke-dashoffset':-offset
      })) arc.setAttribute(key, value);
      offset += share;
      graph.append(arc);
      const key = element('button');
      key.type = 'button';
      key.style.setProperty('--swatch', style);
      key.title = tag.label + ' (' + tag.count + ' of ' + total + '). Highlight matching projects';
      key.setAttribute('aria-description', tag.count + ' of ' + total + ' entries. Highlight matching projects');
      key.append(element('span', tag.label), ' ', element('b', tag.percent + '%'));
      legend.append(key);
      tag.arc = arc;
      tag.key = key;
      for (const node of [arc, key]) {
        // Scrolling the chart under a stationary cursor should not select a slice.
        let hovering = false;
        node.addEventListener('pointermove', e => {
          if (!hovering && e.pointerType === 'mouse') {
            hovering = true;
            highlight(tag);
          }
        });
        node.addEventListener('pointerleave', () => { hovering = false; highlight(pinned); });
        node.addEventListener('click', () => {
          pinned = pinned === tag ? null : tag;
          highlight(pinned);
          rest.open = pinned?.label === 'Other';
          const match = list.querySelector('.matches');
          if (match && list.scrollHeight > list.clientHeight) {
            list.scrollTop += match.getBoundingClientRect().top - list.getBoundingClientRect().top;
          }
        });
      }
    }
    highlight(null);
  }
  show('', false);
  return show;
}
