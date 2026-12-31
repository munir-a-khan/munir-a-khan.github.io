// Keep one set of local marks across the terrain, legend and project list.
const marks = new Map();
function register(folder, names) {
  for (const [label, file] of Object.entries(names)) marks.set(label, 'assets/' + folder + file + '.svg');
}
register('marks/', {
  Python:'python', Rust:'rust', React:'react', JavaScript:'javascript', TypeScript:'typescript',
  SQLite:'sqlite', Bash:'bash', FastAPI:'fastapi', WebSockets:'websockets', Docker:'docker',
  Apptainer:'apptainer', Codex:'codex', 'GitHub Pages':'github'
});
register('', {MPI:'mpi-symbol', Slurm:'slurm-symbol'});
register('stack/', {
  'Node.js':'nodejs', 'Discord.js':'discordjs', 'Google Sheets':'sheets', 'Mapbox GL':'mapbox',
  'C++':'cpp', C:'c', Java:'java', HTML:'html', CSS:'css', SQL:'sql', MATLAB:'matlab',
  Express:'express', PostgreSQL:'postgresql', PyTorch:'pytorch', Vite:'vite', Tauri:'tauri',
  Wireshark:'wireshark', GCC:'gcc', SVG:'svg'
});

// Neutral line symbols for disciplines and tools without a brand mark.
const paths = {
  languages:'m7 6-6 6 6 6M17 6l6 6-6 6M14 3l-4 18',
  tools:'M20 4l-4 4-2-2 4-4a6 6 0 0 0-8 7l-7 7a3 3 0 0 0 5 5l7-7a6 6 0 0 0 5-10Z',
  concepts:'m12 2 10 5-10 5L2 7Zm-10 10 10 5 10-5M2 17l10 5 10-5',
  'Fault tolerance':'m12 2 9 4c0 9-3 13-9 16C6 19 3 15 3 6zM8 12l3 3 5-6',
  'Market analysis':'M3 20V4M3 20h18M6 14l5-5 4 3 6-8M16 4h5v5',
  'Event processing':'M3 4h6v6H3zM15 14h6v6h-6zM6 10v7h6m-2-2 2 2-2 2M18 14V7h-6m2-2-2 2 2 2',
  Observability:'M1 12Q12-4 23 12 12 28 1 12ZM9 12a3 3 0 1 0 6 0 3 3 0 1 0-6 0',
  Robotics:'M3 7h18v13H3zM12 7V3M10 3h4M8 11v2m8-2v2M9 17h6',
  'Real-time data':'M2 13h5l3-10 4 18 3-11 2 3h3',
  'Document processing':'M5 2h10l4 4v16H5ZM9 9h6m-6 4h6m-6 4h4',
  Automation:'M14 2 4 14h7l-1 8 10-12h-7z',
  'Parallel computing':'M3 6h18m-3-3 3 3-3 3M3 12h18m-3-3 3 3-3 3M3 18h18m-3-3 3 3-3 3',
  Benchmarking:'M4 19a10 10 0 1 1 16 0zM12 15l5-6M6 11l1 1m5-6v2',
  OCR:'M3 8V3h5m8 0h5v5M3 16v5h5m8 0h5v-5M8 8h8m-4 0v8',
  Testing:'M4 4h16v16H4zM8 12l3 3 5-6',
  Mapping:'M3 5l6-2 6 2 6-2v16l-6 2-6-2-6 2zM9 3v16m6-14v16',
  'Issue tracking':'M3 12a9 9 0 1 0 18 0 9 9 0 1 0-18 0M12 7v6m0 3v1',
  'Pattern matching':'M3 8V3h5m8 0h5v5M3 16v5h5m8 0h5v-5M8 12l3 3 5-6',
  'Log analysis':'M3 4h16M3 9h8m-8 5h5m-5 5h5M12 15a4 4 0 1 0 8 0 4 4 0 1 0-8 0m7 3 3 3',
  Simulation:'m12 2 9 5v10l-9 5-9-5V7Zm-9 5 9 5 9-5m-9 5v10',
  'Machine learning':'M3 4h6v5H3zM3 15h6v5H3zM15 9h6v6h-6zM9 6l6 5m-6 7 6-5',
  'Text to speech':'M3 6h9M7 6v12m7-9v6m4-9v12m4-8v4',
  'Data visualization':'M3 21V11h4v10zm7 0V3h4v18zm7 0V7h4v14z',
  Accessibility:'M10 4a2 2 0 1 0 4 0 2 2 0 1 0-4 0M3 8l9 2 9-2m-9 2v4l-5 8m5-8 5 8',
  'Data extraction':'M12 2v13m-5-5 5 5 5-5M3 14v6h18v-6',
  'Data structures':'M9 3h6v6H9zM3 15h6v6H3zm12 0h6v6h-6zM12 9v3m-6 3v-3h12v3',
  'File handling':'M2 5h8l2 3h10v12H2zM2 11h20',
  'User interfaces':'M2 4h20v16H2zM2 9h20m-14 0v11',
  Algorithms:'M2 4h7v7H2zM15 14h7v7h-7zM9 7h9v4m-3-3 3 3 3-3',
  'Computer architecture':'M5 5h14v14H5zM9 9h6v6H9zM9 2v3m6-3v3M9 19v3m6-3v3M2 9h3m-3 6h3m14-6h3m-3 6h3',
  'Object-oriented programming':'M3 4h18v16H3zM3 10h18M7 15h4',
  'Computer vision':'M3 8V3h5m8 0h5v5M3 16v5h5m8 0h5v-5M8 12a4 4 0 1 0 8 0 4 4 0 1 0-8 0',
  'Image processing':'M3 3h18v18H3zM3 18l6-6 4 4 3-3 5 5M15 8h1',
  Other:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z'
};
export function stackMark(name, group = 'Other') {
  let node;
  if (marks.has(name)) {
    node = document.createElement('img');
    node.alt = '';
    node.src = marks.get(name);
  } else {
    node = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    node.setAttribute('viewBox','0 0 24 24');
    const path = document.createElementNS(node.namespaceURI, 'path');
    path.setAttribute('d', paths[name] || paths[group]);
    node.append(path);
  }
  node.classList.add('stack-mark');
  node.setAttribute('aria-hidden','true');
  return node;
}
