import Link from 'next/link';
import { FiMapPin, FiGlobe, FiBriefcase, FiNavigation, FiBookOpen, FiMessageCircle } from 'react-icons/fi';
import { PageIntro, ProfilePortrait, ResumeButton, SectionHeading, SocialLinks, Tags } from '@/components/site';
import { achievements, competencies, courses, coursework, education, languages, profile, skills } from '@/content/profile';
import { pageMetadata } from '@/content/seo';

export const metadata = pageMetadata('About', 'Education, engineering interests, skills, credentials and community involvement of Abhilash G.', '/about/');

const facts = [
  { label: 'Location', value: profile.location, Icon: FiMapPin },
  { label: 'Availability', value: 'Open to global opportunities', Icon: FiGlobe },
  { label: 'Work preferences', value: 'On-site, hybrid and remote', Icon: FiBriefcase },
  { label: 'Relocation', value: 'Open to international relocation', Icon: FiNavigation },
  { label: 'Education', value: 'MCA — Cybersecurity', Icon: FiBookOpen },
  { label: 'Languages', value: languages.join(' · '), Icon: FiMessageCircle },
];

export default function About() {
  return <>
    <div className="about-intro">
      <PageIntro label="About" title={profile.name + '.'}>
        <p className="focus">{profile.positioning}</p>
        <p>I am an MCA Cybersecurity graduate based in Bengaluru, India, with hands-on experience in AWS infrastructure, backend development, application deployment and secure systems.</p>
        <p>Through internships, academic research and independent engineering projects, I have developed practical skills in cloud computing, infrastructure automation, software engineering and cybersecurity. I enjoy solving technical challenges and building reliable, maintainable and secure applications.</p>
        <p>I am open to global opportunities in Cloud Engineering, DevOps, SRE, DevSecOps, Cloud Security and Backend Engineering, including international relocation and remote work.</p>
        <dl className="about-facts">{facts.map(({ label, value, Icon }) => (
          <div key={label}><dt><Icon aria-hidden="true" />{label}</dt><dd>{value}</dd></div>
        ))}</dl>
        <div className="actions"><ResumeButton /><Link className="text-link" href="/experience/">View experience</Link></div>
        <SocialLinks />
      </PageIntro>
      <div className="about-portrait"><ProfilePortrait /></div>
    </div>
    <section className="section"><SectionHeading title="Education" /><div className="grid">{education.map(item => <article className="card card-body" key={item.title}><p className="metadata">{item.period}</p><h3>{item.title}</h3><p>{item.institution}</p><p>{item.detail}</p></article>)}</div></section>
    <section className="section" id="skills"><SectionHeading title="Technical skills" /><div className="grid">{skills.map(({ title, groups }) => <article className="card card-body" key={title}><h3>{title}</h3>{groups.map(group => <div className="skill-group" key={group.level}><p className="metadata">{group.level}</p><Tags values={group.skills} /></div>)}</article>)}</div></section>
    <section className="section" id="certifications"><SectionHeading title="Certificates and course completions" /><div className="grid">{courses.map(item => <article className="card card-body" key={item.title}><p className="metadata">{item.issuer}{item.date && ' · ' + item.date}</p><h3>{item.title}</h3>{item.href && <a className="text-link" href={item.href} aria-label={'View credential for ' + item.title}>View credential</a>}</article>)}</div></section>
    <section className="section" id="achievements"><SectionHeading title="Achievements and community" /><div className="grid">{achievements.map(item => <article className="card card-body" key={item.title}><h3>{item.title}</h3><p>{item.detail}</p></article>)}</div></section>
    <section className="section"><SectionHeading title="Core competencies" /><Tags values={competencies} /></section>
    <section className="section"><SectionHeading title="Selected coursework" /><Tags values={coursework} /></section>
    <section className="section"><SectionHeading title="Languages" /><Tags values={languages} /></section>
  </>;
}
