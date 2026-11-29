import { PageIntro, ProjectGrid, SectionHeading } from '@/components/site';
import { pageMetadata } from '@/content/seo';

export const metadata = pageMetadata('Engineering projects', 'Case studies across cloud infrastructure, software engineering, cybersecurity and applied machine learning.', '/projects/');

export default function Projects() {
  return <>
    <PageIntro title="Engineering projects"><p>Case studies and project work across cloud infrastructure, backend engineering, security and applied machine learning.</p></PageIntro>
    <section className="section"><SectionHeading title="Project portfolio" /><ProjectGrid /></section>
  </>;
}
