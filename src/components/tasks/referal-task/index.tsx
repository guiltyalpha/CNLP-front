import { useState, useMemo, useEffect } from "react";
import { useContextSelector } from "use-context-selector";
import { Box } from "@mui/system";
import classnames from "classnames";
import { Trans } from "@lingui/macro";

import { Icon, TimeStatus, Button, Tooltip, Markdown } from "@components";
import { HelperService } from "@services";
import { AppContext } from "@context";
import { ETaskStatus, ILoyaltyTask, ILoyaltyTaskPoints } from "@models";

import st from "../tasks.module.css";

type Props = {
  data: any;
  type: "primary" | "sequence";
  localTasksData: ILoyaltyTask[];
  localPoints: ILoyaltyTaskPoints;
  projectSoonStatus: boolean;
  projectExpiredStatus: any;
  setLocalTasksData: React.Dispatch<React.SetStateAction<ILoyaltyTask[]>>;
  setLocalPoints: React.Dispatch<React.SetStateAction<ILoyaltyTaskPoints>>;
};

const icons = {
  active: "loyalty-referal",
  done: "loyalty-done",
  expired: "loyalty-ended",
};

//referal-task
// {
//   "title": "Referal task",
//   "points": 10,
//   "startAt": "2022-09-15T14:47:11.394Z",
//   "endAt": "2022-12-15T14:47:11.394Z",
//   "type": "visitLink",
//   "link": "https://goolge.com"
// }

export const ReferalTask = ({
  data,
  type,
  localTasksData,
  localPoints,
  projectSoonStatus,
  projectExpiredStatus,
  setLocalTasksData,
  setLocalPoints,
}: Props) => {
  const accountInfo = useContextSelector(
    AppContext,
    state => state.accountInfo,
  );

  const [isExpired, setIsExpired] = useState<boolean>(false);
  const [isDone, setIsDone] = useState<boolean>(false);
  const [isPreDone, setIsPreDone] = useState<boolean>(false);

  const tooltipStatus = useMemo(() => {
    if (!accountInfo?.connected) {
      return "Login via Wallet to start task";
    }

    if (projectSoonStatus) {
      return "The project hasn't started yet";
    }

    return "";
  }, [accountInfo, projectSoonStatus]);

  const showTimer = useMemo(() => {
    if (data.status === ETaskStatus.DONE) {
      return false;
    }

    if (data.status === ETaskStatus.EXPIRED) {
      return false;
    }

    if (projectSoonStatus) {
      return true;
    }

    if (projectExpiredStatus.status) {
      return true;
    }

    if (data.startAt && data.endAt) {
      return true;
    }

    if (data.startAt === null && data.endAt === null && data.body.completedAt) {
      return true;
    }

    return false;
  }, [projectSoonStatus, projectExpiredStatus.status, data]);

  useEffect(() => {
    setIsDone(data.status === ETaskStatus.DONE);
    setIsExpired(
      data.status === ETaskStatus.EXPIRED || projectExpiredStatus.status,
    );
  }, [data]);

  const status: ETaskStatus = useMemo(() => {
    if (isDone) {
      return ETaskStatus.DONE;
    }

    if (isExpired) {
      return ETaskStatus.EXPIRED;
    }

    return ETaskStatus.ACTIVE;
  }, [isDone, isExpired]);

  const buttonName = useMemo(() => {
    if (isPreDone) {
      return "Copied";
    }

    return "Copy link";
  }, [isPreDone]);

  const isDisabled = useMemo(() => {
    if (tooltipStatus !== "") {
      return true;
    }

    return false;
  }, [tooltipStatus]);

  const handleClick = () => {
    navigator.clipboard.writeText(data.body.redirectLink);

    setIsPreDone(true);

    setTimeout(() => {
      setIsPreDone(false);
    }, 5000);
  };

  const handleTaskExpired = () => {
    const index = localTasksData.findIndex(
      (task: ILoyaltyTask) => task.id === data.id,
    );
    const item: ILoyaltyTask = localTasksData.splice(index, 1)[0];
    item.status = ETaskStatus.EXPIRED;

    setLocalTasksData([...localTasksData, item]);

    setLocalPoints({
      total: localPoints.total - item.points,
      available: localPoints.available,
      earned: localPoints.earned,
    });

    setIsExpired(true);
  };

  return (
    <Tooltip value={tooltipStatus} placement="top" followCursor>
      <section
        className={classnames(st.wrapper, st["wrapper-referal"], {
          [st.blocked]: tooltipStatus !== "",
          [st.done]: status !== ETaskStatus.ACTIVE,
        })}
      >
        <Box className={classnames(st.left)}>
          <div>
            <div className={classnames(st.score, st["score-referal"])}>
              <div className={st["icon-wrapper"]}>
                <Icon name={icons[status]} size="24" />
              </div>

              {status === ETaskStatus.ACTIVE && (
                <Box
                  component="p"
                  className={classnames(
                    st.point,
                    "c-font-20-22 c-sm-font-24-29 c-fw-500 c-font-color",
                  )}
                  ml={1}
                >
                  {HelperService.addNumberSeparator(data.points)}
                  <span className="c-font-14-16 c-fw-500 c-font-color">
                    pnt
                  </span>
                </Box>
              )}

              {(status === ETaskStatus.DONE ||
                status === ETaskStatus.EXPIRED) && (
                <Box
                  className="c-font-20-22 c-sm-font-24-29 c-fw-500 c-font-color"
                  component="p"
                  ml={1}
                >
                  {status === ETaskStatus.DONE ? "DONE!" : "EXPIRED"}
                </Box>
              )}
            </div>

            <Box mt={{ xs: 0, md: 1 }}>
              {showTimer && (
                <div className={st.timer}>
                  <TimeStatus
                    soonStatus={projectSoonStatus}
                    expiredStatus={projectExpiredStatus}
                    dateCompleted={data.body.completedAt}
                    dateStart={data.startAt}
                    dateEnd={data.endAt}
                    done={status === ETaskStatus.DONE}
                    color="var(--text-color-2)"
                    colorfull={true}
                    expiredDate={true}
                    format="MMMM dd"
                    onComplete={() => {
                      handleTaskExpired();
                    }}
                  />
                </div>
              )}

              {(status === ETaskStatus.DONE ||
                status === ETaskStatus.EXPIRED) && (
                <Box
                  className="c-font-12-14 c-sm-font-14-16 c-fw-500 c-font-color"
                  mt={1}
                  component="p"
                >
                  <Trans>Earned</Trans>{" "}
                  {status === ETaskStatus.DONE
                    ? HelperService.addNumberSeparator(data.points)
                    : 0}
                  pnt
                </Box>
              )}
            </Box>
          </div>
        </Box>

        <section className={st.content}>
          <div className={st["social-content"]}>
            <Box
              className="c-font-color"
              mr={{ md: 2 }}
              mb={{ xs: status === ETaskStatus.ACTIVE ? 1.5 : 0 }}
            >
              <p className="c-font-24-29 c-fw-500">{data.title}</p>

              {data.body.description && (
                <Markdown>
                  {HelperService.parseMd(data.body.description)}
                </Markdown>
              )}
            </Box>

            {status === ETaskStatus.ACTIVE && (
              <Button
                className={st.button}
                style="task"
                size="task"
                type="button"
                loading={false}
                disabled={isDisabled}
                onClick={handleClick}
              >
                <div className={classnames(st["button-content"])}>
                  <Icon
                    name={!isPreDone ? "link" : "check-mark"}
                    size={!isPreDone ? "16" : "12"}
                  />

                  <Box component="span" ml={1}>
                    {buttonName}
                  </Box>
                </div>
              </Button>
            )}
          </div>
        </section>
      </section>
    </Tooltip>
  );
};

ReferalTask.defaultProps = {
  type: "primary",
} as Partial<Props>;
