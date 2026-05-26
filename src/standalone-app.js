import React, { useEffect, useMemo, useState } from 'https://esm.sh/react@19.2.5';
import { createRoot } from 'https://esm.sh/react-dom@19.2.5/client';

const h = React.createElement;

const profile = {
  name: 'Vedaaant',
  role: 'Developer & Creative Technologist',
  intro:
    'I build clean, useful digital experiences with strong engineering foundations and thoughtful visual design.',
  location: 'India',
  email: 'hello@example.com',
};

const navItems = [
  ['Home', '#home'],
  ['Skills', '#skills'],
  ['Projects', '#projects'],
  ['Journey', '#journey'],
  ['Contact', '#contact'],
];

const skills = [
  'React',
  'JavaScript',
  'UI Design',
  'Frontend Architecture',
  'APIs',
  'Problem Solving',
  'Performance',
  'Responsive Design',
];

const projects = [
  {
    title: 'Signature Project',
    type: 'Featured Build',
    summary:
      'A polished project card reserved for your strongest work, with space for impact, stack, and links.',
    tags: ['React', 'Design', 'UX'],
  },
  {
    title: 'Product Experience',
    type: 'Web App',
    summary:
      'A second showcase area for a practical application, hackathon build, or client-style project.',
    tags: ['Frontend', 'API', 'Motion'],
  },
  {
    title: 'Creative Experiment',
    type: 'Interactive',
    summary:
      'A place for something visually interesting: animation, game, 3D, or a unique interface idea.',
    tags: ['Creative', 'Interactive', 'Prototype'],
  },
];

const achievements = [
  'Achievement, award, certification, or competition result',
  'Leadership, volunteering, open-source, or community highlight',
  'Academic or professional milestone with measurable impact',
];

const timeline = [
  {
    year: 'Now',
    title: 'Building the Portfolio',
    detail:
      'Creating a professional identity system with room for real skills, projects, and achievements.',
  },
  {
    year: 'Next',
    title: 'Add Real Work',
    detail:
      'Replace placeholders with your personal details, project links, resume, and proof of outcomes.',
  },
  {
    year: 'Future',
    title: 'Keep Improving',
    detail:
      'Use this as a living portfolio that grows with every new project and milestone.',
  },
];

function Icon({ name }) {
  const icons = {
    award: '★',
    briefcase: '▣',
    code: '</>',
    github: 'GH',
    linkedin: 'in',
    mail: '@',
    menu: '☰',
    spark: '✦',
    x: '×',
    arrow: '↗',
  };

  return h('span', { className: `text-icon text-icon-${name}`, 'aria-hidden': true }, icons[name]);
}

function useReveal() {
  useEffect(() => {
    const items = document.querySelectorAll('.reveal');
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.16 },
    );

    items.forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, []);
}

function SectionHeader({ eyebrow, title, text }) {
  return h(
    'div',
    { className: 'section-header reveal' },
    h('span', null, eyebrow),
    h('h2', null, title),
    h('p', null, text),
  );
}

function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return h(
    'header',
    { className: `site-header ${scrolled ? 'is-scrolled' : ''}` },
    h('a', { className: 'brand', href: '#home', 'aria-label': 'Go to home' }, h('span', null, 'V'), h('strong', null, profile.name)),
    h(
      'nav',
      { className: 'desktop-nav', 'aria-label': 'Primary navigation' },
      navItems.map(([label, href]) => h('a', { key: href, href }, label)),
    ),
    h('a', { className: 'nav-cta', href: `mailto:${profile.email}` }, h(Icon, { name: 'mail' }), 'Contact'),
    h(
      'button',
      {
        className: 'menu-button',
        type: 'button',
        'aria-label': 'Toggle navigation',
        onClick: () => setOpen((value) => !value),
      },
      h(Icon, { name: open ? 'x' : 'menu' }),
    ),
    open &&
      h(
        'nav',
        { className: 'mobile-nav', 'aria-label': 'Mobile navigation' },
        navItems.map(([label, href]) =>
          h('a', { key: href, href, onClick: () => setOpen(false) }, label),
        ),
      ),
  );
}

function Hero() {
  return h(
    'section',
    { className: 'hero', id: 'home' },
    h(
      'div',
      { className: 'hero-art', 'aria-hidden': true },
      h('div', { className: 'orb orb-one' }),
      h('div', { className: 'orb orb-two' }),
      h('div', { className: 'mesh-card' }, h(Icon, { name: 'code' }), h('span', null, 'Portfolio v1.0')),
    ),
    h(
      'div',
      { className: 'hero-content' },
      h(
        'div',
        { className: 'hero-copy reveal is-visible' },
        h('span', { className: 'status-pill' }, h(Icon, { name: 'spark' }), 'Open for projects and opportunities'),
        h('h1', null, profile.name, h('span', null, profile.role)),
        h('p', null, profile.intro),
        h(
          'div',
          { className: 'hero-actions' },
          h('a', { className: 'primary-button', href: '#projects' }, 'View Work', h(Icon, { name: 'arrow' })),
          h('a', { className: 'secondary-button', href: '#contact' }, "Let's Connect"),
        ),
      ),
      h(
        'div',
        { className: 'profile-panel reveal is-visible' },
        h('div', { className: 'portrait' }, h('span', null, profile.name.slice(0, 1))),
        h('div', { className: 'panel-row' }, h('span', null, 'Based in'), h('strong', null, profile.location)),
        h('div', { className: 'panel-row' }, h('span', null, 'Focus'), h('strong', null, 'React, UI, Product')),
        h(
          'div',
          { className: 'metric-grid' },
          h('div', null, h('strong', null, '08'), h('span', null, 'Skill Areas')),
          h('div', null, h('strong', null, '03'), h('span', null, 'Project Slots')),
        ),
      ),
    ),
  );
}

function Skills() {
  return h(
    'section',
    { className: 'page-section', id: 'skills' },
    h(SectionHeader, {
      eyebrow: 'Capabilities',
      title: 'A sharp foundation for a strong first impression',
      text: 'These are placeholders for now, arranged so your real strengths can be shown with clarity and confidence.',
    }),
    h(
      'div',
      { className: 'skill-grid' },
      skills.map((skill, index) =>
        h('div', { className: 'skill-card reveal', key: skill, style: { transitionDelay: `${index * 45}ms` } }, h(Icon, { name: 'code' }), h('span', null, skill)),
      ),
    ),
  );
}

function Projects() {
  return h(
    'section',
    { className: 'page-section project-section', id: 'projects' },
    h(SectionHeader, {
      eyebrow: 'Selected Work',
      title: 'Project cards built for proof, not clutter',
      text: 'Each card has room for the problem, solution, technology, and outcome once your real projects are ready.',
    }),
    h(
      'div',
      { className: 'project-grid' },
      projects.map((project, index) =>
        h(
          'article',
          { className: 'project-card reveal', key: project.title, style: { transitionDelay: `${index * 80}ms` } },
          h('div', { className: 'project-media' }, h('span', null, String(index + 1).padStart(2, '0'))),
          h(
            'div',
            { className: 'project-body' },
            h('span', null, project.type),
            h('h3', null, project.title),
            h('p', null, project.summary),
            h('div', { className: 'tag-row' }, project.tags.map((tag) => h('small', { key: tag }, tag))),
          ),
        ),
      ),
    ),
  );
}

function Achievements() {
  return h(
    'section',
    { className: 'split-section' },
    h(
      'div',
      { className: 'statement reveal' },
      h(Icon, { name: 'award' }),
      h('h2', null, 'Designed to make achievements feel concrete and credible.'),
    ),
    h(
      'div',
      { className: 'achievement-list' },
      achievements.map((achievement, index) =>
        h('div', { className: 'achievement-item reveal', key: achievement, style: { transitionDelay: `${index * 60}ms` } }, h('span', null, index + 1), h('p', null, achievement)),
      ),
    ),
  );
}

function Journey() {
  return h(
    'section',
    { className: 'page-section', id: 'journey' },
    h(SectionHeader, {
      eyebrow: 'Journey',
      title: 'A timeline ready for education, internships, and milestones',
      text: 'This section will help visitors understand where you are coming from and what you are building toward.',
    }),
    h(
      'div',
      { className: 'timeline' },
      timeline.map((item, index) =>
        h(
          'div',
          { className: 'timeline-item reveal', key: item.title, style: { transitionDelay: `${index * 70}ms` } },
          h('span', null, item.year),
          h('div', null, h('h3', null, item.title), h('p', null, item.detail)),
        ),
      ),
    ),
  );
}

function Contact() {
  return h(
    'section',
    { className: 'contact-section', id: 'contact' },
    h(
      'div',
      { className: 'reveal' },
      h(Icon, { name: 'briefcase' }),
      h('h2', null, "Let's turn the placeholders into your real story."),
      h('p', null, 'Send your details next: bio, skills, projects, achievements, education, social links, and resume. The structure is ready for them.'),
      h(
        'div',
        { className: 'contact-actions' },
        h('a', { className: 'primary-button', href: `mailto:${profile.email}` }, h(Icon, { name: 'mail' }), 'Email Me'),
        h('a', { className: 'icon-button', href: '#', 'aria-label': 'GitHub profile' }, h(Icon, { name: 'github' })),
        h('a', { className: 'icon-button', href: '#', 'aria-label': 'LinkedIn profile' }, h(Icon, { name: 'linkedin' })),
      ),
    ),
  );
}

function App() {
  useReveal();
  const sections = useMemo(
    () => [h(Hero, { key: 'hero' }), h(Skills, { key: 'skills' }), h(Projects, { key: 'projects' }), h(Achievements, { key: 'achievements' }), h(Journey, { key: 'journey' }), h(Contact, { key: 'contact' })],
    [],
  );

  return h(React.Fragment, null, h(Navbar), h('main', null, sections));
}

createRoot(document.getElementById('root')).render(h(App));
