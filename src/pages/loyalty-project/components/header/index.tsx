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
              <Markdown>{ HelperService.parseMd(projectData.shortDescription) }</Markdown>
            </Box>
          ) }

          { projectData.media && (
            <Box mt={ 1.87 }>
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
