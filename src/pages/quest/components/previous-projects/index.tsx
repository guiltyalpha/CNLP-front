import { Box } from "@mui/material";

import { ILoyaltyProject } from "@models";

import { SmallProjectCard } from "../small-project-card";

import st from "./previous-projects.module.css";

type Props = {
  projects: ILoyaltyProject[];
};

export const PreviousProjects = ({ projects }: Props) => {
  return (
    <section>
      <Box
        component="h3"
        className="c-font-20-24 c-sm-font-32-38 c-fw-500 c-font-color"
        mb={2}
      >
        Ended AlphaQuest projects
      </Box>

      <section className={st.items}>
        {projects.map((item: ILoyaltyProject) => (
          <SmallProjectCard key={item.id} data={item} ended={true} />
        ))}
      </section>
    </section>
  );
};
