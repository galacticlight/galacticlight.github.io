export interface Project {
  n: string;
  title: string;
  label?: string;
  pitch: string;
  proves?: string;
  tech: string[];
  note?: string;
  links: { href: string; text: string }[];
  image?: string;
  svg?: 'joinery' | 'ledgerlight' | 'drone' | 'homelab' | 'lunarkit';
  alt: string;
}

/** 07 Lunar Emergency Kit: kept exactly as shipped on main (ee26aca) and rendered with its original markup. */
export const lunar: Project =
{
    n: '07',
    title: 'Lunar Emergency Kit',
    label: 'In Progress',
    pitch:
      'A software-defined lunar emergency kit. An onboard digital twin tracks habitat modules, consumables, and cached kits, models how air, oxygen, water, and thermal failures can cascade, and generates candidate crew procedures when the link to Earth is delayed or gone.',
    proves:
      'Earth-independent response under communications blackout and power loss, motivated by NASA OIG’s March 2026 finding, from its HLS contracts audit, that NASA cannot currently rescue a stranded crew from the lunar surface.',
    tech: ['Python', 'FastAPI', 'TypeScript', 'Three.js', 'OpenAPI'],
    note: 'Version 1 runs locally.',
    links: [{ href: 'https://github.com/galacticlight/lunar-emergency-kit', text: 'Source on GitHub' }],
    svg: 'lunarkit',
    alt: 'Line drawing of a lunar habitat, four life-support racks, a sealed hatch, a refuge node with a suitport, QR floor plates, and a parked rover, with a gold path from the suitport into the rover.',
  };

/** 01–06: the curated set. Each claim is mapped to a source in /workspace/portfolio-refresh/CLAIMS.md. */
export interface Feature {
  n: string;
  title: string;
  label?: string;
  problem: string;
  built: string;
  builtLabel?: string;
  latest?: { text: string; href: string; ref: string };
  proves: string;
  tech: string[];
  note?: string;
  links: { href: string; text: string }[];
  image?: string;
  svg?: 'joinery' | 'homelab' | 'intel' | 'qms';
  alt: string;
}

export const features: Feature[] = [
  {
    n: '01',
    title: 'Ordis',
    problem:
      'An AI companion should feel like a character on the desktop, not a chat tab, and stay useful with no network at all.',
    built:
      'An original companion in a transparent, always-on-top overlay with a Three.js avatar. Memory is kept on disk. With no network configured, it still chats from local precepts, sets timers and reminders, and speaks with an on-device voice. An optional OpenAI-compatible “Harbor” (Grok preset) is called from the main process only, and keys stay in OS secure storage.',
    latest: {
      text: 'An opt-in raymarched liquid-mercury core for the avatar, merged with its tests in d410161; the default stays the mesh sphere. Memory, tasks, settings and secrets are written atomically, and a corrupt memory or task file is set aside instead of overwritten.',
      href: 'https://github.com/galacticlight/ordis/tree/b2bd97bfffe64abb9cd3dd182fba4c5985d7b4a1',
      ref: 'main · b2bd97b',
    },
    proves:
      'Building a desktop AI product, not a chat wrapper: a sandboxed renderer, offline fallbacks, and lint, type checks and tests in CI on every push to main.',
    tech: ['TypeScript', 'Electron', 'Vite', 'Three.js', 'Vitest', 'ONNX TTS'],
    links: [{ href: 'https://github.com/galacticlight/ordis', text: 'Source on GitHub' }],
    image: '/img/ordis.webp',
    alt: 'The Ordis companion on a dark background: a translucent gold-framed cube holding two glass-like spheres inside orbiting gold rings.',
  },
  {
    n: '02',
    title: 'SKYHUD',
    problem: 'Is tonight worth going out, and what is up there? The answer is usually spread across a forecast, an ephemeris and a space-weather feed.',
    built:
      'A night-sky dashboard for stargazers: an observing score, a live sky dome, the Moon, planets, ISS passes and space weather. The astronomy is computed in your browser; the forecast and space-weather readings come from public feeds, labelled with their source and age.',
    proves:
      'Data-heavy product thinking with restraint. Sun, Moon and planet positions, rise and set times and Moon phases run on-device and are tested against JPL Horizons reference values. No backend, no accounts, no analytics and no third-party scripts.',
    tech: ['JavaScript', 'Canvas', 'Astronomy Engine', 'SGP4', 'Service worker', 'GitHub Actions'],
    links: [
      { href: 'https://galacticlight.github.io/SKYHUD/', text: 'Open the live demo' },
      { href: 'https://github.com/galacticlight/SKYHUD', text: 'Source on GitHub' },
    ],
    image: '/img/skyhud.webp',
    alt: 'A circular star chart of the night sky on a dark background, with constellation lines, labelled planets and meteor-shower radiants.',
  },
  {
    n: '03',
    title: 'Project Intelligence',
    problem: 'Across many projects it is easy to lose track of what actually shipped, what failed and what was reworked, and easy to overstate it.',
    built:
      'A public dashboard of what has been built, shipped, failed and reworked across my projects. Every number comes from GitHub or a dated record, and anything unrecorded is marked as not recorded, never as zero.',
    proves: 'Measuring my own work honestly: sourced figures, a published methods page, and gaps shown as gaps.',
    tech: ['Astro', 'GitHub API', 'GitHub Pages'],
    links: [
      { href: 'https://galacticlight.github.io/project-dashboard/', text: 'Open the dashboard' },
      { href: 'https://galacticlight.github.io/project-dashboard/systems/', text: 'Systems map' },
      { href: 'https://github.com/galacticlight/project-dashboard', text: 'Source on GitHub' },
    ],
    svg: 'intel',
    alt: 'Line drawing of a vertical timeline with six horizontal bars of different lengths, the last two dashed to show open work.',
  },
  {
    n: '04',
    title: 'The Joinery Journey',
    problem: 'Learning Japanese joinery from zero, with no Japanese tools, and staying honest about every hour and dollar along the way.',
    built:
      'A public learning notebook with a seven-phase, 28-milestone roadmap, a budget, tools, a joints glossary and a working journal. A data-driven Astro site with hand-coded SVG charts and automated Pages deploys.',
    proves: 'Frontend craft and product taste, applied to a long goal tracked in public.',
    tech: ['Astro', 'TypeScript', 'SVG', 'GitHub Pages'],
    links: [
      { href: 'https://galacticlight.github.io/japanese-joinery-journey/', text: 'Visit the site' },
      { href: 'https://github.com/galacticlight/japanese-joinery-journey', text: 'Source on GitHub' },
    ],
    svg: 'joinery',
    alt: 'Line drawing of a simple interlocking wooden joint above a measuring rule.',
  },
  {
    n: '05',
    title: 'Home Lab',
    label: 'In Progress',
    problem: 'Sharpen Linux, Docker, Kubernetes, database, CI/CD and observability skills on real infrastructure, without buying anything.',
    builtLabel: 'What I’m building',
    built:
      'A fully local, open-source home lab on spare Raspberry Pi and Debian hardware, with GitHub as the source of truth, and an offline tracker for its phases, exit checks and hours. Drone and robotics integration comes next.',
    proves: 'Operating real infrastructure end to end, on whatever is already on the shelf.',
    tech: ['Linux', 'Docker', 'Kubernetes', 'Postgres', 'CI/CD', 'Observability'],
    links: [],
    svg: 'homelab',
    alt: 'Line drawing of a Debian server connected by lines to three small nodes.',
  },
  {
    n: '06',
    title: 'Quantum Market Sentinel',
    problem: 'Read market stress across equities, indices, crypto, FX and macro from free, keyless public data, with every formula in the open.',
    built:
      'A market-intelligence dashboard with volatility regimes, a correlation network, entropy, Hurst exponents, lexicon news sentiment and a composite risk score. A scheduled GitHub Actions pipeline fetches the data, computes the metrics and redeploys; if a source fails, the last good series is reused and flagged as stale.',
    proves: 'Data pipelines and quantitative methods in public: scheduled builds, graceful failure, and every formula rendered on a Methods panel.',
    tech: ['TypeScript', 'Vite', 'd3', 'Canvas', 'KaTeX', 'GitHub Actions'],
    note: 'For information and education only. Not financial advice.',
    links: [
      { href: 'https://galacticlight.github.io/quantum-market-sentinel/', text: 'Open the live dashboard' },
      { href: 'https://github.com/galacticlight/quantum-market-sentinel', text: 'Source on GitHub' },
    ],
    svg: 'qms',
    alt: 'Line drawing of a network of circles joined by lines, above a faint price line and a measuring rule.',
  },
];

/** Local by design: text only. No code, repo links, screenshots or real data. */
export const local = [
  {
    title: 'Ledgerlight',
    what: 'A personal budgeting app built on a local database.',
    why: 'Local on purpose: it has no online service and no public repo, so a budget never needs an account or a server to live on.',
  },
  {
    title: 'Nomo Lift Data',
    what: 'A workout tracker for logging sets, reps and weight, with a chart per lift for top weight, estimated one-rep max, volume and personal records.',
    why: 'Local on purpose: entries live in the browser’s own database, a strict content policy blocks network access at runtime, and JSON and CSV export are the backup. No accounts, no cloud.',
  },
];

export const also = [
  {
    title: 'drone-enviro-monitor',
    text: 'planning documents for a Raspberry Pi air-quality payload, telemetry server and pollution map.',
    href: 'https://github.com/galacticlight/drone-enviro-monitor',
    link: 'Plans on GitHub',
  },
];
