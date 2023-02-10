import { useState, useMemo, useEffect } from "react";
import { useContextSelector } from "use-context-selector";
import { Box } from "@mui/system";
import classnames from "classnames";
import { Trans } from "@lingui/macro";

import { Icon, TimeStatus, Button, Tooltip, Markdown } from "@components";
import { HelperService, LoggerService } from "@services";
import { AppContext } from "@context";
import {
  ETaskStatus,
  ILoyaltyTask,
  ILoyaltyTaskPoints,
  ITaskTrackingData,
} from "@models";
import { loyaltyService } from "@api";

import st from "../tasks.module.css";

type Props = {
  data: ILoyaltyTask;
  type: "primary" | "sequence";
  localTasksData: ILoyaltyTask[];
  localPoints: ILoyaltyTaskPoints;
  projectSoonStatus: boolean;
  projectExpiredStatus: any;
  setLocalTasksData: React.Dispatch<React.SetStateAction<ILoyaltyTask[]>>;
  setLocalPoints: React.Dispatch<React.SetStateAction<ILoyaltyTaskPoints>>;
  getScores: () => Promise<void>;
  trackIsDone: (data: ITaskTrackingData) => void;
};

const icons = {
  active: "medium-nofill",
  done: "loyalty-done",
  expired: "loyalty-ended",
};

//medium
// {
//   "title": "Medium task",
//   "points": 5,
//   "startAt": "2022-09-15T14:47:11.394Z",
//   "endAt": "2022-12-15T14:47:11.394Z",
//   "type": "medium",
//   "link": "https://goolge.com",
//   "description": "Test description"
// }

export const SocialTaskMediumVisitLink = ({
  data,
  type,
  localTasksData,
  localPoints,
  projectSoonStatus,
  projectExpiredStatus,
  setLocalTasksData,
  setLocalPoints,
  getScores,
  trackIsDone,
}: Props) => {
  const accountInfo = useContextSelector(
    AppContext,
    state => state.accountInfo,
  );

  const [isLoaded, setIsLoaded] = useState<boolean>(true);
  const [isExpired, setIsExpired] = useState<boolean>(false);
  const [isDone, setIsDone] = useState<boolean>(false);

  const tooltipStatus = useMemo(() => {
    if (!accountInfo?.connected) {
      return "Log in or sign up to start the task";
    }

    if (projectSoonStatus) {
      return "The project hasn't started yet";
    }

    return "";
  }, [accountInfo, projectSoonStatus]);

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
    if (isDone) {
      return "Visited";
    }

    return "Visit site";
  }, [isDone]);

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

  const isDisabled = useMemo(() => {
    if (tooltipStatus !== "") {
      return true;
    }

    return false;
  }, [tooltipStatus]);

  const handleClick = async () => {
    try {
      setIsLoaded(false);
      const { data: referalData } =
        await loyaltyService.postLoyaltyTaskCompleted(data.id, {});

      if (referalData.success.status) {
        const index = localTasksData.findIndex(
          (task: ILoyaltyTask) => task.id === data.id,
        );
        const item: ILoyaltyTask = localTasksData.splice(index, 1)[0];
        item.status = ETaskStatus.DONE;
        item.body = {
          completedAt: referalData.success.body.completedAt,
        };

        setLocalTasksData([...localTasksData, item]);

        setLocalPoints({
          total: localPoints.total,
          available: localPoints.available,
          earned: localPoints.earned + item.points,
        });

        setIsDone(true);
        getScores();

        trackIsDone({
          taskName: data.title,
          taskPoints: data.points,
          questPointsSum: localPoints.earned,
        });

        return;
      }
    } catch (error) {
      LoggerService.error("Error during referral task response", error);
    } finally {
      setIsLoaded(true);
    }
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

  useEffect(() => {
    setIsDone(data.status === ETaskStatus.DONE);
    setIsExpired(
      data.status === ETaskStatus.EXPIRED || projectExpiredStatus.status,
    );
  }, [data]);

  return (
    <Tooltip value={tooltipStatus} placement="top" followCursor>
      <section
        className={classnames(st.wrapper, st["wrapper-social"], {
          [st.blocked]: tooltipStatus !== "",
          [st.done]: status !== ETaskStatus.ACTIVE,
        })}
      >
        <Box className={classnames(st.left)}>
          <div>
            <div className={classnames(st.score, st["score-social"])}>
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
                href={data.body.link}
                target="_blank"
                loading={!isLoaded}
                disabled={isDisabled}
                onClick={handleClick}
              >
                <div className={classnames(st["button-content"])}>
                  <Icon
                    name={!isDone ? "web" : "check-mark"}
                    size={!isDone ? "16" : "12"}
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

SocialTaskMediumVisitLink.defaultProps = {
  type: "primary",
} as Partial<Props>;
