import { PageIntro, ResumeButton } from '@/components/site';
import { resume } from '@/content/profile';
import { pageMetadata } from '@/content/seo';

export const metadata = pageMetadata('Resume', 'View or download the résumé of Abhilash G, MCA Cybersecurity graduate.', '/resume/');

export default function Resume() {
  return <PageIntro title="Resume"><p>Download or open the PDF for my professional experience, education, selected projects and technical skills.</p><div className="actions"><ResumeButton primary label="Download PDF" /><a className="button secondary" href={resume}>View Resume</a></div></PageIntro>;
}
