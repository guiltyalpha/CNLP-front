import { Box } from "@mui/material";

import { SocialMedia } from "@components";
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

      {/* <Box mt={0.75}>
        {projectData.media.length > 0 &&
          projectData.media.map((media, im: number) => (
            <SocialMedia
              key={im}
              size="20"
              web={media.projectSite}
              instagram={media.instagram}
              telegram={media.telegram}
              discord={media.discord}
              twitter={media.twitter}
              facebook={media.facebook}
              reddit={media.reddit}
              github={media.github}
              linkedin={media.linkedin}
              youtube={media.youtube}
              medium={media.medium}
            />
          ))}
      </Box> */}
    </footer>
  );
};
