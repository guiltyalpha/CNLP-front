import { useMemo, FC } from "react";
import { Box } from "@mui/material";
import { Link } from "react-router-dom";
import { Trans } from "@lingui/macro";
import { DateTime } from "luxon";
import classnames from "classnames";

import { ProjectInfo, CountDown, QuestLabelItem } from "@components";
import {
  ILoyaltyProjects,
  RewardToken,
  PartnerProject,
  LoyaltyProjectStatuses,
} from "@models";

import st from "./project-card.module.css";

type ProjectCardProps = {
  data: ILoyaltyProjects;
};

export const ProjectCard: FC<ProjectCardProps> = ({ data }) => {
  const status = useMemo(() => {
    console.log(data.status);

    if (data.status === LoyaltyProjectStatuses.Participating) {
      return LoyaltyProjectStatuses.Participating;
    }

    if (data.status === LoyaltyProjectStatuses.Expired) {
      return LoyaltyProjectStatuses.Expired;
    }

    const now = DateTime.now().toMillis();
    const end = data.endAt
      ? DateTime.fromISO(`${data.endAt}`).toUTC().toMillis()
      : null;

    if (end && end > now) {
      return LoyaltyProjectStatuses.Active;
    }
  }, [data]);

  const timeStatus = useMemo(() => {
    const now = DateTime.now().toMillis();
    const end = data.endAt
      ? DateTime.fromISO(`${data.endAt}`).toUTC().toMillis()
      : null;

    if (end && end < now) {
      return LoyaltyProjectStatuses.Expired;
    }

    if (end && end > now) {
      return LoyaltyProjectStatuses.Active;
    }
  }, [data]);

  return (
    <Link
      to={`/quest/${data.linkTitle}`}
      className={classnames(st.wrapper, {
        [st.participated]:
          data.status === LoyaltyProjectStatuses.Participating.toLowerCase(),
      })}
    >
      <div className={st.content}>
        <Box mb={2}>
          <Box className={st.head} mb={1.5}>
            {status && (
              <p className="c-font-12-15 c-font-color-8 c-uppercase">
                {status}
              </p>
            )}

            {timeStatus === LoyaltyProjectStatuses.Expired && (
              <p className="c-font-12-15 c-font-color-8">
                {DateTime.fromISO(`${data.endAt}`)
                  .toUTC()
                  .toFormat("dd MMM yyyy")}
              </p>
            )}

            {timeStatus === LoyaltyProjectStatuses.Active && (
              <CountDown date={data.endAt} color="#fff" />
            )}
          </Box>

          {data.partnerProjects.length > 0 &&
            data.partnerProjects.map((partnerProject: PartnerProject) => (
              <ProjectInfo
                key={partnerProject.name}
                title={partnerProject.name}
                subTitle={data.partnerProjects.length === 1 ? data.title : ""}
                image={partnerProject.logo}
                approved={partnerProject.verificationIcon}
                imageSize={data.partnerProjects.length > 1 ? "16" : "44"}
                iconSize={data.partnerProjects.length > 1 ? "6" : "16"}
                type="secondary"
              />
            ))}
        </Box>

        {data.partnerProjects.length > 1 && data.title && (
          <Box className={"c-font-20-24 c-font-color"} mt={0.5} mb={1}>
            {data.title}
          </Box>
        )}

        {(data.rewards.whitelisting || data.rewards.tokens.length > 0) && (
          <Box mt="auto">
            <Box className={"c-font-14-20 c-font-color-8"} mb={1}>
              <Trans>Total campaign prize-pool</Trans>
            </Box>

            <Box className={st.items}>
              {data.rewards.tokens.length > 0 &&
                data.rewards.tokens.map((rewardItem: RewardToken, ri) => (
                  <QuestLabelItem
                    key={ri}
                    title={rewardItem.amount}
                    subTitle={rewardItem.symbol}
                    image={rewardItem.logo}
                  />
                ))}

              {data.rewards.whitelisting && <QuestLabelItem title={"WL"} />}
            </Box>
          </Box>
        )}
      </div>
    </Link>
  );
};
