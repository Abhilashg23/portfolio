import Link from 'next/link';
import { PageIntro, ProfilePortrait, ResumeButton, SectionHeading, SocialLinks, Tags } from '@/components/site';
import { achievements, competencies, courses, coursework, education, languages, profile, skills } from '@/content/profile';
import { pageMetadata } from '@/content/seo';

export const metadata = pageMetadata('About', 'Education, engineering interests, skills, credentials and community involvement of Abhilash G.', '/about/');

export default function About() {
  return <>
    <div className="about-intro">
      <PageIntro label="About" title={profile.name}>
        <p className="focus">{profile.positioning}</p>
        <p>I am a Computer Applications graduate specialising in Cybersecurity, with practical experience in cloud infrastructure, backend development and application deployment.</p>
        <p>My interests lie at the intersection of software engineering, cloud computing, infrastructure automation and security. I enjoy understanding how systems work, solving technical problems and building applications that are reliable, maintainable and secure.</p>
        <p>Through internships, academic research and independent projects, I have gained experience with AWS, Linux, Python, backend frameworks, databases, deployment workflows and applied machine learning.</p>
        <p>I am currently exploring opportunities in Cloud Engineering, DevOps, Site Reliability Engineering, DevSecOps, Cloud Security and Software Engineering, and I am open to international relocation.</p>
        <div className="actions"><ResumeButton /><Link className="text-link" href="/experience/">View experience</Link></div>
        <SocialLinks />
      </PageIntro>
      <ProfilePortrait />
    </div>
    <section className="section"><SectionHeading title="Education" /><div className="grid">{education.map(item => <article className="card card-body" key={item.title}><p className="metadata">{item.period}</p><h3>{item.title}</h3><p>{item.institution}</p><p>{item.detail}</p></article>)}</div></section>
    <section className="section" id="skills"><SectionHeading title="Technical skills" /><div className="grid">{skills.map(group => <article className="card card-body" key={group.title}><p className="metadata">{group.level}</p><h3>{group.title}</h3><Tags values={group.skills} /></article>)}</div></section>
    <section className="section" id="certifications"><SectionHeading title="Certificates and course completions" /><div className="grid">{courses.map(item => <article className="card card-body" key={item.title}><p className="metadata">{item.issuer}{item.date && ' · ' + item.date}</p><h3>{item.title}</h3>{item.href && <a className="text-link" href={item.href} aria-label={'View credential for ' + item.title}>View credential</a>}</article>)}</div></section>
    <section className="section" id="achievements"><SectionHeading title="Achievements and community" /><div className="grid">{achievements.map(item => <article className="card card-body" key={item.title}><h3>{item.title}</h3><p>{item.detail}</p></article>)}</div></section>
    <section className="section"><SectionHeading title="Core competencies" /><Tags values={competencies} /></section>
    <section className="section"><SectionHeading title="Selected coursework" /><Tags values={coursework} /></section>
    <section className="section"><SectionHeading title="Languages" /><Tags values={languages} /></section>
  </>;
}
