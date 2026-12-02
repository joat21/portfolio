import type { ProjectLink } from "../../types/project";
import { LinkIcon } from "./LinkIcon";

export const ProjectLinks = ({ links }: { links: ProjectLink[] }) => {
  return (
    <div className="detail-links" aria-label="Ссылки проекта">
      {links.map((link) => (
        <a
          href={link.url}
          key={`${link.type}-${link.url}`}
          target="_blank"
          rel="noreferrer"
          aria-label={link.label}
          title={link.label}
        >
          <LinkIcon type={link.type} />
        </a>
      ))}
    </div>
  );
};
