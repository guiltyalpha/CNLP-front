import { useState, useMemo } from "react";
import { Box } from "@mui/material";
import classnames from "classnames";
import { Trans } from "@lingui/macro";
import { DateTime } from "luxon";

import {
  Markdown,
  ShowMore,
  ProjectInfo,
  BreadCrumbs,
  CountDown,
} from "@components";
import { HelperService } from "@services";
import {
  ILoyaltyProject,
  PartnerProject,
  LoyaltyProjectStatuses,
} from "@models";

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
        link: "/quest",
      },
      {
        id: 2,
        title: projectData?.name,
        link: "/",
      },
    ];
  }, [projectData]);

  const timeStatus = useMemo(() => {
    const now = DateTime.now().toMillis();

    const start = projectData?.startAt
      ? DateTime.fromISO(`${projectData.startAt}`).toUTC().toMillis()
      : null;

    const end = projectData?.endAt
      ? DateTime.fromISO(`${projectData.endAt}`).toUTC().toMillis()
      : null;

    if (start && start > now) {
      return LoyaltyProjectStatuses.Soon;
    }
    if (start && end && start <= now && now < end) {
      return LoyaltyProjectStatuses.Active;
    }

    if (end && end < now) {
      return LoyaltyProjectStatuses.Expired;
    }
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

            <Box ml="auto" mt={0.65}>
              <Box
                className={st.time}
                sx={{ display: "flex", alignItems: "center", flexWrap: "wrap" }}
              >
                <p
                  className={classnames(
                    st["time-text"],
                    "c-font-14-16 c-font-color-3",
                  )}
                >
                  {projectData.status}
                </p>

                {projectData.status &&
                  (timeStatus === LoyaltyProjectStatuses.Soon ||
                    timeStatus === LoyaltyProjectStatuses.Active ||
                    timeStatus === LoyaltyProjectStatuses.Expired) && (
                    <Box
                      component="p"
                      mx={1}
                      className="c-font-10-16 c-font-color-3"
                    >
                      |
                    </Box>
                  )}

                {timeStatus === LoyaltyProjectStatuses.Soon && (
                  <p className="c-font-14-16 c-font-color-3">
                    {DateTime.fromISO(`${projectData.startAt}`)
                      .toUTC()
                      .toFormat("dd MMM yyyy")}
                  </p>
                )}

                {timeStatus === LoyaltyProjectStatuses.Expired && (
                  <p className="c-font-14-16 c-font-color-3">
                    {DateTime.fromISO(`${projectData.endAt}`)
                      .toUTC()
                      .toFormat("dd MMM yyyy")}
                  </p>
                )}

                {timeStatus === LoyaltyProjectStatuses.Active && (
                  <CountDown
                    className="c-font-14-16"
                    date={projectData.endAt}
                    color="var(--color-gr2)"
                  />
                )}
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
              <Markdown>{projectData.shortDescription}</Markdown>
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
