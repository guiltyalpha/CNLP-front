import { useMemo } from "react";
import { Box } from "@mui/material";

import { ILoyaltyProject } from "@models";

import { Filter } from "../filter";

import { BigProjectCard } from "../big-project-card";
import { ProjectCard } from "../project-card";

import st from "./active-projects.module.css";

type Props = {
  projects: ILoyaltyProject[]
  changeStatus: boolean
  setChangeStatus: React.Dispatch<React.SetStateAction<boolean>>
}

export const ActiveProjects = ({
  projects,
  changeStatus,
  setChangeStatus,
}: Props) => {
  const mainProject = useMemo(() => {
    if(projects.length > 0) {
      return projects[0];
    }

    return null;
  }, [projects]);

  const otherProjects: ILoyaltyProject[] = useMemo(() => {
    if(projects.length > 1) {
      const arr = [...projects];
      arr.shift();

      return arr;
    }

    return [];
  }, [projects]);

  return (
    <section>
      <Box
        component="h3"
        className="c-font-20-24 c-sm-font-32-38 c-fw-500 c-font-color"
        mb={ 2 }
      >AlphaLoyalty projects</Box>

      {/* <Box
        mb={ 2 }
      >
        <Filter/>
      </Box> */}

      <section className={ st.items }>
        { mainProject && (
          <BigProjectCard
            data={ mainProject }
            changeStatus={ changeStatus }
            setChangeStatus={ setChangeStatus }
          />
        ) }

        { otherProjects.map((item: ILoyaltyProject) => (
          <ProjectCard
            key={ item.id }
            data={ item }
            changeStatus={ changeStatus }
            setChangeStatus={ setChangeStatus }
          />
        ))}
      </section>
    </section>
  );
};
