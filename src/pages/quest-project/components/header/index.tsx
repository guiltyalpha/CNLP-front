import { useState, useMemo } from "react";
import { Box } from "@mui/material";
import classnames from "classnames";
import { Trans } from "@lingui/macro";

import {
  Image,
  TimeStatus,
  Markdown,
  Button,
  Icon,
  SocialMedia,
  ProjectInfo,
} from "@components";
import { HelperService } from "@services";
import { ILoyaltyProject } from "@models";

import st from "./header.module.css";

type Props = {
  projectData: ILoyaltyProject | null;
};

export const Header = ({ projectData }: Props) => {
  const [isShowMore, setIsShowMore] = useState<boolean>(false);

  const claimStart = useMemo(() => {
    return "Jan 24";
  }, []);

  const claimEnd = useMemo(() => {
    return "Feb 2";
  }, []);

  return (
    <>
      {projectData && (
        <header className="c-font-color">
          <Box className={st.header}>
            <ProjectInfo title="AGTEAM PROJECT" approved={true} />

            <Box ml="auto">
              <Box
                sx={{ display: "flex", alignItems: "center", flexWrap: "wrap" }}
              >
                <TimeStatus
                  style="secondary"
                  dateStart={projectData.startAt}
                  dateEnd={projectData.endAt}
                  color="var(--color-gr2)"
                />
              </Box>
            </Box>
          </Box>

          {projectData.projectName && (
            <Box
              component="h1"
              mt={{ sm: 0.75 }}
              className="c-font-32-38 c-sm-font-48-56"
            >
              {projectData.projectName}
            </Box>
          )}

          {projectData.projectName && (
            <Box
              component="p"
              mt={{ sm: 0.75 }}
              className="c-font-16-22 c-font-color-3"
            >
              <Trans>Claimable period:</Trans> {claimStart} - {claimEnd}
            </Box>
          )}

          {projectData.projectDescription && (
            <Box
              className={classnames(
                { [st.desc]: !isShowMore },
                "c-font-16-22 c-sm-font-20-24",
              )}
              mt={{ xs: 1, sm: 1.75 }}
              mb={{ xs: isShowMore ? 0 : 1.2 }}
            >
              <Markdown>
                {HelperService.parseMd(projectData.shortDescription)}
              </Markdown>
            </Box>
          )}

          <div style={{ display: isShowMore ? "block" : "none" }}>
            <Box>
              {projectData.backgroundImage && (
                <Box className={st.image} mt={3}>
                  <Image
                    src={projectData.backgroundImage}
                    alt={projectData.projectName}
                    isBackground={false}
                  />
                </Box>
              )}

              {projectData.projectDescription && (
                <Markdown>
                  {HelperService.parseMd(projectData.projectDescription)}
                </Markdown>
              )}
            </Box>
          </div>

          <Box mb={1.2} ml={-1}>
            <Button
              className={st.button}
              style="link"
              onClick={() => setIsShowMore(!isShowMore)}
            >
              <>
                {isShowMore ? (
                  <span>
                    <Trans>Less</Trans>
                  </span>
                ) : (
                  <span>
                    <Trans>More</Trans>
                  </span>
                )}

                <Icon
                  style={{
                    transform: isShowMore ? "rotate(180deg)" : undefined,
                  }}
                  name="menu-select"
                  size="16"
                />
              </>
            </Button>
          </Box>

          <Box mb={1.2}>
            <SocialMedia
              size="20"
              web={"https://google.com"}
              instagram={"https://google.com"}
              telegram={"https://google.com"}
              discord={"https://google.com"}
              // twitter={media.twitter}
              // facebook={media.facebook}
              // reddit={media.reddit}
              // github={media.github}
              // linkedin={media.linkedin}
              // youtube={media.youtube}
              // medium={media.medium}
            />
          </Box>
        </header>
      )}
    </>
  );
};
