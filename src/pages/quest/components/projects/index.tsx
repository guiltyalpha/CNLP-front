import { FC } from "react";
import classNames from "classnames";
import { Trans } from "@lingui/macro";

import { ILoyaltyProjects } from "@models";

import { ProjectCard } from "./components/project-card";
import { ProjectCardSkeleton } from "./components/project-card-skeleton";

import st from "./projects.module.css";

type ProjectsProps = {
  projects: ILoyaltyProjects[];
  isLoaded: boolean;
};

export const Projects: FC<ProjectsProps> = ({ projects, isLoaded }) => {
  return (
    <>
      {isLoaded ? (
        <>
          {projects && projects.length > 0 ? (
            <section className={st.items}>
              {projects.map((item: ILoyaltyProjects) => (
                <ProjectCard key={item.name} data={item} />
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
        </>
      ) : (
        <section className={st.items}>
          <ProjectCardSkeleton className={st.mobile} />

          <ProjectCardSkeleton className={st.medium} />

          <ProjectCardSkeleton />
        </section>
      )}
    </>
  );
};
