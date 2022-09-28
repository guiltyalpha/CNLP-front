import { Box } from "@mui/material";

import { SocialMedia } from "@components";
import { ILoyaltyProject } from "@models";

type Props = {
  projectData: ILoyaltyProject
};

export const Footer = ({
  projectData,
}: Props) => {
  return (
    <footer className="c-font-color">
      <Box mt={ 3 }>
        <h2 className="c-font-32-38">{ projectData.projectName }</h2>
      </Box>

      <Box mt={ 0.75 }>
        <SocialMedia
          size="20"
          align="left"
          web={ projectData.media.projectSite }
          instagram={ projectData.media.instagram }
          telegram={ projectData.media.telegram }
          discord={ projectData.media.discord }
          twitter={ projectData.media.twitter }
          facebook={ projectData.media.facebook }
          reddit={ projectData.media.reddit }
          github={ projectData.media.github }
          linkedin={ projectData.media.linkedin }
          youtube={ projectData.media.youtube }
          medium={ projectData.media.medium }
        />
      </Box>
    </footer>
  );
};
