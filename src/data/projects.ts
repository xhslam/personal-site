import { PROJECTS } from '../../shared/releases.js';

export const projects = Object.entries(PROJECTS).map(([id, project]) => ({
  id,
  ...project,
  changelog: ['auris', 'carpus'].includes(id) ? `/${id}/changelog` : null,
  href: `/downloads#${id}`,
  platforms: Object.entries(project.platforms),
  systems: [...new Set(Object.values(project.platforms).map(({ label }) => label))].join(' · '),
}));

export const projectNames = projects.map(({ name }) => name);
export const featuredProjects = projectNames.slice(0, 2).join(' · ');
