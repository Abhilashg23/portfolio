import type { Metadata } from 'next';
import { profile, url } from './profile';

export const homeTitle = 'Abhilash G. | Cloud Engineering, DevOps, SRE & Cybersecurity';
export const homeDescription = 'MCA Cybersecurity graduate based in Bengaluru, India, with hands-on experience in AWS infrastructure, DevOps, backend engineering and secure systems. Open to global engineering opportunities and international relocation.';

export function pageMetadata(title: string, description: string, path: string): Metadata {
  const canonical = url(path);
  const displayTitle = path === '/' ? title : title + ' | ' + profile.name;
  const image = url('/images/social-card.png');
  return {
    title: displayTitle, description, alternates: { canonical },
    openGraph: { title: displayTitle, description, url: canonical, type: 'website', siteName: profile.name, images: [{ url: image, width: 1200, height: 630, alt: 'Abhilash G engineering portfolio' }] },
    twitter: { card: 'summary_large_image', title: displayTitle, description, images: [image] },
  };
}
