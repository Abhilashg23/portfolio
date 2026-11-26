import { ArticleCards, ContactSection, ExperienceTimeline, Hero, ProjectGrid, ResearchCard, SectionHeading, Stats } from '@/components/site';
import { StructuredData } from '@/components/structured-data';
import { profile, social, url } from '@/content/profile';
import { homeDescription, homeTitle, pageMetadata } from '@/content/seo';

export const metadata = pageMetadata(homeTitle, homeDescription, '/');

export default function Home() {
  return <>
    <StructuredData value={{ '@type': 'Person', name: profile.name, url: url(), image: url('/images/profile/abhilash-green-760.webp'), jobTitle: 'Cloud & Security Engineer', sameAs: [social.GitHub, social.LinkedIn, social.Medium, social.LeetCode] }} />
    <Hero />
    <Stats />
    <section className="section"><SectionHeading title="Selected engineering work" href="/projects/" action="All projects" /><ProjectGrid selected /></section>
    <section className="section"><SectionHeading title="Experience" href="/experience/" action="Full experience" /><ExperienceTimeline compact /></section>
    <section className="section"><SectionHeading title="Featured research" href="/publications/" action="All publications" /><ResearchCard /></section>
    <section className="section"><SectionHeading title="Technical writing" href="/publications/#technical-writing" action="All articles" /><ArticleCards featured /></section>
    <ContactSection />
  </>;
}
