import { FiExternalLink } from 'react-icons/fi';
import { PageIntro, ResumeButton } from '@/components/site';
import { profile, resume } from '@/content/profile';
import { pageMetadata } from '@/content/seo';

export const metadata = pageMetadata('Resume', 'View or download the résumé of Abhilash G, MCA Cybersecurity graduate.', '/resume/');

export default function Resume() {
  return <>
    <PageIntro title="Resume">
      <p>Download or open the PDF for my professional experience, education, selected projects and technical skills.</p>
      <p>MCA Cybersecurity · {profile.cgpa}/10 CGPA<br />Bachelor of Computer Applications · {profile.bcaCgpa}/10 CGPA</p>
      <div className="actions"><ResumeButton primary label="Download PDF" /><a className="button secondary" href={resume}>View Resume <FiExternalLink aria-hidden="true" /></a></div>
    </PageIntro>
    <details className="resume-preview">
      <summary>Preview PDF</summary>
      <iframe loading="lazy" title="Abhilash G résumé PDF" src={resume} />
      <p>Open the PDF directly if your browser cannot display it here.</p>
      <a className="text-link" href={resume}>Open PDF <FiExternalLink aria-hidden="true" /></a>
    </details>
  </>;
}
