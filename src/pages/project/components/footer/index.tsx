import { Box } from "@mui/material";
import { Trans } from "@lingui/macro";

import { Button, SocialMedia, Markdown } from "@components";
import { HelperService } from "@services";
import { IProjectData } from "@models";

type Props = {
  projectData: IProjectData;
};

export const Footer = ({ projectData }: Props) => {
  return (
    <footer className="c-font-color">
      {projectData.project.projectDescription && (
        <Markdown>
          {HelperService.parseMd(projectData.project.projectDescription)}
        </Markdown>
      )}

      <Box mt={3}>
        <h2 className="c-font-32-38">{projectData.project?.projectName}</h2>
      </Box>

      {projectData.project?.media?.length > 0 && (
        <Box mt={0.75}>
          {projectData.project.media.map((media, im: number) => (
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
        </Box>
      )}

      <Box mt={3} mb={5}>
        {projectData.project?.participateButton && (
          <Button
            style="primary"
            href={projectData.project.participateButton}
            target="_blank"
          >
            <Trans>Buy Now</Trans>
          </Button>
        )}
      </Box>
    </footer>
  );
};
