import Link from 'next/link';
import type { ReactNode } from 'react';
import { FiArrowDown, FiArrowLeft, FiArrowRight, FiArrowUpRight, FiMail, FiMapPin, FiGlobe, FiBriefcase, FiCalendar, FiTool } from 'react-icons/fi';
import { SiGithub, SiLeetcode, SiMedium, SiPython, SiDocker, SiKubernetes, SiGit, SiLinux, SiPostgresql, SiDjango, SiNginx, SiTensorflow, SiFlask, SiGunicorn } from 'react-icons/si';
import { FaLinkedinIn } from 'react-icons/fa';
import { FaAws } from 'react-icons/fa6';
import { LuBriefcaseBusiness, LuCalendarCheck, LuGraduationCap, LuLayers } from 'react-icons/lu';
import { asset, experience, profile, resume, social } from '@/content/profile';
import { articles, publication, research } from '@/content/publications';
import { featuredProjects, projectPath, projects } from '@/content/projects';
import { ArchitectureDiagram } from './diagrams';
import { CopyButton } from './copy-button';

const icons = { GitHub: SiGithub, LinkedIn: FaLinkedinIn, Medium: SiMedium, LeetCode: SiLeetcode, Email: FiMail };

export function SocialLinks({ labeled = false }: { labeled?: boolean }) {
  return <ul className={labeled ? 'social labeled' : 'social'} aria-label="Professional links">{Object.entries(social).map(([label, href]) => {
    const Icon = icons[label as keyof typeof icons];
    return <li key={label}><a href={href} aria-label={label} title={label} rel={href.startsWith('https:') ? 'noopener noreferrer' : undefined}><Icon aria-hidden="true" />{labeled && <span>{label}</span>}</a></li>;
  })}</ul>;
}

export function ResumeButton({ primary = false, label = 'Download Resume' }: { primary?: boolean; label?: string }) {
  return <a className={'button ' + (primary ? 'primary' : 'secondary')} href={resume} download><FiArrowDown aria-hidden="true" /> {label}</a>;
}

export function ProfilePortrait({ priority = false }: { priority?: boolean }) {
  return <picture className="portrait">
    <img src={asset('/images/profile/abhilash-green-760.webp')}
      srcSet={asset('/images/profile/abhilash-green-400.webp') + ' 400w, ' + asset('/images/profile/abhilash-green-760.webp') + ' 760w'}
      sizes={priority ? '(max-width: 680px) 158px, (max-width: 1024px) 33vw, 370px' : '(max-width: 680px) 160px, 260px'}
      alt="Abhilash G smiling in a light green collared shirt" width="760" height="1013"
      loading={priority ? 'eager' : 'lazy'} fetchPriority={priority ? 'high' : undefined} />
  </picture>;
}

export function Hero() {
  return <section className="hero" aria-labelledby="hero-name">
    <div className="hero-copy">
      <p className="availability"><span aria-hidden="true" />Open to global opportunities</p>
      <h1 id="hero-name">{profile.name}.</h1>
      <p className="headline">{profile.headline}</p>
      <p className="focus">{profile.focus}</p>
      <p className="intro">{profile.introduction}</p>
      <div className="actions">
        <Link className="button primary" href="/projects/">Explore my work <FiArrowUpRight aria-hidden="true" /></Link>
        <ResumeButton label="Resume" />
      </div>
      <div className="hero-meta"><SocialLinks /><span className="location"><FiMapPin aria-hidden="true" />Based in {profile.location}</span></div>
      <p className="relocation"><FiGlobe aria-hidden="true" />{profile.relocation}</p>
    </div>
    <div className="hero-portrait"><ProfilePortrait priority /></div>
  </section>;
}

export function SectionHeading({ title, href, action }: { title: string; href?: string; action?: string }) {
  return <div className="section-heading"><h2>{title}</h2>{href && <Link href={href} className="text-link">{action} <FiArrowRight aria-hidden="true" /></Link>}</div>;
}

export function PageIntro({ label, title, children }: { label?: string; title: string; children?: ReactNode }) {
  return <div className="page-intro"><Link className="text-link home-return" href="/"><FiArrowLeft aria-hidden="true" /> Back to Home</Link>{label && <p className="eyebrow">{label}</p>}<h1>{title}</h1>{children && <div className="intro">{children}</div>}</div>;
}

const techIcons = {
  AWS: FaAws, Python: SiPython, Docker: SiDocker, Kubernetes: SiKubernetes,
  Git: SiGit, GitHub: SiGithub, Linux: SiLinux, PostgreSQL: SiPostgresql, Django: SiDjango, Nginx: SiNginx,
  TensorFlow: SiTensorflow, Flask: SiFlask, Gunicorn: SiGunicorn,
};

export function Stats() {
  const metrics = [
    { value: profile.cgpa, label: 'MCA CGPA', Icon: LuGraduationCap },
    { value: experience.length, label: 'Internships', Icon: LuBriefcaseBusiness },
    { value: projects.length >= 10 ? '10+' : projects.length, label: 'Projects', Icon: LuLayers },
    { value: profile.graduation, label: 'Graduated', Icon: LuCalendarCheck },
  ];
  return <dl className="stats">{metrics.map(({ value, label, Icon }) => (
    <div key={label}><dt>{label}</dt><dd>{value}</dd><Icon aria-hidden="true" /></div>
  ))}</dl>;
}

export function Tags({ values }: { values: readonly string[] }) {
  if (!values.length) return null;
  return <ul className="tags">{values.map(value => {
    const Icon = techIcons[value as keyof typeof techIcons];
    return <li key={value}>{Icon && <Icon aria-hidden="true" />}{value}</li>;
  })}</ul>;
}

export function ProjectGrid({ selected = false }: { selected?: boolean }) {
  return <div className="grid project-grid">{(selected ? featuredProjects : projects).map(project => (
    <article className="card project" key={project.slug}>
      <ArchitectureDiagram kind={project.visual} />
      <div className="card-body">
        <div className="project-meta"><span>{project.category}</span><span className="status">{project.status}</span></div>
        <h3>{project.title}</h3><p>{project.summary}</p><Tags values={project.stack} />
        <div className="card-links">
          <Link href={projectPath(project.slug)} className="text-link" aria-label={'View case study for ' + project.title}>View case study <FiArrowRight aria-hidden="true" /></Link>
          {project.href && <a className="text-link" href={project.href} aria-label={'View source for ' + project.title}>{project.href.startsWith(social.GitHub) ? 'GitHub' : 'Research preprint'} <FiArrowUpRight aria-hidden="true" /></a>}
        </div>
      </div>
    </article>
  ))}</div>;
}

export function ExperienceTimeline({ compact = false }: { compact?: boolean }) {
  return <ol className={compact ? 'timeline timeline-compact' : 'timeline'}>{experience.map(item => (
    <li className="timeline-entry" key={item.organisation}>
      <article className="experience-content">
        <p className="experience-meta metadata">
          <span><FiCalendar aria-hidden="true" />{item.period}</span>
          <span><FiMapPin aria-hidden="true" />{item.location}</span>
        </p>
        <h3><FiBriefcase aria-hidden="true" /><span>{item.role} <small>· {item.organisation}</small></span></h3>
        <p>{item.contribution}</p>
        {!compact && <div className="experience-tech"><FiTool aria-hidden="true" /><Tags values={item.tools} /></div>}
      </article>
    </li>
  ))}</ol>;
}

function displayDate(date: string) {
  return new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).format(new Date(date));
}

export function ResearchCard({ full = false }: { full?: boolean }) {
  return <article className="card card-body research">
    <p className="metadata">{research.label} · <time dateTime={research.date}>{displayDate(research.date)}</time></p>
    <h3>{research.title}</h3><p>{research.authors.join(' and ')}</p>
    {full && <p>{research.affiliation}</p>}
    <p>{research.description}</p>
    {full && <Tags values={research.keywords} />}
    <div className="card-links"><a href={research.record} className="text-link">Read Research Paper <FiArrowUpRight aria-hidden="true" /></a>
      {full && <><a className="text-link" href={research.href}>View DOI</a><a className="text-link" href={research.allVersions}>All versions</a><CopyButton label="Copy DOI" value={research.doi} /><CopyButton label="Copy Citation" value={research.authors.join(" and ") + " (2025). " + research.title + ". Zenodo. " + research.href} /></>}
    </div>
    <p className="metadata doi">DOI {research.doi}</p>
  </article>;
}

export function ArticleCards({ featured = false }: { featured?: boolean }) {
  return <div className="article-list">{(featured ? articles.slice(0, 1) : articles).map((article, index) => (
    <article className="card card-body" key={article.title}>
      {index === 0 && <div className="article-art" aria-hidden="true"><svg viewBox="0 0 200 50" width="200" height="50"><path className="connector" d="M16 25h54m60 0h54M100 3v9m0 26v9"/><rect className="node" x="70" y="12" width="60" height="26" rx="5"/><text className="diagram-text" textAnchor="middle" x="100" y="30">Log4j</text><circle className="junction" cx="16" cy="25" r="3"/><circle className="junction" cx="184" cy="25" r="3"/></svg></div>}
      <p className="metadata">{article.category} · <time dateTime={article.date}>{displayDate(article.date)}</time></p>
      <h3>{article.title}</h3><p>{article.description}</p>
      {index === 0 && <p className="publication">Published in <a href={publication}>System Weakness</a></p>}
      {article.href && <a className="text-link" href={article.href}>Read article <FiArrowUpRight aria-hidden="true" /></a>}
    </article>
  ))}</div>;
}

export const contactTitle = "Let's build something meaningful.";
export const contactCopy = 'I am open to opportunities in Cloud Engineering, DevOps, Site Reliability Engineering, Cybersecurity and Software Engineering. If you would like to discuss a role, technical project or research collaboration, feel free to get in touch.';

export function ContactSection() {
  return <section className="contact-panel"><div><h2>{contactTitle}</h2><p>{contactCopy}</p></div><Link href="/contact/" className="button primary">Get in touch <FiArrowUpRight aria-hidden="true" /></Link></section>;
}

export function Footer() {
  return <footer className="site-footer"><div className="shell">
    <div className="footer-top">
      <div><Link href="/" className="wordmark" aria-label="Abhilash G home">AG<span>.</span></Link><p>{profile.name} · {profile.focus}</p></div>
      <SocialLinks />
    </div>
    <nav className="footer-nav" aria-label="Footer"><Link href="/projects/">Work</Link><Link href="/about/">About</Link><Link href="/experience/">Experience</Link><Link href="/publications/">Publications</Link><Link href="/contact/">Contact</Link><Link href="/resume/">Resume</Link></nav>
    <div className="footer-bottom"><span>© {new Date().getUTCFullYear()} {profile.name}</span><span>Designed and built with a focus on simplicity, security and reliability.</span></div>
  </div></footer>;
}
