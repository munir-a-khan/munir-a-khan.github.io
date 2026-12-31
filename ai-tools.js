import {projects} from './work.js?v=ledger2';

// These are development and production notes, separate from the project's stack.
// One entry per project and tool. The same records drive peaks, radar, bars and links.
const byId = new Map(projects.map(p => [p.id, p]));
function use(id, tasks, note, href) {
  const project = byId.get(id);
  return {id, name:project.name, url:href || project.url, note, tasks:tasks.split(' ')};
}

const github = 'https://github.com/munir-a-khan/';
export const tools = [
  {
    name:'Claude', color:'#cc5026', u:.14, v:-.36, rise:126, width:.23,
    icon:'assets/marks/claude.svg', purpose:'API integration and code review',
    work:[
      use('job-search', 'Automation Coding', 'I call the Claude API to separate required skills from preferred ones, then validate the JSON in Python.', github+'job-search-command-center#why-this-project-leans-on-claude'),
      use('docshots', 'Coding', 'I paired with Claude on the document parser and checked the order of 347 screenshots against the original Google Doc.', github+'docshots#what-i-wrote-and-what-ai-wrote'),
      use('job-runner', 'Debugging Testing', 'A Claude review caught a timing issue when workers waited for a database lock. I added a regression test.', github+'reliable-job-runner/blob/main/docs/VALIDATION.md'),
      use('rivenforge', 'Debugging Coding', 'Claude helped fix a parser that counted the same weapon stat twice when two builds shared it.', github+'rivenforge/commit/28acb672de11420447076b283d34a38c73e0560c'),
      use('skyflip', 'Debugging', 'I used Claude Code to review alert priority and timing against anonymized replay results.', 'skyflip.html')
    ]
  },
  {
    name:'Codex', color:'#007462', u:-.68, v:-.56, rise:76, width:.24,
    icon:'assets/marks/codex.svg', purpose:'Development and automation',
    work:[
      use('aion', 'Automation', 'My Codex skill reads a quest screenshot and uses the Google Drive connector to highlight my current quest in Sheets.', github+'aion-progress#example-update'),
      use('portfolio', 'Coding Testing', 'I used Codex to build this terrain and check that the chart matches the project list on desktop and mobile.', github+'munir-a-khan.github.io/blob/main/terrain.js'),
      use('rental-yield', 'Automation Research', 'I wrote a skill for Codex to compare GPU rental prices with bids and identify windows with a positive margin.', github+'rental-yield-scanner/tree/main/.agents/skills/rental-yield-scanner'),
      use('skyflip', 'Demos', 'I used Codex to replay two partial fills and a resale in an offline copy of the dashboard for the demo.', 'skyflip.html'),
      use('warframe', 'Demos', 'I used Codex to build the demo from offline dashboard screens and mask player names in the Discord alerts.', 'warframe.html')
    ]
  },
  {
    name:'ChatGPT', color:'#346aad', u:.77, v:.25, rise:76, width:.23,
    icon:'assets/marks/openai.svg', purpose:'Research and testing',
    work:[
      use('warframe', 'Research Testing', 'I used GPT in a virtual machine to test whether a standalone IRC client could receive trade chat independently of the game display.', 'warframe.html#irc')
    ]
  },
  {
    name:'Sound', color:'#8c4ca4', u:-.92, v:.23, rise:76, width:.23,
    icon:'assets/sound-symbol.svg', purpose:'Demo audio',
    work:[
      use('skyflip', 'Demos', 'I timed the metallic ticks to the two order fills and used a two-note chime when the sale cleared.', 'skyflip.html'),
      use('warframe', 'Demos', 'I used Sound for the demo score, keystrokes and the chime that marks each archived Discord alert.', 'warframe.html')
    ]
  },
  {
    name:'Graphify', color:'#ab6807', u:.28, v:.92, rise:78, width:.21,
    icon:'assets/graphify-symbol.svg', purpose:'Code research',
    work:[
      use('skyflip', 'Research', 'I queried the code graph to find related pricing logic, then checked the calculations in the Rust source.', 'skyflip.html')
    ]
  },
  {
    name:'Playwright', color:'#147f99', u:-.45, v:.93, rise:40, width:.22,
    icon:'assets/marks/playwright.svg', purpose:'Browser testing',
    work:[
      use('portfolio', 'Testing', 'I tested keyboard navigation, chapter changes and caption placement on phone and desktop layouts.'),
      use('job-runner', 'Testing Automation', 'I used a browser test to submit sample jobs and check their status after refreshing the dashboard.', github+'reliable-job-runner/blob/main/docs/VALIDATION.md'),
      use('skyflip', 'Testing', 'I tested whether the dashboard kept keyboard focus during background updates using offline data.', 'skyflip.html')
    ]
  }
];

const make = (tag, text) => {
  const el = document.createElement(tag);
  if (text) el.textContent = text;
  return el;
};
function svg(tag, attrs) {
  const el = document.createElementNS('http://www.w3.org/2000/svg', tag);
  for (const [key, value] of Object.entries(attrs)) el.setAttribute(key, value);
  return el;
}

// A project may have a development note and a demo note. Merge by ID,
// so that a single project is never counted twice on the same axis.
const areas = [
  ['Testing','#057967'], ['Coding','#037fbb'], ['Demos','#9354b4'],
  ['Automation','#d34f25'], ['Debugging','#b17608'], ['Research','#0b9182']
].map(([name,color]) => {
  const unique=new Map();
  for (const tool of tools) for (const entry of tool.work) {
    if (!entry.tasks.includes(name)) continue;
    const prior=unique.get(entry.id);
    if (prior) {
      prior.via.push(tool.name);
      prior.note+=' '+entry.note;
    } else unique.set(entry.id,{...entry,via:[tool.name]});
  }
  return {name,color,work:[...unique.values()]};
});

export function toolIcon(tool) {
  const img=make('img');
  img.src=tool.icon;
  img.alt='';
  img.width=20;
  img.height=20;
  return img;
}

// Six evenly spaced axes. Radius and bar length use the same linear unit.
export function initRadar(panel, choose) {
  const chart = panel.querySelector('.radar');
  const bars = panel.querySelector('.ai-bars');
  const title = panel.querySelector('.ai-result');
  const list = panel.querySelector('.ai-work');
  const picker = panel.querySelector('.tool-picker');
  const series = [...areas].sort((a,b) => b.work.length-a.work.length);
  const limit = series[0].work.length;
  const axes = areas.map((tool,i) => {
    const angle = i * Math.PI / 3;
    return {tool, x:Math.sin(angle), y:-Math.cos(angle)};
  });
  const point = (a, r) => [210 + a.x*r, 167 + a.y*r].map(n=>+n.toFixed(2));
  const radius = a => 119*a.tool.work.length/limit;
  const vertices = axes.map(a=>point(a,radius(a)));
  const grid = svg('g',{class:'radar-grid'});
  for (let n=limit; n>0; n--) {
    grid.append(svg('polygon',{points:axes.map(a=>point(a,119*n/limit)).join(' ')}));
  }
  for (const axis of axes) {
    const [x2,y2] = point(axis,127);
    grid.append(svg('line',{x1:210,y1:167,x2,y2}));
  }
  chart.append(grid);
  const profile = svg('g',{class:'radar-shape'});
  // A triangle from the centre to each edge gives the plot its faceted fill.
  for (const [i,axis] of axes.entries()) {
    const next = (i+1)%axes.length;
    const id = 'facet-'+i;
    const gradient = svg('linearGradient',{id,gradientUnits:'userSpaceOnUse', x1:vertices[i][0],
      y1:vertices[i][1], x2:vertices[next][0], y2:vertices[next][1]});
    for (const [offset,color] of [[0,axis.tool.color],[1,axes[next].tool.color]]) {
      gradient.append(svg('stop',{offset,'stop-color':color}));
    }
    const edge = [vertices[i],vertices[next]].join(' ');
    profile.append(gradient,svg('polygon',{points:'210,167 '+edge, fill:'url(#'+id+')', 'fill-opacity':.67}),
      svg('polyline',{points:edge,fill:'none',stroke:'url(#'+id+')','stroke-width':2.6}));
  }
  chart.append(profile);
  for(const tool of tools) {
    const btn=make('button');
    btn.type='button';
    btn.append(toolIcon(tool),tool.name);
    btn.setAttribute('aria-controls',list.id);
    btn.style.setProperty('--tone',tool.color);
    btn.addEventListener('click',()=>{
      choose(tool);
      revealExample();
    });
    picker.append(btn);
  }
  const targets = new Map();
  for (const [i,axis] of axes.entries()) {
    const {tool} = axis;
    const [cx,cy] = vertices[i];
    const [x,y] = point(axis,143);
    const side = Math.abs(axis.x)<.1 ? 0 : Math.sign(axis.x);
    const g = svg('g',{class:'radar-axis',color:tool.color});
    const label = svg('text',{x,y:y+5,'text-anchor':side>0?'start':side<0?'end':'middle'});
    label.textContent = tool.name;
    g.append(svg('line',{x1:210,y1:167,x2:cx,y2:cy}),
      svg('circle',{class:'halo',cx,cy,r:12}),
      svg('circle',{class:'vertex',cx,cy,r:6}),
      svg('circle',{fill:'transparent',cx,cy,r:20}),
      svg('rect',{fill:'transparent',x:x-47+side*39,y:y-20,width:94,height:40}),label);
    g.addEventListener('click',()=>chooseArea(tool));
    chart.append(g);
    targets.set(tool,g);
  }
  for (const tool of series) {
    const btn = make('button');
    btn.type='button';
    btn.style.setProperty('--tone',tool.color);
    btn.style.setProperty('--share',tool.work.length/limit);
    btn.setAttribute('aria-controls',list.id);
    const count = tool.work.length;
    btn.setAttribute('aria-label',tool.name+' '+count+(count===1?' project':' projects'));
    btn.append(make('span',tool.name),' ',make('i'),make('b',String(count)));
    btn.addEventListener('click',()=>chooseArea(tool));
    btn.addEventListener('pointerenter',()=>targets.get(tool).classList.add('preview'));
    btn.addEventListener('pointerleave',()=>targets.get(tool).classList.remove('preview'));
    bars.append(btn);
  }
  let active;
  function revealExample() {
    const end = list.firstElementChild.getBoundingClientRect().bottom;
    if (end>innerHeight-16) window.scrollBy({top:end-innerHeight+16,behavior:'instant'});
  }
  function chooseArea(area) {
    select(area);
    revealExample();
    const url = new URL(location.href);
    url.searchParams.delete('ai');
    url.searchParams.set('task',area.name);
    url.hash='ai-tools';
    history.replaceState(history.state,'',url);
  }
  function select(tool,taskName) {
    tool = areas.find(area=>area.name===taskName) || tool;
    if (tool===active) return;
    active = tool;
    tools.forEach((item,i)=>picker.children[i].setAttribute('aria-pressed',String(item===tool)));
    series.forEach((item,i)=>{
      bars.children[i].setAttribute('aria-pressed', String(item===tool));
      const related = tools.includes(tool) && tool.work.some(entry=>entry.tasks.includes(item.name));
      targets.get(item).classList.toggle('active',item===tool || related);
      bars.children[i].classList.toggle('related',related);
    });
    const n=tool.work.length;
    title.textContent=n===1?tool.name+' at work':tool.name+' in '+n+' projects';
    panel.style.setProperty('--active-tone',tool.color);
    list.replaceChildren(...tool.work.map(work=>{
      const row = make('li'), link=make('a',work.name);
      link.href=work.url;
      row.append(link);
      if(work.via) row.append(make('small',work.via.join(' + ')));
      row.append(make('p',work.note));
      return row;
    }));
    list.scrollTop=0;
  }
  select(tools[0]);
  new IntersectionObserver(([entry])=>{
    panel.classList.toggle('in-view',entry.isIntersecting);
  }).observe(panel);
  panel.classList.add('interactive');
  return {select, revealExample};
}
