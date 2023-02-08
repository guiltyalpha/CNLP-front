import { useMemo, FC } from "react";
import classNames from "classnames";
import { Trans } from "@lingui/macro";

import { ILoyaltyProject } from "@models";

import { ProjectCard } from "./components/project-card";

import st from "./projects.module.css";

type ProjectsProps = {
  projects: ILoyaltyProject[];
};

export const Projects: FC<ProjectsProps> = ({ projects }) => {
  return (
    <section>
      {projects && projects.length > 0 ? (
        <section className={st.items}>
          {projects.map((item: ILoyaltyProject) => (
            <ProjectCard key={item.id} data={item} />
          ))}
        </section>
      ) : (
        <p
          className={classNames(
            st.message,
            "c-font-16-20 c-sm-font-20-24 c-fw-500 c-font-color-9",
          )}
        >
          <Trans>There are no projects</Trans>
        </p>
      )}
    </section>
  );
};
