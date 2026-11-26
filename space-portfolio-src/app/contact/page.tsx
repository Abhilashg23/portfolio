import { contactCopy, contactTitle, PageIntro, ResumeButton, SocialLinks } from '@/components/site';
import { profile, social } from '@/content/profile';
import { pageMetadata } from '@/content/seo';

export const metadata = pageMetadata('Contact', 'Contact Abhilash G about early-career engineering roles, technical projects or research collaborations.', '/contact/');

export default function Contact() {
  return <>
    <PageIntro label="Contact" title={contactTitle}><p>{contactCopy}</p>
      <div className="actions"><a className="button primary" href={social.Email}>Email me</a><ResumeButton /></div>
    </PageIntro>
    <section className="card card-body contact-details"><h2>Contact details</h2><a href={social.Email}>{profile.email}</a><p>{profile.location} · {profile.relocation}</p><SocialLinks labeled /></section>
  </>;
}
