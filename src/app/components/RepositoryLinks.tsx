import type { ProjectRecord } from './projectData';
export default function RepositoryLinks({project:p}:{project:ProjectRecord}) {
  if (!p.githubUrl) return null;
  return <>
    <a className="case-action" href={p.githubUrl} target="_blank" rel="noopener noreferrer">GitHub repository ↗</a>
    {p.personalGithubUrl && <a className="case-action" href={p.personalGithubUrl} target="_blank" rel="noopener noreferrer">Personal GitHub ↗</a>}
    <p className="repository-access-note">{p.repositoryAccess === 'restricted' ? 'Private source repository. Access by permission.' : 'Repository access may require GitHub authorization.'}</p>
  </>;
}
