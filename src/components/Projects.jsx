import React, { useState, useMemo } from 'react';
import { ArrowUpRight, Check, Code2, Heart, Search, X } from 'lucide-react';

const INITIAL_PROJECTS = [
  {
    id: 'food-recipe',
    title: 'Food Recipe App',
    category: 'Full Stack',
    year: '2024',
    featured: true,
    apiBadge: 'The Meal DB API',
    likes: 24,
    codeUrl: 'https://github.com/Vishal200728/vishal-mehra-portfolio',
    demoUrl: 'https://vishal-mehra-portfolio-4hkb.vercel.app',
    summary:
      'Interactive recipe finder built with The Meal DB API featuring live search, category filters, ingredients breakdown, and cooking steps.',
    tech: ['React', 'API', 'Tailwind CSS', 'Axios'],
    highlights: [
      'Live recipe search and category filtering via Axios',
      'Clean ingredient list and step-by-step instructions',
      'Responsive card grid for mobile and desktop',
    ],
    wireframeType: 'cards',
  },
  {
    id: 'weather-app',
    title: 'Weather App',
    category: 'Full Stack',
    year: '2024',
    featured: false,
    apiBadge: 'OpenWeatherMap API',
    likes: 18,
    codeUrl: 'https://github.com/Vishal200728/vishal-mehra-portfolio',
    demoUrl: 'https://tik-tak-game.vercel.app/',
    summary:
      'Real-time weather dashboard powered by OpenWeatherMap API displaying temperature, humidity, wind speed, and city search.',
    tech: ['React', 'API', 'Axios', 'Tailwind CSS'],
    highlights: [
      'Instant city weather lookup with error handling',
      'Live temperature, humidity, and wind metrics',
      'Fast, lightweight React + Tailwind interface',
    ],
    wireframeType: 'metrics',
  },
  {
    id: 'ecommerce',
    title: 'E-Commerce Platform',
    category: 'Full Stack',
    year: '2024',
    featured: true,
    apiBadge: '',
    likes: 32,
    codeUrl: 'https://github.com/Vishal200728/vishal-mehra-portfolio',
    demoUrl: 'https://ecommerce-siteapp.vercel.app',
    summary:
      'Scalable full-stack online store with product catalog, cart management, user authentication, and order processing on MongoDB.',
    tech: ['React', 'Node.js', 'Express', 'MongoDB'],
    highlights: [
      'Full REST API for products, users, and orders',
      'Responsive storefront with cart and checkout flow',
      'Secure authentication and admin product controls',
    ],
    wireframeType: 'store',
  },
  {
    id: 'student-management',
    title: 'Student Management System',
    category: 'Full Stack',
    year: '2024',
    featured: true,
    apiBadge: '',
    likes: 27,
    codeUrl: 'https://github.com/Vishal200728/vishal-mehra-portfolio',
    demoUrl: 'https://vishal-mehra-portfolio-la7g.vercel.app/login',
    summary:
      'Educational dashboard for managing student profiles, courses, attendance, and grades with JWT-protected role access.',
    tech: ['React', 'Node.js', 'Express', 'MongoDB', 'JWT'],
    highlights: [
      'Complete CRUD workflows for student and course records',
      'JWT authentication and protected dashboard routes',
      'Searchable tables with instant status filtering',
    ],
    wireframeType: 'dashboard',
  },
  {
    id: 'url-shortener',
    title: 'URL Shortener',
    category: 'Backend',
    year: '2024',
    featured: false,
    apiBadge: '',
    likes: 15,
    codeUrl: 'https://github.com/Vishal200728/vishal-mehra-portfolio',
    demoUrl: 'https://vishal-mehra-portfolio-213u.vercel.app',
    summary:
      'Fast link-shortening web app with custom short codes, Express redirects, and click analytics stored in MongoDB.',
    tech: ['React', 'Node.js', 'Express', 'MongoDB'],
    highlights: [
      'Unique slug generation and fast HTTP redirects',
      'Persistent link history and click counters',
      'One-click copy for shortened URLs',
    ],
    wireframeType: 'api',
  },
  {
    id: 'image-converter',
    title: 'Image Converter',
    category: 'Full Stack',
    year: '2024',
    featured: false,
    apiBadge: '',
    likes: 12,
    codeUrl: 'https://github.com/Vishal200728/vishal-mehra-portfolio',
    demoUrl: 'https://weather-project-woad-three.vercel.app',
    summary:
      'Client-side image format converter built with React, Vite, and Browser APIs for instant PNG, JPG, and WebP conversion.',
    tech: ['React', 'Vite', 'Tailwind CSS', 'Browser API'],
    highlights: [
      'Instant in-browser Canvas conversion with no uploads',
      'Supports PNG, JPEG, and WebP download output',
      'Clean drag-and-drop friendly workflow',
    ],
    wireframeType: 'tool',
  },
  {
    id: 'tic-tac-toe',
    title: 'Tic Tac Toe Game',
    category: 'Game',
    year: '2024',
    featured: false,
    apiBadge: '',
    likes: 42,
    codeUrl: 'https://github.com/Vishal200728/tic-tac-toe',
    demoUrl: 'https://tic-tac-toe-ten-flax-69.vercel.app',
    summary:
      'Interactive two-player Tic Tac Toe built in React with automatic win detection, scoreboard tracking, and quick reset.',
    tech: ['React', 'JavaScript', 'Tailwind CSS'],
    highlights: [
      'Automatic win-line highlighting and draw detection',
      'Live round scoreboard and turn indicator',
      'Responsive grid for desktop and mobile play',
    ],
    wireframeType: 'game',
  },
  {
    id: 'rock-paper-scissors',
    title: 'Rock Paper Scissors',
    category: 'Game',
    year: '2024',
    featured: false,
    apiBadge: '',
    likes: 38,
    codeUrl: 'https://github.com/Vishal200728/rock-paper-scissors',
    demoUrl: 'https://stone-paper-scissor-bice-nu.vercel.app',
    summary:
      'Classic Rock Paper Scissors game in React with computerized opponent moves, live score tracking, and instant feedback.',
    tech: ['React', 'CSS', 'Tailwind CSS'],
    highlights: [
      'Instant win/loss/draw logic per round',
      'Persistent session score counter',
      'Crisp, responsive choice controls',
    ],
    wireframeType: 'game',
  },
];

function ProjectWireframe({ type }) {
  return (
    <div className="relative h-32 w-full overflow-hidden rounded-lg border border-[#C7E6F5] bg-[#F4FAFF] p-3">
      <div className="mb-2 flex items-center justify-between border-b border-[#D6ECFF] pb-1.5">
        <div className="flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-[#C7E6F5]" />
          <span className="h-2 w-2 rounded-full bg-[#00B3A6]" />
          <span className="h-2 w-2 rounded-full bg-[#1579E6]" />
        </div>
        <div className="h-1.5 w-14 rounded-full bg-[#D6ECFF]" />
      </div>

      {type === 'store' && (
        <div className="grid grid-cols-3 gap-2">
          {[0, 1, 2].map((i) => (
            <div key={i} className="rounded-md border border-[#D6ECFF] bg-white p-1.5">
              <div className="mb-1.5 h-9 rounded bg-[#EAF6FF]" />
              <div className="mb-1 h-1.5 w-3/4 rounded bg-[#0D3E7C]/30" />
              <div className="h-1.5 w-1/2 rounded bg-[#1579E6]/65" />
            </div>
          ))}
        </div>
      )}

      {type === 'dashboard' && (
        <div className="grid grid-cols-4 gap-2">
          <div className="col-span-1 space-y-1.5 rounded-md border border-[#D6ECFF] bg-white p-1.5">
            <div className="h-2 w-full rounded bg-[#00B3A6]/75" />
            <div className="h-1.5 w-4/5 rounded bg-[#C7E6F5]" />
            <div className="h-1.5 w-3/4 rounded bg-[#C7E6F5]" />
          </div>
          <div className="col-span-3 space-y-1.5 rounded-md border border-[#D6ECFF] bg-white p-2">
            <div className="grid grid-cols-3 gap-1.5">
              <div className="h-5 rounded bg-[#EAF6FF]" />
              <div className="h-5 rounded bg-[#E6F9F7]" />
              <div className="h-5 rounded bg-[#EAF6FF]" />
            </div>
            <div className="h-2 w-full rounded bg-[#D6ECFF]" />
            <div className="h-2 w-2/3 rounded bg-[#EAF6FF]" />
          </div>
        </div>
      )}

      {type === 'cards' && (
        <div className="space-y-2">
          <div className="h-3.5 w-2/3 rounded-full border border-[#C7E6F5] bg-white" />
          <div className="grid grid-cols-2 gap-2">
            <div className="rounded-md border border-[#D6ECFF] bg-white p-2">
              <div className="mb-1.5 h-6 rounded bg-[#E6F9F7]" />
              <div className="h-1.5 w-4/5 rounded bg-[#0D3E7C]/35" />
            </div>
            <div className="rounded-md border border-[#D6ECFF] bg-white p-2">
              <div className="mb-1.5 h-6 rounded bg-[#EAF6FF]" />
              <div className="h-1.5 w-3/5 rounded bg-[#0D3E7C]/35" />
            </div>
          </div>
        </div>
      )}

      {type === 'metrics' && (
        <div className="flex items-center justify-between gap-3 rounded-md border border-[#D6ECFF] bg-white p-2.5">
          <div className="space-y-1.5">
            <div className="h-2 w-12 rounded bg-[#00B3A6]" />
            <div className="h-4 w-14 rounded bg-[#0A1F44]/80" />
            <div className="h-1.5 w-16 rounded bg-[#C7E6F5]" />
          </div>
          <div className="grid grid-cols-2 gap-1.5">
            <div className="h-6 w-10 rounded bg-[#EAF6FF]" />
            <div className="h-6 w-10 rounded bg-[#E6F9F7]" />
            <div className="h-6 w-10 rounded bg-[#E6F9F7]" />
            <div className="h-6 w-10 rounded bg-[#EAF6FF]" />
          </div>
        </div>
      )}

      {type === 'api' && (
        <div className="space-y-1.5 rounded-md border border-[#D6ECFF] bg-white p-2">
          <div className="flex gap-1.5">
            <div className="h-4 flex-1 rounded border border-[#C7E6F5] bg-[#F4FAFF]" />
            <div className="h-4 w-12 rounded bg-[#1579E6]" />
          </div>
          <div className="flex items-center justify-between rounded bg-[#EAF6FF] px-2 py-1">
            <div className="h-1.5 w-24 rounded bg-[#0D3E7C]/60" />
            <div className="h-1.5 w-7 rounded bg-[#00B3A6]" />
          </div>
          <div className="flex items-center justify-between rounded bg-[#F4FAFF] px-2 py-1">
            <div className="h-1.5 w-20 rounded bg-[#0D3E7C]/40" />
            <div className="h-1.5 w-7 rounded bg-[#1579E6]" />
          </div>
        </div>
      )}

      {type === 'tool' && (
        <div className="flex h-20 flex-col items-center justify-center rounded-md border border-dashed border-[#00B3A6] bg-white p-2">
          <div className="mb-1 h-5 w-5 rounded-full bg-[#E6F9F7]" />
          <div className="mb-1 h-1.5 w-24 rounded bg-[#0D3E7C]/40" />
          <div className="flex gap-1.5">
            <span className="h-2.5 w-7 rounded bg-[#EAF6FF]" />
            <span className="h-2.5 w-7 rounded bg-[#1579E6]" />
            <span className="h-2.5 w-7 rounded bg-[#E6F9F7]" />
          </div>
        </div>
      )}

      {type === 'game' && (
        <div className="mx-auto grid w-24 grid-cols-3 gap-1.5 pt-0.5">
          {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((cell) => (
            <div
              key={cell}
              className={`h-5 rounded border ${
                cell === 0 || cell === 4 || cell === 8
                  ? 'border-[#00B3A6] bg-[#00B3A6]/15'
                  : 'border-[#C7E6F5] bg-white'
              }`}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default function Projects() {
  const [projectCategory, setProjectCategory] = useState('All');
  const [projectSearch, setProjectSearch] = useState('');
  const [likedIds, setLikedIds] = useState({});
  const [selectedProject, setSelectedProject] = useState(null);

  const toggleLike = (id) => {
    setLikedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const filteredProjects = useMemo(() => {
    const query = projectSearch.trim().toLowerCase();
    return INITIAL_PROJECTS.filter((p) => {
      const matchesCat = projectCategory === 'All' || p.category === projectCategory;
      const matchesQuery =
        !query ||
        p.title.toLowerCase().includes(query) ||
        p.summary.toLowerCase().includes(query) ||
        p.tech.some((t) => t.toLowerCase().includes(query));
      return matchesCat && matchesQuery;
    });
  }, [projectCategory, projectSearch]);

  return (
    <section id="projects" className="scroll-mt-20 border-t border-[#C7E6F5] py-14">
      <div className="mb-8 flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-[#008F85]">Portfolio</p>
          <h2 className="mt-1 text-2xl font-bold tracking-tight text-[#0A1F44] sm:text-3xl">
            My Projects Showcase
          </h2>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <div className="relative">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#0D3E7C]/60" />
            <input
              type="text"
              value={projectSearch}
              onChange={(e) => setProjectSearch(e.target.value)}
              placeholder="Search projects or tech..."
              className="w-full rounded-lg border border-[#C7E6F5] bg-white py-2 pl-9 pr-3 text-sm text-[#0A1F44] placeholder:text-[#334E68]/60 focus:border-[#1579E6] focus:outline-none sm:w-56"
            />
          </div>

          <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Project categories">
            {['All', 'Full Stack', 'Game', 'Backend'].map((cat) => (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={projectCategory === cat}
                onClick={() => setProjectCategory(cat)}
                className={`rounded-lg px-3 py-2 text-xs font-semibold transition-colors ${
                  projectCategory === cat
                    ? 'bg-[#1579E6] text-white shadow-sm'
                    : 'border border-[#C7E6F5] bg-white text-[#0D3E7C] hover:border-[#00B3A6] hover:bg-[#F4FAFF]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </div>

      {filteredProjects.length === 0 ? (
        <div className="rounded-xl border border-[#C7E6F5] bg-white p-10 text-center">
          <p className="text-sm font-medium text-[#0D3E7C]">
            No projects matched “{projectSearch}”.
          </p>
          <button
            type="button"
            onClick={() => {
              setProjectCategory('All');
              setProjectSearch('');
            }}
            className="mt-3 rounded-lg bg-[#1579E6] px-4 py-2 text-xs font-semibold text-white hover:bg-[#0D3E7C]"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filteredProjects.map((project) => {
            const isLiked = !!likedIds[project.id];
            const likeCount = project.likes + (isLiked ? 1 : 0);
            return (
              <article
                key={project.id}
                className="flex flex-col justify-between rounded-xl border border-[#C7E6F5] bg-white p-5 shadow-sm transition-all hover:border-[#00B3A6]"
              >
                <div>
                  <ProjectWireframe type={project.wireframeType} />

                  <div className="mt-4 flex items-start justify-between gap-2">
                    <div>
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span className="text-[11px] font-semibold text-[#0D3E7C]">
                          {project.category} · {project.year}
                        </span>
                        {project.featured && (
                          <span className="rounded-full bg-[#E6F9F7] px-2 py-0.5 text-[10px] font-bold text-[#007E7A]">
                            ★ Featured
                          </span>
                        )}
                      </div>
                      <button
                        type="button"
                        onClick={() => setSelectedProject(project)}
                        className="mt-1 text-left text-base font-bold text-[#0A1F44] transition-colors hover:text-[#1579E6]"
                      >
                        {project.title}
                      </button>
                    </div>

                    <button
                      type="button"
                      onClick={() => toggleLike(project.id)}
                      aria-label={`Like ${project.title}`}
                      className={`inline-flex shrink-0 items-center gap-1 rounded-full border px-2.5 py-1 text-xs font-semibold transition-colors ${
                        isLiked
                          ? 'border-[#00B3A6] bg-[#E6F9F7] text-[#007E7A]'
                          : 'border-[#C7E6F5] bg-[#F4FAFF] text-[#0D3E7C] hover:border-[#00B3A6]'
                      }`}
                    >
                      <Heart
                        className={`h-3.5 w-3.5 ${
                          isLiked ? 'fill-[#00B3A6] text-[#00B3A6]' : 'text-[#00B3A6]'
                        }`}
                      />
                      {likeCount}
                    </button>
                  </div>

                  {project.apiBadge && (
                    <span className="mt-2 inline-block rounded-md border border-[#C7E6F5] bg-[#F4FAFF] px-2 py-0.5 text-[11px] font-semibold text-[#1579E6]">
                      {project.apiBadge}
                    </span>
                  )}

                  <p className="mt-2 text-xs leading-relaxed text-[#334E68] sm:text-sm">
                    {project.summary}
                  </p>

                  <div className="mt-3.5 flex flex-wrap gap-1.5">
                    {project.tech.map((t) => (
                      <span
                        key={t}
                        className="rounded-md border border-[#D6ECFF] bg-[#EAF6FF] px-2 py-0.5 text-[11px] font-medium text-[#0D3E7C]"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-5 grid grid-cols-2 gap-2 border-t border-[#EAF6FF] pt-4">
                  <a
                    href={project.codeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-[#C7E6F5] bg-[#F4FAFF] px-3 py-2 text-xs font-semibold text-[#0D3E7C] transition-colors hover:border-[#1579E6] hover:text-[#1579E6]"
                  >
                    <Code2 className="h-3.5 w-3.5" />
                    Code
                  </a>
                  <a
                    href={project.demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-[#1579E6] px-3 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#0D3E7C]"
                  >
                    Demo
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {selectedProject && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0A1F44]/50 p-4 backdrop-blur-sm"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="w-full max-w-lg rounded-2xl border border-[#C7E6F5] bg-white p-6 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="text-xs font-semibold uppercase tracking-wider text-[#008F85]">
                  {selectedProject.category} · {selectedProject.year}
                </span>
                <h3 className="mt-1 text-xl font-bold text-[#0A1F44]">{selectedProject.title}</h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                className="rounded-lg border border-[#C7E6F5] p-1.5 text-[#0D3E7C] hover:bg-[#EAF6FF]"
                aria-label="Close modal"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-4">
              <ProjectWireframe type={selectedProject.wireframeType} />
            </div>

            <p className="mt-4 text-sm leading-relaxed text-[#334E68]">
              {selectedProject.summary}
            </p>

            <ul className="mt-3 space-y-1.5 text-sm text-[#334E68]">
              {selectedProject.highlights.map((h) => (
                <li key={h} className="flex items-start gap-2">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#00B3A6]" />
                  <span>{h}</span>
                </li>
              ))}
            </ul>

            <div className="mt-4 flex flex-wrap gap-1.5">
              {selectedProject.tech.map((t) => (
                <span
                  key={t}
                  className="rounded-md bg-[#EAF6FF] px-2.5 py-1 text-xs font-semibold text-[#0D3E7C]"
                >
                  {t}
                </span>
              ))}
            </div>

            <div className="mt-6 flex justify-end gap-2 border-t border-[#EAF6FF] pt-4">
              <a
                href={selectedProject.codeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-lg border border-[#C7E6F5] px-4 py-2 text-xs font-semibold text-[#0A1F44] hover:bg-[#F4FAFF]"
              >
                View Code
              </a>
              <a
                href={selectedProject.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-lg bg-gradient-to-r from-[#1579E6] to-[#00B3A6] px-4 py-2 text-xs font-semibold text-white hover:opacity-90"
              >
                Open Live Demo ↗
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}