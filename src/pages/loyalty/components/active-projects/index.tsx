import { Box } from "@mui/material";

import { TLoyaltyTask } from "@models";
import { LabelsGroup } from "@components";

export const ActiveProjects = () => {
  const labels: TLoyaltyTask[] = ["quest", "suggestion", "social interaction", "refer friend", "visit site"];

  return (
    <section>
      <Box
        component="h3"
        className="c-font-20-24 c-sm-font-32-38 c-fw-500 c-font-color"
      >Your Alpha Loyalty projects</Box>

      <LabelsGroup labels={ labels } />
    </section>
  );
};
