// The map and directory share one record per project. Tags describe the work
// shown here, including tools used in team experiments and selected coursework.
export const projects = [
  {
    id: 'job-runner', group: 'systems', repo: 'reliable-job-runner', access: 'public',
    name: 'Reliable Job Runner', url: '#reliable-job-runner',
    result: 'Recovers a job after a worker crashes without saving a second result.',
    languages: ['Python'], tools: ['SQLite'], concepts: ['Fault tolerance']
  },
  {
    id: 'skyflip', group: 'systems', repo: null, access: 'private',
    name: 'SkyFlip', url: '#skyflip',
    result: 'Checks pending orders against inventory before spending again.',
    languages: ['Rust', 'JavaScript'], tools: ['SQLite'], concepts: ['Fault tolerance', 'Market analysis']
  },
  {
    id: 'warframe', group: 'games', repo: null, access: 'private',
    name: 'Warframe Market Bot', url: '#warframe',
    result: 'Matched trade posts to player filters and sent Discord alerts with item stats and suggested replies.',
    languages: ['Python', 'JavaScript', 'SQL'], tools: ['Node.js', 'SQLite', 'Discord.js', 'Wireshark'], concepts: ['Event processing', 'Observability']
  },
  {
    id: 'amiga', group: 'research', repo: 'farm-ng-amiga-autonomous-navigation', access: 'team',
    name: 'AMIGA', url: '#amiga-title',
    result: 'Connected camera and GPS data to the operator’s controls on our team’s field robot.',
    languages: ['Python', 'TypeScript'], tools: ['React', 'FastAPI', 'WebSockets'], concepts: ['Robotics', 'Real-time data']
  },
  {
    id: 'docshots', group: 'tools', repo: 'docshots', access: 'public',
    name: 'DocShots', url: '#docshots',
    result: 'Kept 347 screenshots in order across 248 document entries.',
    languages: ['JavaScript'], tools: ['React', 'Node.js', 'Express', 'PostgreSQL'], concepts: ['Document processing', 'Automation']
  },
  {
    id: 'nrel', group: 'research', repo: null, access: 'research',
    name: 'NREL Kestrel', url: '#nrel',
    result: 'Measured how a parallel workload scaled to 208 CPU cores.',
    languages: ['Python', 'Bash'], tools: ['MPI', 'Slurm', 'Docker', 'Apptainer'], concepts: ['Parallel computing', 'Benchmarking']
  },
  {
    id: 'rental-yield', group: 'tools', repo: 'rental-yield-scanner', access: 'public',
    name: 'Rental Yield Scanner', url: '#rental-yield-scanner',
    result: 'Checks GPU rental costs against bids, fees and available depth.',
    languages: ['Python', 'C'], tools: ['Docker'], concepts: ['Market analysis']
  },
  {
    id: 'rivenforge', group: 'games', repo: 'rivenforge', access: 'public',
    name: 'rivenforge', url: '#riven-title',
    result: 'Reads item stats from screenshots and flags uncertain results for review.',
    languages: ['Python', 'TypeScript', 'Rust'], tools: ['React', 'Tauri', 'FastAPI'], concepts: ['OCR', 'Market analysis']
  },
  {
    id: 'nr-chalices', group: 'games', repo: 'nr-chalices-relics', access: 'public',
    name: 'NR Chalices & Relics', url: '#nr-chalices',
    result: 'The private mod adapts combat encounters. Its public Relics builder adds 30 weapon gem recipes across six root chalices.',
    languages: ['Python'], tools: ['unittest'], concepts: ['Automation', 'Testing']
  },
  {
    id: 'aion', group: 'games', repo: 'aion-progress', access: 'public',
    name: 'AION 2 Progress', url: '#aion-progress',
    result: 'Tracks quests in a spreadsheet and compares character snapshots.',
    languages: ['Python'], tools: ['Google Sheets', 'Codex'], concepts: ['Automation']
  },
  {
    id: 'job-search', group: 'web', repo: 'job-search-command-center', access: 'public',
    name: 'Job Search Command Center', url: 'https://github.com/munir-a-khan/job-search-command-center',
    result: 'Extracts job requirements and tracks applications and follow-ups.',
    languages: ['Python', 'JavaScript'], tools: ['React', 'FastAPI', 'SQLite'], concepts: ['Automation', 'Document processing']
  },
  {
    id: 'community-map', group: 'web', repo: null, access: 'private',
    name: 'Local Reporter', url: 'projects.html#community-map',
    result: 'A prototype for reporting and tracking neighborhood issues on a map.',
    languages: ['TypeScript'], tools: ['React', 'Mapbox GL', 'Vite'], concepts: ['Mapping', 'Issue tracking']
  },
  {
    id: 'tile-scanner', group: 'games', repo: null, access: 'private',
    name: 'Warframe Tile Scanner', url: 'projects.html#tile-scanner',
    result: 'Compared level layouts by matching recurring patterns in game logs.',
    languages: ['Python'], tools: ['argparse'], concepts: ['Pattern matching', 'Log analysis']
  },
  {
    id: 'spot-lab', group: 'systems', repo: null, access: 'private',
    name: 'Kraken Spot Lab', url: 'projects.html#spot-lab',
    result: 'Replays public market data to test trading behavior in simulation.',
    languages: ['Python', 'Rust'], tools: ['Docker'], concepts: ['Simulation', 'Market analysis']
  },
  {
    id: 'indyscc', group: 'research', repo: 'IndySCC24', access: 'team',
    name: 'IndySCC 2024', url: 'https://github.com/KillgoreAlpha/IndySCC24/pull/2',
    result: 'Tuned compiler flags and MPI settings for Linpack and contributed benchmark inputs and results for runs on 1 to 30 nodes.',
    languages: ['Bash', 'Python'], tools: ['MPI', 'HPL', 'Slurm'], concepts: ['Parallel computing', 'Benchmarking']
  },
  {
    id: 'mlperf', group: 'research', repo: 'cm4mlperf-inference', access: 'team',
    name: 'MLPerf Inference', url: 'https://github.com/mlcommons/cm4mlperf-inference/pull/69',
    result: 'Submitted BERT inference accuracy and performance measurements that MLCommons merged into its results repository.',
    languages: ['Python'], tools: ['MLPerf', 'PyTorch'], concepts: ['Machine learning', 'Benchmarking']
  },
  {
    id: 'story-video', group: 'tools', repo: 'reddit-story-video-generator', access: 'public',
    name: 'Reddit Story Video Generator', url: 'https://github.com/munir-a-khan/reddit-story-video-generator',
    result: 'Pairs narrated stories with timed text and tracks processed posts in SQLite to avoid repeats.',
    languages: ['Python'], tools: ['MoviePy', 'PRAW', 'SQLite'], concepts: ['Automation', 'Text to speech']
  },
  {
    id: 'portfolio', group: 'web', repo: 'munir-a-khan.github.io', access: 'public',
    name: 'Portfolio', url: 'https://github.com/munir-a-khan/munir-a-khan.github.io',
    result: 'Draws the interactive terrain and calculates the chart from the same project list.',
    languages: ['HTML', 'CSS', 'JavaScript'], tools: ['Canvas', 'SVG', 'GitHub Pages'], concepts: ['Data visualization', 'Accessibility']
  },
  {
    id: 'comments', group: 'tools', repo: 'Python-Projects', access: 'public',
    name: 'YouTube Comment Export', url: 'https://github.com/munir-a-khan/Python-Projects',
    result: 'Exports YouTube comments to a CSV file with each author, date and comment in separate columns.',
    languages: ['Python'], tools: ['Requests', 'CSV'], concepts: ['Data extraction']
  },
  {
    id: 'cpp-projects', group: 'tools', repo: 'C---Projects', access: 'public',
    name: 'C++ Side Projects', url: 'https://github.com/munir-a-khan/C---Projects',
    result: 'Built a command-line budget planner that groups transactions by category, alongside early file and struct exercises.',
    languages: ['C++'], tools: ['C++ standard library'], concepts: ['Data structures', 'File handling']
  },
  {
    id: 'calculator', group: 'web', repo: 'HTML-CSS-JAVASCRIPT', access: 'public',
    name: 'Browser Calculator', url: 'https://github.com/munir-a-khan/HTML-CSS-JAVASCRIPT',
    result: 'An early calculator interface preserved in the project’s downloadable archive.',
    languages: ['HTML', 'CSS', 'JavaScript'], tools: ['Browser DOM'], concepts: ['User interfaces']
  },
  {
    id: 'car-order', group: 'coursework', repo: 'MunirHondaCarScam', access: 'public',
    name: 'Car Order Form', url: 'https://github.com/munir-a-khan/MunirHondaCarScam',
    result: 'Built a Java Swing form in high school that displays an order total when the user clicks a button.',
    languages: ['Java'], tools: ['Swing'], concepts: ['User interfaces', 'Event processing']
  },
  {
    id: 'java-exercises', group: 'coursework', repo: 'Highschool_Java_Projects', access: 'public',
    name: 'High School Java Projects', url: 'https://github.com/munir-a-khan/Highschool_Java_Projects',
    result: 'Practiced string and array operations through anagram games, Hangman and sorting exercises.',
    languages: ['Java'], tools: ['Apache Ant'], concepts: ['Data structures', 'Algorithms']
  },
  {
    id: 'data-structures', group: 'coursework', repo: 'Data-Structures-UC-MERCED', access: 'public',
    name: 'Data Structures', url: 'https://github.com/munir-a-khan/Data-Structures-UC-MERCED',
    result: 'Implemented lists, queues, hash tables and binary search trees in UC Merced’s CSE 030 labs.',
    languages: ['C++'], tools: ['GCC', 'Make', 'Igloo'], concepts: ['Data structures', 'Testing']
  },
  {
    id: 'computer-organization', group: 'coursework', repo: 'CSE-31', access: 'public',
    name: 'Computer Organization', url: 'https://github.com/munir-a-khan/CSE-31',
    result: 'Explored memory, pointers, recursion and caches through C and MIPS exercises in CSE 031.',
    languages: ['C', 'MIPS assembly'], tools: ['GCC', 'MARS'], concepts: ['Computer architecture']
  },
  {
    id: 'algorithms', group: 'coursework', repo: 'CSE100', access: 'public',
    name: 'Algorithm Design and Analysis', url: 'https://github.com/munir-a-khan/CSE100',
    result: 'Worked through sorting, dynamic programming and graph algorithms in CSE 100 labs with input fixtures and expected outputs.',
    languages: ['C++'], tools: ['GCC', 'Make'], concepts: ['Algorithms', 'Testing']
  },
  {
    id: 'oop', group: 'coursework', repo: 'CSE-165', access: 'public',
    name: 'Object-Oriented Programming', url: 'https://github.com/munir-a-khan/CSE-165',
    result: 'Practiced classes, inheritance, pointers and virtual methods across eight CSE 165 labs.',
    languages: ['C++'], tools: ['GCC'], concepts: ['Object-oriented programming']
  },
  {
    id: 'computer-vision', group: 'coursework', repo: 'CSE-185', access: 'public',
    name: 'Computer Vision', url: 'https://github.com/munir-a-khan/CSE-185',
    result: 'Used spatial filters, image pyramids and template matching to study edges and features in CSE 185.',
    languages: ['MATLAB'], tools: ['Image Processing Toolbox'], concepts: ['Computer vision', 'Image processing']
  }
];
