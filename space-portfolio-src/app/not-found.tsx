import Link from 'next/link';
import { PageIntro } from '@/components/site';

export default function NotFound() {
  return <PageIntro title="Page not found"><p>This page may have moved.</p><Link className="button primary" href="/">Back to home</Link></PageIntro>;
}
