import { ExperienceTimeline, PageIntro, SectionHeading } from '@/components/site';
import { atomName } from '@/content/profile';
import { pageMetadata } from '@/content/seo';

export const metadata = pageMetadata('Experience', 'Cloud infrastructure and machine learning internships at ' + atomName + ' and Hrutha Technologies.', '/experience/');

export default function Experience() {
  return <>
    <PageIntro title="Experience"><p>Practical work in AWS deployment, backend troubleshooting and applied machine learning.</p></PageIntro>
    <section className="section"><SectionHeading title="Internships" /><ExperienceTimeline /></section>
  </>;
}
