import { useState, useMemo, useEffect } from "react";
import { useContextSelector } from "use-context-selector";
import classnames from "classnames";
import { Box } from "@mui/system";
import { Trans } from "@lingui/macro";

import { Icon, TimeStatus, Button, Tooltip, Markdown } from "@components";
import { HelperService, LoggerService } from "@services";
import { AppContext } from "@context";
import {
  TStatus,
  ILoyaltyTask,
  ILoyaltyTaskPoints,
  ITaskTrackingData,
} from "@models";
import { loyaltyService } from "@api";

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
  getScores: () => Promise<void>;
  trackIsDone: (data: ITaskTrackingData) => void;
};

const icons = {
  active: "menu-loyalty",
  done: "loyalty-done",
  expired: "loyalty-ended",
};

// partner
// {
//   "title": "Partner task",
//   "points": 50,
//   "startAt": "2022-07-05T10:44:21.693Z",
//   "endAt": "2022-12-21T10:40:21.693Z",
//   "type": "partner",
//   "description": "Complete 2 tasks of our partner",
//   "partnerTask": {
//     "tasksCount": 2,
//     "projectLink": "alphaguilty",
//     "projectId": 6
//   }
// }

export const PartnerTask = ({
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
  const [isError, setIsError] = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<string>("");
  const [activeStatus, setActiveStatus] = useState<number>(1);

  const tooltipStatus = useMemo(() => {
    if (!accountInfo?.connected) {
      return "Log in or sign up to start the task";
    }

    if (projectSoonStatus) {
      return "The project hasn't started yet";
    }

    return "";
  }, [accountInfo, projectSoonStatus]);

  useEffect(() => {
    setIsDone(data.status === "done");
    setIsExpired(data.status === "expired" || projectExpiredStatus.status);

    if (data.status === "done" || data.status === "expired") {
      setActiveStatus(3);
    }
  }, [data]);

  const status: TStatus = useMemo(() => {
    if (isDone) {
      return "done";
    }

    if (isExpired) {
      return "expired";
    }

    return "active";
  }, [isDone, isExpired]);

  const progress = useMemo(() => {
    const steps = [
      {
        id: 1,
        name: "Go to project",
        title: "Perform -",
        status: activeStatus === 1 ? "active" : activeStatus > 1 ? "done" : "",
      },
      {
        id: 2,
        name: "Confirm",
        title: "Confirm",
        status: activeStatus === 2 ? "active" : activeStatus > 2 ? "done" : "",
      },
    ];

    return steps;
  }, [activeStatus]);

  const buttonName = useMemo(() => {
    return progress[activeStatus - 1]?.name || "Done";
  }, [activeStatus]);

  const showTimer = useMemo(() => {
    if (data.status === "done") {
      return false;
    }

    if (data.status === "expired") {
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

    if (!isLoaded) {
      return true;
    }

    return false;
  }, [isLoaded, tooltipStatus]);

  const confirmFlow = async () => {
    try {
      setIsLoaded(false);
      const { data: socialData } =
        await loyaltyService.postLoyaltyTaskCompleted(data.id, {});

      if (socialData.success.status) {
        const index = localTasksData.findIndex(
          (task: ILoyaltyTask) => task.id === data.id,
        );
        const item: ILoyaltyTask = localTasksData.splice(index, 1)[0];
        item.status = "done";
        item.body = {
          ...item.body,
          completedAt: socialData.success.body.completedAt,
        };

        setLocalTasksData([...localTasksData, item]);

        setLocalPoints({
          total: localPoints.total,
          available: localPoints.available,
          earned: localPoints.earned + item.points,
        });

        setActiveStatus(4);
        setIsDone(true);
        getScores();

        trackIsDone({
          taskName: data.title,
          taskPoints: data.points,
          questPointsSum: localPoints.earned,
        });

        return;
      }

      setIsError(true);
      setErrorMessage(
        "You have completed not enough tasks in the partner’s project",
      );
      setActiveStatus(1);
    } catch (error: any) {
      LoggerService.error("Error during referral task response", error);
    } finally {
      setIsLoaded(true);
    }
  };

  const goToProject = () => {
    window.open(`/quest/${data.body.partnerProjectLink}`);

    setActiveStatus(2);
  };

  const handleClick = () => {
    setIsError(false);
    setErrorMessage("");

    if (buttonName === "Go to project") {
      goToProject();

      return;
    }

    confirmFlow();
  };

  const handleTaskExpired = () => {
    const index = localTasksData.findIndex(
      (task: ILoyaltyTask) => task.id === data.id,
    );
    const item: ILoyaltyTask = localTasksData.splice(index, 1)[0];
    item.status = "expired";

    setLocalTasksData([...localTasksData, item]);

    setLocalPoints({
      total: localPoints.total - item.points,
      available: localPoints.available,
      earned: localPoints.earned,
    });

    setIsExpired(true);
    setActiveStatus(4);
  };

  return (
    <>
      <Tooltip value={tooltipStatus} placement="top" followCursor>
        <section
          className={classnames(st.wrapper, st["wrapper-partner"], {
            [st.blocked]: tooltipStatus !== "",
            [st.done]: status !== "active",
          })}
        >
          {isError && (
            <div className={st.error}>
              <Icon name="allarm" size="16" />

              <Box component="p" className="c-font-10-16 c-font-color" ml={0.5}>
                {errorMessage}
              </Box>
            </div>
          )}

          <Box className={classnames(st.left)}>
            <div>
              <div className={classnames(st.score, st["score-partner"])}>
                <div className={st["icon-wrapper"]}>
                  <Icon name={icons[status]} size="24" />
                </div>

                {status === "active" && (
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

                {(status === "done" || status === "expired") && (
                  <Box
                    className="c-font-20-22 c-sm-font-24-29 c-fw-500 c-font-color"
                    component="p"
                    ml={1}
                  >
                    {status === "done" ? "DONE!" : "EXPIRED"}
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
                      done={status === "done"}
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

                {(status === "done" || status === "expired") && (
                  <Box
                    className="c-font-12-14 c-sm-font-14-16 c-fw-500 c-font-color"
                    mt={1}
                    component="p"
                  >
                    <Trans>Earned</Trans>{" "}
                    {status === "done"
                      ? HelperService.addNumberSeparator(data.points)
                      : 0}
                    pnt
                  </Box>
                )}
              </Box>
            </div>
          </Box>

          <section className={st.content}>
            <Box component="ul" className={st.steps} mb={{ xs: 0.5, md: 0 }}>
              {progress.map(step => (
                <li
                  className={classnames(
                    st.step,
                    { [st["step-active"]]: step.status === "active" },
                    "c-font-10-13",
                  )}
                  style={{
                    color:
                      step.status === "done"
                        ? "var(--tasks-partner-text-color)"
                        : "",
                  }}
                  key={step.id}
                >
                  {step.title}
                </li>
              ))}
            </Box>

            <div className={st["social-content"]}>
              <Box
                className="c-font-color"
                mr={{ md: 2 }}
                mb={{ xs: status === "active" ? 1.5 : 0 }}
              >
                <p className="c-font-24-29 c-fw-500">{data.title}</p>

                {data.body.description && (
                  <Markdown>
                    {HelperService.parseMd(data.body.description)}
                  </Markdown>
                )}
              </Box>

              {status === "active" && (
                <Button
                  className={st.button}
                  style="task"
                  size="task"
                  type="button"
                  loading={!isLoaded}
                  disabled={isDisabled}
                  onClick={handleClick}
                >
                  {buttonName}
                </Button>
              )}
            </div>
          </section>
        </section>
      </Tooltip>
    </>
  );
};

PartnerTask.defaultProps = {
  type: "primary",
} as Partial<Props>;
