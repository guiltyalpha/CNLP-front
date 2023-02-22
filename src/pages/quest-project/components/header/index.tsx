import { useState, useMemo } from "react";
import { Box } from "@mui/material";
import classnames from "classnames";
import { Trans } from "@lingui/macro";
import { DateTime } from "luxon";

import {
  TimeStatus,
  Markdown,
  ShowMore,
  ProjectInfo,
  BreadCrumbs,
} from "@components";
import { HelperService } from "@services";
import { ILoyaltyProject, PartnerProject } from "@models";

import st from "./header.module.css";

type Props = {
  projectData: ILoyaltyProject | null;
};

export const Header = ({ projectData }: Props) => {
  const [isShowMore, setIsShowMore] = useState<boolean>(false);

  const claimStart = useMemo(() => {
    if (projectData?.claimingStartAt) {
      return DateTime.fromISO(`${projectData.claimingStartAt}`)
        .toUTC()
        .toFormat("dd MMM");
    }

    return null;
  }, []);

  const claimEnd = useMemo(() => {
    if (projectData?.claimingEndAt) {
      return DateTime.fromISO(`${projectData.claimingEndAt}`)
        .toUTC()
        .toFormat("dd MMM");
    }

    return null;
  }, []);

  const links = useMemo(() => {
    return [
      {
        id: 1,
        title: "AlphaQuest",
        link: "/quest?page=1&trending=trending&status=active",
      },
      {
        id: 2,
        title: projectData?.name,
        link: "/",
      },
    ];
  }, [projectData]);

  return (
    <>
      {projectData && (
        <header className="c-font-color">
          {links && (
            <Box mb={2}>
              <BreadCrumbs links={links} />
            </Box>
          )}

          <Box className={st.header}>
            <div className={st.partners}>
              {projectData.partnerProjects.map(
                (partnerProject: PartnerProject) => (
                  <ProjectInfo
                    key={partnerProject.name}
                    title={partnerProject.name}
                    image={partnerProject.logo}
                    approved={partnerProject.verificationIcon}
                  />
                ),
              )}
            </div>

            <Box ml="auto" mt={0.5}>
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

          {projectData.name && (
            <Box
              component="h1"
              mt={{ sm: 0.75 }}
              className="c-font-32-38 c-sm-font-48-56"
            >
              {projectData.name}
            </Box>
          )}

          {claimStart && claimEnd && (
            <Box
              component="p"
              mt={{ sm: 0.75 }}
              className="c-font-16-22 c-font-color-3"
            >
              <Trans>Claimable period:</Trans> {claimStart} - {claimEnd}
            </Box>
          )}

          {projectData.shortDescription && (
            <Box
              className={classnames({ [st.desc]: !isShowMore }, "c-font-16-22")}
              mt={{ xs: 1, sm: 1.75 }}
            >
              {projectData.shortDescription}
            </Box>
          )}

          {projectData.projectDescription && (
            <ShowMore
              isOpened={isShowMore}
              setIsOpened={setIsShowMore}
              headerClassName={classnames(st["show-more-btn"], {
                [st.opened]: isShowMore,
              })}
            >
              <Markdown>
                {HelperService.parseMd(projectData.projectDescription)}
              </Markdown>
            </ShowMore>
          )}

          {projectData.socialDescription && (
            <Markdown>
              {HelperService.parseMd(projectData.socialDescription)}
            </Markdown>
          )}
        </header>
      )}
    </>
  );
};
