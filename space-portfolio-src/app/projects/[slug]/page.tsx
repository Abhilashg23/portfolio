import Link from 'next/link';
import { notFound } from 'next/navigation';
import { FiArrowLeft } from 'react-icons/fi';
import { ArchitectureDiagram } from '@/components/diagrams';
import { PageIntro, Tags } from '@/components/site';
import { projectPath, projects } from '@/content/projects';
import { pageMetadata } from '@/content/seo';

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export function generateStaticParams() {
  return projects.filter(project => project.sections).map(({ slug }) => ({ slug }));
}

async function getProject(params: Props['params']) {
  const { slug } = await params;
  const project = projects.find(entry => entry.slug === slug && entry.sections);
  if (!project) notFound();
  return project;
}

export async function generateMetadata({ params }: Props) {
  const project = await getProject(params);
  return pageMetadata(project.title, project.summary, projectPath(project.slug));
}

export default async function CaseStudy({ params }: Props) {
  const project = await getProject(params);
  return <article className="case-study">
    <Link href="/projects/" className="text-link back"><FiArrowLeft aria-hidden="true" /> All projects</Link>
    <PageIntro label={project.category} title={project.title}><p>{project.summary}</p><p className="status">{project.status}</p><Tags values={project.stack} /></PageIntro>
    {project.visual && <ArchitectureDiagram kind={project.visual} />}
    <div className="case-sections">{project.sections?.map(([title, copy]) => <section key={title}><h2>{title}</h2><p>{copy}</p></section>)}</div>
    {project.href && <a className="text-link" href={project.href}>View source</a>}
  </article>;
}
