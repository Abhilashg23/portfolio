import { ArticleCards, PageIntro, ResearchCard, SectionHeading } from '@/components/site';
import { StructuredData } from '@/components/structured-data';
import { profile, social } from '@/content/profile';
import { articles, research } from '@/content/publications';
import { pageMetadata } from '@/content/seo';

export const metadata = pageMetadata('Research and publications', 'Open-access vehicle routing research and technical writing about software security, AI and privacy.', '/publications/');

export default function Publications() {
  return <>
    <StructuredData value={{ '@type': 'ScholarlyArticle', name: research.title, url: research.href, identifier: research.doi, datePublished: research.date, author: research.authors.map(name => ({ '@type': 'Person', name })) }} />
    {articles.map(article => article.href && <StructuredData key={article.href} value={{ '@type': 'Article', headline: article.title, url: article.href, datePublished: article.date, author: { '@type': 'Person', name: profile.name }, publisher: { '@type': 'Organization', name: 'System Weakness' } }} />)}
    <PageIntro title="Research and publications"><p>Open-access research in machine learning and optimisation, and technical writing about software security, AI and privacy.</p></PageIntro>
    <section className="section"><SectionHeading title="Academic research" /><ResearchCard full /></section>
    <section className="section" id="technical-writing"><SectionHeading title="Technical writing" /><ArticleCards /><a href={social.Medium} className="text-link medium-link">View all articles on Medium</a></section>
  </>;
}
