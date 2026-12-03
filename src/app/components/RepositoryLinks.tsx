import type { ProjectRecord } from './projectData';

export default function RepositoryLinks({project:p}:{project:ProjectRecord}) {
  if (!p.githubUrl) return null;

  return (
    <>
      <a
        className="case-action"
        href={p.githubUrl.replace(/LARKACER3310/gi, 'larkacernexus')}
        target="_blank"
        rel="noopener noreferrer"
      >
        GitHub repository ↗
      </a>

      <p className="repository-access-note">
        Private source repository. Access by permission.
      </p>
    </>
  );
}
