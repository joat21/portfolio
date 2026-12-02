import type { ProjectStack as TProjectStack } from "../../types/project";

export const ProjectStack = ({ stack }: { stack: TProjectStack }) => {
  if (!stack.length) return null;

  if (typeof stack[0] === "string")
    return (
      <div className="stack-flat">
        {(stack as string[]).map((item) => (
          <span className="tech-chip" key={item}>
            {item}
          </span>
        ))}
      </div>
    );

  return (
    <>
      {(stack as Exclude<TProjectStack, string[]>).map((group) => (
        <div className="stack-group" key={group.label}>
          <span className="stack-label">{group.label}</span>
          <div className="stack-items">
            {group.items.map((item) => (
              <span className="tech-chip" key={item}>
                {item}
              </span>
            ))}
          </div>
        </div>
      ))}
    </>
  );
};
