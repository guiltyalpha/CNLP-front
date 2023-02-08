import { useMemo, FC } from "react";
import { Box } from "@mui/material";
import { Link } from "react-router-dom";
import { Trans } from "@lingui/macro";
import classnames from "classnames";
import { DateTime } from "luxon";

import {
  TimeStatus,
  ProjectInfo,
  CountDown,
  QuestLabelItem,
} from "@components";
import { ILoyaltyProject } from "@models";

import st from "./project-card.module.css";

type ProjectCardProps = {
  data: ILoyaltyProject;
};

const enum EStatus {
  ACTIVE = "ACTIVE",
  EXPIRED = "EXPIRED",
  COUNT = "COUNT",
}

export const ProjectCard: FC<ProjectCardProps> = ({ data }) => {
  const status = useMemo(() => {
    const now = DateTime.now().toMillis();
    const start = data.startAt
      ? DateTime.fromISO(`${data.startAt}`).toUTC().toMillis()
      : null;
    const end = data.endAt
      ? DateTime.fromISO(`${data.endAt}`).toUTC().toMillis()
      : null;

    if (end && end < now) {
      return EStatus.EXPIRED;
    }

    if (end && end > now) {
      return EStatus.ACTIVE;
    }
  }, [data]);

  const timeStatus = useMemo(() => {
    const now = DateTime.now().toMillis();
    const start = data.startAt
      ? DateTime.fromISO(`${data.startAt}`).toUTC().toMillis()
      : null;
    const end = data.endAt
      ? DateTime.fromISO(`${data.endAt}`).toUTC().toMillis()
      : null;

    if (end && end < now) {
      return EStatus.EXPIRED;
    }

    if (end && end > now) {
      return EStatus.COUNT;
    }
  }, [data]);

  return (
    <Link to={`/quest/${data.linkTitle}`} className={st.wrapper}>
      <div className={st.content}>
        <Box mb={2}>
          <Box className={st.head} mb={1.5}>
            <p className="c-font-12-15 c-font-color-8">{status}</p>

            {timeStatus === EStatus.EXPIRED && (
              <p className="c-font-12-15 c-font-color-8">
                {DateTime.fromISO(`${data.endAt}`)
                  .toUTC()
                  .toFormat("dd MMM yyyy")}
              </p>
            )}

            {timeStatus === EStatus.COUNT && (
              <CountDown date={data.endAt} color={"#fff"} />
            )}
          </Box>

          <ProjectInfo
            title={data.projectName}
            subTitle={data.projectName}
            image={data.previewImage}
            approved={true}
            imageSize="44"
            iconSize="16"
            type="secondary"
          />
        </Box>

        <Box mt="auto">
          <Box className={"c-font-14-20 c-font-color-8"} mb={1}>
            <Trans>Total campaign prize-pool</Trans>
          </Box>

          <Box className={st.items}>
            <QuestLabelItem title={"978"} subTitle={"BTC"} />
            <QuestLabelItem title={"80"} subTitle={"USDT"} />
            <QuestLabelItem title={"40"} subTitle={"ETH"} />
            <QuestLabelItem title={"WL"} />
          </Box>
        </Box>
      </div>
    </Link>
  );
};
