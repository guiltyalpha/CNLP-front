import { Box } from "@mui/material";

import { SocialMedia, Image, TimeStatus, Markdown } from "@components";
import { HelperService } from "@services";
import { ILoyaltyProject } from "@models";

import st from "../../loyalty.module.css";

type Props = {
  projectData: ILoyaltyProject | null
};

export const Header = ({
  projectData,
}: Props) => {
  return (
    <>
      { projectData && (
        <header className="c-font-color">
          <Box sx={ { display: "flex", alignItems: "center", flexWrap: "wrap" } }>
            <TimeStatus
              style="secondary"
              dateStart={ projectData.startAt }
              dateEnd={ projectData.endAt }
              color="var(--color-gr2)"
            />
          </Box>

          { projectData.projectName && (
            <Box mt={ { sm: .75 } }>
              <h1 className="c-font-32-38 c-sm-font-48-56">{ projectData.projectName }</h1>
            </Box>
          ) }

          { projectData.projectDescription && (
            <Box mt={ { xs: 1, sm: 1.75 } }>
              <p className="c-font-16-22 c-sm-font-20-24">{ projectData.shortDescription }</p>
            </Box>
          ) }

          { projectData.media && (
            <Box mt={ 1.87 }>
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
          ) }

          { projectData.backgroundImage && (
            <Box
              className={ st.image }
              mt={ 3 }
            >
              <Image src={ projectData.backgroundImage } alt={ projectData.projectName } isBackground={ false }/>
            </Box>
          ) }

          { projectData.projectDescription && (
            <Markdown>{ HelperService.parseMd(projectData.projectDescription) }</Markdown>
          ) }
        </header>
      ) }
    </>
  );
};
