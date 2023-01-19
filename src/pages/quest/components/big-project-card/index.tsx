import { useMemo } from "react";
import { Link } from "react-router-dom";
import { isMobile } from "react-device-detect";
import { Box } from "@mui/material";
import classnames from "classnames";
import { Trans } from "@lingui/macro";

import { Image, LabelsGroup, Score, TimeStatus } from "@components";
import { ILoyaltyProject } from "@models";
import { HelperService } from "@services";

import st from "./big-project-card.module.css";

type Props = {
  data: ILoyaltyProject;
  changeStatus?: boolean;
  setChangeStatus?: React.Dispatch<React.SetStateAction<boolean>>;
};

export const BigProjectCard = ({
  data,
  changeStatus,
  setChangeStatus,
}: Props) => {
  const earnedTokens = useMemo(() => {
    return data.points.earned;
  }, [data]);

  return (
    <Link to={`/quest/${data.linkTitle}`} className={st.wrapper}>
      <div className={st.image}>
        <Image src={data.previewImage} alt={data.projectName} size="55" />
      </div>

      <div className={st.content}>
        <Box className={st.head} mb={2.5}>
          {data.tasks && <Score label="Tasks" goal={data.tasks.total} />}

          <TimeStatus
            dateStart={data.startAt}
            dateEnd={data.endAt}
            onComplete={() => {
              if (setChangeStatus) {
                setChangeStatus(!changeStatus);
              }
            }}
          />
        </Box>

        {data.projectName && (
          <Box
            component="p"
            className={classnames(
              st.title,
              "c-font-20-28 c-font-color c-fw-500",
            )}
            mb={1.5}
          >
            {data.projectName}
          </Box>
        )}

        {data.taskTypes.length > 0 && (
          <Box mb={2}>
            <LabelsGroup
              labels={data.taskTypes}
              type={isMobile ? "slice" : "basic"}
            />
          </Box>
        )}

        <Box mt="auto" className={st["info-item"]}>
          <p className="c-font-14-18 c-font-color-2">
            <Trans>Earned Points:</Trans>
          </p>

          <div className={st["info-decor"]} />

          <p className="c-font-28-34 c-font-color c-fw-500 c-nowrap c-text-right">
            {HelperService.addNumberSeparator(earnedTokens)}
          </p>
        </Box>
      </div>
    </Link>
  );
};
