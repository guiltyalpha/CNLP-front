import { useMemo } from "react";
import { Box } from "@mui/material";

import { ILoyaltyProject } from "@models";

import { BigProjectCard } from "../big-project-card";
import { ProjectCard } from "../project-card";

import st from "./loyalty-projects.module.css";

export const LoyaltyProjects = () => {
  const data: ILoyaltyProject[] = [
    {
      id: 1,
      title: "Creature Hunters",
      labels: ["quest", "suggestion", "social interaction", "refer friend", "visit site"],
      goal: 112,
      points: 3750,
    },
    {
      id: 2,
      title: "Posuere cras nibh ultces molestie quis cras sit viverra sociis.",
      labels: ["quest", "suggestion", "refer friend", "visit site"],
      goal: 9,
      points: 2700,
    },
    {
      id: 3,
      title: "BicycleFi",
      labels: ["quest", "refer friend", "suggestion", "visit site"],
      goal: 23,
      points: 9000,
    },
  ];

  const mainProject = useMemo(() => {
    if(data.length > 0) {
      return data[0];
    }

    return null;
  }, [data]);

  const projects: ILoyaltyProject[] = useMemo(() => {
    if(data.length > 1) {
      const arr = [...data];
      arr.shift();

      return arr;
    }

    return [];
  }, [data]);

  return (
    <section>
      <Box
        component="h3"
        className="c-font-20-24 c-sm-font-32-38 c-fw-500 c-font-color"
        mb={ 2 }
      >AlphaLoyalty projects</Box>

      <section className={ st.items }>
        { mainProject && <BigProjectCard data={ mainProject } /> }

        { projects.map((item: ILoyaltyProject) => (
          <ProjectCard key={ item.id } data={ item } />
        ))}
      </section>
    </section>
  );
};
