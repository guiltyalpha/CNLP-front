import { Box } from "@mui/material";

import { ILoyaltyProject } from "@models";

import { SmallProjectCard } from "../small-project-card";

import st from "./previous-projects.module.css";

export const PreviousProjects = () => {
  const projects: ILoyaltyProject[] = [
    {
      id: 1,
      title: "Creature Hunters",
      labels: ["quest", "suggestion", "social interaction", "refer friend", "visit site"],
      goal: 112,
      score: 96,
      points: 3750,
    },
    {
      id: 2,
      title: "Posuere cras nibh ultces molestie quis cras sit viverra sociis.",
      labels: ["quest", "suggestion", "refer friend", "visit site"],
      goal: 9,
      score: 7,
      points: 2700,
    },
    {
      id: 3,
      title: "BicycleFi",
      labels: ["quest", "refer friend", "suggestion", "visit site"],
      goal: 23,
      score: 10,
      points: 9000,
    },
  ];

  return (
    <section>
      <Box
        component="h3"
        className="c-font-20-24 c-sm-font-32-38 c-fw-500 c-font-color"
        mb={ 2 }
      >Previous projects</Box>

      <section className={ st.items }>
        { projects.map((item: ILoyaltyProject) => (
          <SmallProjectCard key={ item.id } data={ item } ended={ true }/>
        ))}
      </section>
    </section>
  );
};
