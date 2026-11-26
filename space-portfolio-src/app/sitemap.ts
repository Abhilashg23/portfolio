import type { MetadataRoute } from 'next';
import { url } from '@/content/profile';
import { projectPath, projects } from '@/content/projects';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  return ['/', '/about/', '/experience/', '/projects/', '/publications/', '/resume/', '/contact/',
    ...projects.filter(project => project.sections).map(project => projectPath(project.slug))].map(path => ({ url: url(path) }));
}
