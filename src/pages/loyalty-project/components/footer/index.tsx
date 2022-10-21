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
        { projectData.media.length > 0 && projectData.media.map((media, im: number) => (
          <SocialMedia
            key={ im }
            size="20"
            align="left"
            web={ media.projectSite }
            instagram={ media.instagram }
            telegram={ media.telegram }
            discord={ media.discord }
            twitter={ media.twitter }
            facebook={ media.facebook }
            reddit={ media.reddit }
            github={ media.github }
            linkedin={ media.linkedin }
            youtube={ media.youtube }
            medium={ media.medium }
          />
        )) }
      </Box>
    </footer>
  );
};
