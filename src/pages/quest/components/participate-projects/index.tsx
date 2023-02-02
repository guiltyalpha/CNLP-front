import { Box } from "@mui/material";
import { Trans } from "@lingui/macro";

import { ILoyaltyProject } from "@models";

import { SmallProjectCard } from "../small-project-card";

import st from "./participate-projects.module.css";

type Props = {
  projects: ILoyaltyProject[];
  changeStatus: boolean;
  setChangeStatus: React.Dispatch<React.SetStateAction<boolean>>;
};

export const ParticipateProjects = ({
  projects,
  changeStatus,
  setChangeStatus,
}: Props) => {
  return (
    <section>
      <Box
        component="h3"
        className="c-font-20-24 c-sm-font-32-38 c-fw-500 c-font-color"
        mb={2}
      >
        <Trans>Your AlphaQuest projects</Trans>
      </Box>

      <section className={st.items}>
        {projects.map((item: ILoyaltyProject) => (
          <SmallProjectCard
            key={item.id}
            data={item}
            changeStatus={changeStatus}
            setChangeStatus={setChangeStatus}
          />
        ))}
      </section>
    </section>
  );
};
