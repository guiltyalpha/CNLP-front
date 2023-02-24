import { Box } from "@mui/material";

import { ILoyaltyProjects } from "@models";

type Props = {
  projectData: ILoyaltyProjects;
};

export const Footer = ({ projectData }: Props) => {
  return (
    <footer className="c-font-color">
      <Box mt={3}>
        <h2 className="c-font-32-38">{projectData.name}</h2>
      </Box>
    </footer>
  );
};
