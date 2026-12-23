/**
 * Single Source of Truth for Wenxuan Chen's Portfolio
 * ---------------------------------------------------------------------------
 * Update stats, swap in playable game embed URLs, add real YouTube Short IDs,
 * or refresh math/devlog notes here without touching component markup.
 */

export const portfolioData = {
  identity: {
    name: 'Wenxuan Chen',
    initials: 'WC',
    chessHandle: 'Remember9525',
    location: 'Naperville, IL',
    school: 'Neuqua Valley High School',
    gradeLabel: 'Sophomore',
    emailPlaceholder: 'hello@example.com', // Swap with a public contact email if desired
    tagline: 'Competitive Math · Academics · Chess & Engineering',
  },

  nav: [
    { id: 'math-academics', label: 'Math & Academics' },
    { id: 'highlights', label: 'About & Index' },
    { id: 'chess-shorts', label: 'Chess & Shorts' },
    { id: 'game', label: '2D Game' },
    { id: 'athletics', label: 'Athletics' },
    { id: 'contact', label: 'Contact' },
  ],

  hero: {
    eyebrow: 'Sophomore · Neuqua Valley High School · Naperville, IL',
    nameHeading: 'Wenxuan Chen',
    subHeadline: 'Competitive math, quantitative rigor, and building systems on the side.',
    intro:
      'I’m Wenxuan Chen, a Neuqua Valley High School sophomore—an AIME qualifier (103.5 on AMC 10A) and top-4 ICTM competitor who pairs accelerated STEM coursework with 2000-rated chess, YouTube Shorts, and a 2D browser strategy game.',
    ctas: [
      { label: 'Math & Academics', href: '#math-academics', variant: 'primary' },
      { label: 'Chess & Shorts', href: '#chess-shorts', variant: 'secondary' },
      { label: 'Play / Explore the Game', href: '#game', variant: 'ghost' },
    ],
    pillars: [
      {
        coord: 'AMC',
        title: 'Competitive Math',
        subtitle: 'AIME qualifier & NVHS ICTM',
        metric: '103.5 AMC 10A',
        accent: 'emerald',
        href: '#math-academics',
      },
      {
        coord: 'GPA',
        title: 'Academic Rigor',
        subtitle: '7-class Honors & AP track',
        metric: '~3.95 / ~4.57',
        accent: 'emerald',
        href: '#math-academics',
      },
      {
        coord: 'Nf3',
        title: 'Chess & Shorts',
        subtitle: '@Remember9525 · Shorts',
        metric: '2000 Rating',
        accent: 'amber',
        href: '#chess-shorts',
      },
      {
        coord: '2D',
        title: 'Strategy Game',
        subtitle: 'Custom browser RTS build',
        metric: 'Side Project',
        accent: 'sky',
        href: '#game',
      },
    ],
    telemetry: [
      { label: 'AMC 10A', value: '103.5 · AIME Qualifier' },
      { label: 'ICTM Math Team', value: 'Top 4 in Grade' },
      { label: 'GPA Context', value: '~3.95 UW / ~4.57 W' },
      { label: 'Chess.com', value: '2000 (@Remember9525)' },
    ],
  },

  mathAcademics: {
    mathHighlights: [
      {
        badge: 'AMC / AIME',
        metric: '103.5',
        title: 'Sophomore AIME Qualifier',
        detail:
          'Earned a 103.5 on the AMC 10A as a sophomore to qualify for the American Invitational Mathematics Examination (AIME)—built through consistent work on counting, invariants, number theory, and timed problem selection.',
        tags: ['AMC 10A', 'AIME Qualifier', 'Contest Problem Solving'],
      },
      {
        badge: 'ICTM · Neuqua Valley',
        metric: 'Top 4',
        title: 'Top 4 in Grade for ICTM',
        detail:
          'Top-4 sophomore scorer for Neuqua Valley High School’s ICTM Math Team, competing across individual written topics and fast-paced team rounds against strong Illinois programs.',
        tags: ['Neuqua Valley HS', 'ICTM Math Team', 'Timed Precision'],
      },
    ],
    focusAreas: [
      {
        id: 'combinatorics',
        code: '∑ 01',
        title: 'Combinatorics & Counting',
        summary:
          'Bijections, complementary counting, recursion, and expected value—my favorite contest territory because clean structure beats brute-force casework.',
        connection: 'Also carries straight into chess tree calculation and game-state probability.',
      },
      {
        id: 'number-theory',
        code: '≡ 02',
        title: 'Number Theory & Modular Arithmetic',
        summary:
          'Divisibility, modular inverses, bounding, and Diophantine constraints—training disciplined verification on integer-answer AIME problems.',
        connection: 'Sharpens exactness when debugging discrete simulation ticks and hash grids.',
      },
      {
        id: 'geometry-algebra',
        code: '△ 03',
        title: 'Geometry & Algebraic Structure',
        summary:
          'Balancing synthetic intuition (similarity, power of a point, angle chasing) with algebraic and coordinate fallbacks under contest time pressure.',
        connection: 'Directly bridges Honors Precalculus into next year’s AP Calculus BC and Honors Physics.',
      },
    ],
    prepNotes: [
      {
        label: 'Error Log',
        title: 'Reviewing misses over chasing volume',
        detail:
          'After timed AMC/AIME sets, I re-solve missed problems without peeking at full solutions first and record the exact trigger or lemma I overlooked.',
      },
      {
        label: 'Pacing',
        title: 'Clean accuracy on problems 1–18',
        detail:
          'Treating early-to-mid contest questions with strict sanity checks frees calm thinking time for the late AIME-style problems.',
      },
      {
        label: 'Depth Next',
        title: 'Bridging contest math & AP Calculus BC',
        detail:
          'Building proof fluency now while ramping into AP Calculus BC, AP Statistics, AP Chemistry, and Honors Physics junior year.',
      },
    ],
    gpaSnapshot: {
      unweighted: '~3.95',
      weighted: '~4.57',
      framing:
        'Started with freshman straight A’s and maintained strong momentum across a 7-class sophomore load—prioritizing quantitative depth, AP computer science, and steadily raising academic rigor into junior year.',
    },
    years: [
      {
        id: 'freshman',
        grade: '9th Grade',
        label: 'Freshman Foundation',
        status: 'Completed',
        isCurrent: false,
        summary: 'Straight A’s across every class, establishing reliable study habits for accelerated math and STEM.',
        courses: [
          { name: 'Straight A’s across full freshman load', level: '4.0' },
          { name: 'Accelerated math & honors core track', level: 'Honors' },
          { name: 'Boys Soccer (Freshman A) & Band', level: 'Balance' },
        ],
      },
      {
        id: 'sophomore',
        grade: '10th Grade',
        label: 'Current · 7-Class Load',
        status: 'In Progress',
        isCurrent: true,
        summary: 'Combining dual AP Computer Science with Honors Precalculus, Honors Chemistry, and Honors English.',
        courses: [
          { name: 'Honors Precalculus', level: 'Honors' },
          { name: 'AP Computer Science A', level: 'AP' },
          { name: 'AP Computer Science Principles', level: 'AP' },
          { name: 'Honors Chemistry', level: 'Honors' },
          { name: 'Honors English', level: 'Honors' },
          { name: 'Spanish 3', level: 'World Lang' },
          { name: 'Physical Education', level: 'Core' },
        ],
      },
      {
        id: 'junior',
        grade: '11th Grade',
        label: 'Planned Junior Direction',
        status: 'Planned',
        isCurrent: false,
        summary: 'Stepping up into calculus, statistics, lab sciences, and AP writing with summer history acceleration.',
        courses: [
          { name: 'AP Calculus BC', level: 'AP' },
          { name: 'AP Statistics', level: 'AP' },
          { name: 'AP Chemistry', level: 'AP' },
          { name: 'Honors Physics', level: 'Honors' },
          { name: 'AP English Language', level: 'AP' },
          { name: 'Spanish IV', level: 'World Lang' },
        ],
        summerNote: 'Summer Plan: U.S. History to keep the junior STEM block focused.',
      },
    ],
  },

  highlights: {
    aboutSummary:
      'Outside of math contests and classes at Neuqua Valley, I enjoy pursuits that reward clear thinking and steady practice—playing 2000-rated chess, producing tight YouTube Shorts, competing on boys soccer (Freshman A → JV2), drawing from a band background, and building a 2D strategy game in my free time.',
    tags: [
      { id: 'all', label: 'All' },
      { id: 'math', label: 'Competitive Math' },
      { id: 'academics', label: 'Academics' },
      { id: 'chess', label: 'Chess & Shorts' },
      { id: 'game', label: 'Engineering' },
      { id: 'athletics', label: 'Athletics & Band' },
    ],
    items: [
      {
        id: 'aime-qualifier',
        title: 'Sophomore AIME Qualification',
        category: 'math',
        categoryLabel: 'Competitive Math',
        badgeTone: 'emerald',
        stat: '103.5 AMC 10A',
        summary:
          'Qualified for the AIME as a sophomore with a 103.5 on the AMC 10A through structured practice in combinatorics, number theory, and timed accuracy.',
        actionLabel: 'Math profile',
        href: '#math-academics',
      },
      {
        id: 'ictm-top4',
        title: 'Neuqua Valley ICTM Top 4',
        category: 'math',
        categoryLabel: 'Competitive Math',
        badgeTone: 'emerald',
        stat: 'Top 4 in Grade',
        summary:
          'Ranked top 4 in grade for ICTM at Neuqua Valley High School, competing across individual topics and collaborative relay rounds.',
        actionLabel: 'Contest details',
        href: '#math-academics',
      },
      {
        id: 'course-rigor',
        title: 'Accelerated STEM Rigor',
        category: 'academics',
        categoryLabel: 'Academics',
        badgeTone: 'emerald',
        stat: '~3.95 UW / ~4.57 W',
        summary:
          'Freshman straight A’s followed by a 7-class sophomore load (Honors Precalc, AP CSA, AP CSP, Honors Chem) leading into AP Calc BC, AP Stats, and AP Chem.',
        actionLabel: 'Course trajectory',
        href: '#math-academics',
      },
      {
        id: 'chess-2000',
        title: '2000 Chess.com & Shorts',
        category: 'chess',
        categoryLabel: 'Chess & Shorts',
        badgeTone: 'amber',
        stat: '@Remember9525',
        summary:
          'Reached 2000 on Chess.com by focusing on concrete tactical openings—now turning sharp positions and technical ideas into short-form YouTube videos.',
        actionLabel: 'Chess & Shorts',
        href: '#chess-shorts',
      },
      {
        id: 'rts-engine',
        title: '2D Browser Strategy Game',
        category: 'game',
        categoryLabel: 'Engineering',
        badgeTone: 'sky',
        stat: 'Side Project',
        summary:
          'Applying math and CS fundamentals to an Age-of-Empires-inspired 2D browser RTS—focusing on fixed-timestep simulation, spatial grids, and 2D performance.',
        actionLabel: 'Inspect build',
        href: '#game',
      },
      {
        id: 'soccer-band',
        title: 'Boys Soccer & Band Background',
        category: 'athletics',
        categoryLabel: 'Athletics & Band',
        badgeTone: 'sky',
        stat: 'Freshman A → JV2',
        summary:
          'Progressed from Freshman A to JV2 boys soccer at Neuqua Valley alongside a background in Band—keeping analytical work balanced with team athletics.',
        actionLabel: 'Athletics & balance',
        href: '#athletics',
      },
    ],
  },

  chessShorts: {
    rating: '2000',
    platform: 'Chess.com',
    handle: 'Remember9525',
    profileUrl: 'https://www.chess.com/member/Remember9525',
    youtubeChannelUrl: 'https://www.youtube.com/', // Swap with real YouTube channel URL
    bio:
      'Chess exercises the same pattern recognition and calculation discipline I love in contest math. On YouTube Shorts, I break down forcing tactical openings alongside occasional quick game-dev notes.',
    boardStudies: [
      {
        id: 'danish',
        label: 'Danish Gambit',
        moves: '1.e4 e5 2.d4 exd4 3.c3 dxc3 4.Bc4',
        note: 'Two pawns sacrificed for rapid open diagonals—clean 3-second visual hook for Shorts.',
        highlights: ['c4', 'f7'],
        targets: ['f7'],
        pieces: {
          a8: 'r', b8: 'n', c8: 'b', d8: 'q', e8: 'k', f8: 'b', g8: 'n', h8: 'r',
          a7: 'p', b7: 'p', c7: 'p', d7: 'p', f7: 'p', g7: 'p', h7: 'p',
          c3: 'p',
          c4: 'B', e4: 'P',
          a2: 'P', b2: 'P', f2: 'P', g2: 'P', h2: 'P',
          a1: 'R', b1: 'N', c1: 'B', d1: 'Q', e1: 'K', g1: 'N', h1: 'R',
        },
      },
      {
        id: 'albin',
        label: 'Albin Countergambit',
        moves: '1.d4 d5 2.c4 e5 3.dxe5 d4',
        note: 'Punishing autopilot Queen’s Gambit setups with the classic Lasker Trap motif.',
        highlights: ['d4', 'e5'],
        targets: ['b4'],
        pieces: {
          a8: 'r', b8: 'n', c8: 'b', d8: 'q', e8: 'k', f8: 'b', g8: 'n', h8: 'r',
          a7: 'p', b7: 'p', c7: 'p', f7: 'p', g7: 'p', h7: 'p',
          e5: 'P',
          c4: 'P', d4: 'p',
          a2: 'P', b2: 'P', e2: 'P', f2: 'P', g2: 'P', h2: 'P',
          a1: 'R', b1: 'N', c1: 'B', d1: 'Q', e1: 'K', f1: 'B', g1: 'N', h1: 'R',
        },
      },
      {
        id: 'trompowsky',
        label: 'Trompowsky',
        moves: '1.d4 Nf6 2.Bg5 Ne4 3.Bf4',
        note: 'Sidestepping heavy Indian theory on move two to force practical calculation early.',
        highlights: ['g5', 'f6'],
        targets: ['e4'],
        pieces: {
          a8: 'r', b8: 'n', c8: 'b', d8: 'q', e8: 'k', f8: 'b', h8: 'r',
          a7: 'p', b7: 'p', c7: 'p', d7: 'p', e7: 'p', f7: 'p', g7: 'p', h7: 'p',
          g5: 'B',
          e4: 'n',
          d4: 'P',
          a2: 'P', b2: 'P', c2: 'P', e2: 'P', f2: 'P', g2: 'P', h2: 'P',
          a1: 'R', b1: 'N', d1: 'Q', e1: 'K', f1: 'B', g1: 'N', h1: 'R',
        },
      },
    ],
    shorts: [
      {
        id: 'short-1',
        category: 'chess',
        categoryLabel: 'Chess Opening',
        duration: '0:42',
        youtubeId: '',
        hook: 'Sacrifice 2 pawns on move 4?',
        title: 'Danish Gambit: Fast Diagonal Crush',
        note: 'Opening directly on the critical position before walking through the move order keeps pacing tight.',
      },
      {
        id: 'short-2',
        category: 'chess',
        categoryLabel: 'Chess Trap',
        duration: '0:38',
        youtubeId: '',
        hook: 'Why autopilot d4 players fall into this',
        title: 'Albin Countergambit & the Lasker Trap',
        note: 'Clean board highlights and concise move annotations built for mobile legibility.',
      },
      {
        id: 'short-3',
        category: 'gamedev',
        categoryLabel: 'Game Dev',
        duration: '0:48',
        youtubeId: '',
        hook: 'Why I switched my browser RTS to 2D',
        title: '2D vs 3D Trade-offs in a Browser Engine',
        note: 'Quick frame-time breakdown showing why crisp 2D beat heavy WebGL shaders.',
      },
      {
        id: 'short-4',
        category: 'gamedev',
        categoryLabel: 'Game Dev',
        duration: '0:45',
        youtubeId: '',
        hook: 'Fixing unit clump lag in 30 lines',
        title: 'Spatial Grid Partitioning Explained Fast',
        note: 'Visualizing O(n²) collision checks vs. a uniform spatial hash grid.',
      },
    ],
    experimentNotes: [
      {
        label: 'Hook Structure',
        title: 'Lead with the tactical payoff in < 2s',
        detail:
          'Starting straight on the sharp board position or visual proof outperforms slow intros—viewers see the core tension immediately.',
      },
      {
        label: 'Format Pairing',
        title: 'Connecting calculation & code',
        detail:
          'Highlighted squares in chess and spatial-grid overlays in game dev share the same visual clarity: showing state transitions cleanly.',
      },
      {
        label: 'Retention Iteration',
        title: 'Zero dead air, crisp move rhythm',
        detail:
          'Cutting filler pauses between moves and pacing captions cleanly keeps retention steady while staying grounded and instructional.',
      },
    ],
  },

  game: {
    title: '2D Browser Strategy Game (Age of Empires-Inspired)',
    codename: 'SIDE BUILD // RTS-2D',
    status: 'Side Project · Interactive Preview',
    summary:
      'Outside of math and coursework, I’m building a fast-loading 2D real-time strategy game in the browser—an applied playground for algorithms, discrete simulation loops, and rendering performance.',
    // Swap `embedUrl` with a hosted playable build URL (e.g. 'https://your-game.vercel.app')
    // to automatically replace the interactive canvas preview with a live iframe embed.
    embedUrl: '',
    demoUrl: 'https://github.com/wenxuanchen2010/age-of-empires-remastered',
    repoUrl: 'https://github.com/wenxuanchen2010/age-of-empires-remastered',
    metrics: [
      { label: 'Frame Budget', value: '16.67 ms (60 FPS)' },
      { label: 'Sim Tick', value: '20 Hz Fixed Step' },
      { label: 'Renderer', value: '2D Canvas + Spatial Grid' },
    ],
    architecture: [
      {
        index: 'ARCH 01',
        title: 'Fixed-Timestep Simulation Loop',
        body:
          'Separates discrete simulation ticks from display refresh via an accumulator pattern so unit movement, resource gathering, and command queues stay deterministic across refresh rates.',
        specs: ['Fixed 50ms tick', 'Delta clamping', 'Deterministic queue'],
      },
      {
        index: 'ARCH 02',
        title: 'Rendering & Spatial Performance',
        body:
          'Applies mathematical partitioning (uniform spatial grid to avoid O(n²) checks), camera viewport culling, and offscreen terrain caching so browser play stays smooth without GC spikes.',
        specs: ['Spatial grid', 'Viewport culling', 'Offscreen terrain'],
      },
      {
        index: 'ARCH 03',
        title: '2.5D / 3D Trade-offs',
        body:
          'Prototyped 3D/2.5D rendering before choosing crisp 2D clarity—reducing asset overhead, keeping unit hitboxes legible, and staying responsive even on everyday laptops.',
        specs: ['Readable micro', 'Fast iteration', 'Low GPU load'],
      },
    ],
    devlog: [
      {
        id: 'log-04',
        date: 'Build Note 04',
        tag: 'Algorithms',
        title: 'Cutting frame spikes with spatial partitioning',
        summary:
          'Replaced naive O(n²) unit-separation checks with a uniform spatial grid, keeping unit clumps smooth past 120 active entities.',
        bullets: [
          'Cell size tuned to 2× unit collision radius for minimal neighbor lookups.',
          'Reused pre-allocated bucket arrays each tick to prevent GC stutter.',
          'Kept worst-case simulation tick under 2.4ms on integrated graphics.',
        ],
      },
      {
        id: 'log-03',
        date: 'Build Note 03',
        tag: 'Architecture',
        title: 'Why 2D won over a 3D prototype',
        summary:
          'Tested both a 3D scene and a 2D viewport; 2D delivered cleaner selection boxes, lower latency, and faster iteration.',
        bullets: [
          'Instant readability for resource nodes, rally points, and attack ranges.',
          'Lightweight bundle loads in seconds without heavy 3D mesh pipelines.',
          'Kept subtle depth cues via elevation shadows and sorted draw order.',
        ],
      },
      {
        id: 'log-02',
        date: 'Build Note 02',
        tag: 'Gameplay',
        title: 'Box-select, formation offsets, and gather loops',
        summary:
          'Built classic RTS micro: drag-box filtering, spiral destination offsets, and autonomous villager resource cycles.',
        bullets: [
          'Villagers prioritize the nearest depot and resume gathering automatically.',
          'Right-click destinations calculate non-overlapping slot offsets.',
          'Camera pan + zoom clamped cleanly to map bounds.',
        ],
      },
    ],
  },

  athletics: {
    soccer: {
      title: 'Boys Soccer — Neuqua Valley High School',
      summary:
        'Playing boys soccer at Neuqua Valley keeps my week active and team-oriented—building spatial awareness, composure under pressure, and clear communication on the field.',
      progression: [
        { year: '9th Grade', team: 'Freshman A', current: false },
        { year: '10th Grade', team: 'JV2', current: true },
      ],
    },
    band: {
      title: 'Band Background',
      summary:
        'A background in ensemble band reinforced daily practice habits, listening closely to the group, and precision in timing—skills that carry naturally into both academics and creative projects.',
      tags: ['Ensemble Discipline', 'Timing & Precision', 'Steady Practice'],
    },
  },

  contact: {
    heading: 'Connect with Wenxuan',
    subtext:
      'Always happy to connect with math teammates, chess players, fellow students, or anyone interested in discussing problems, chess lines, or playtesting the 2D strategy build. For privacy, personal phone and address are not listed.',
    links: [
      {
        name: 'Chess.com',
        handle: '@Remember9525 · 2000 Rating',
        url: 'https://www.chess.com/member/Remember9525',
        tag: 'Profile',
      },
      {
        name: 'YouTube Shorts',
        handle: 'Chess Openings & Technical Breakdowns',
        url: 'https://www.youtube.com/', // Swap with real channel URL
        tag: 'Channel',
      },
      {
        name: 'GitHub / Side Builds',
        handle: '@wenxuanchen2010 · Code & RTS Builds',
        url: 'https://github.com/wenxuanchen2010',
        tag: 'Code',
      },
    ],
  },
};
