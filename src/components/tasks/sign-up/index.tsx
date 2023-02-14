import { FC, useState, useMemo, useEffect } from "react";
import { useContextSelector } from "use-context-selector";
import classnames from "classnames";
import { Box } from "@mui/system";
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

import { Popup } from "./components/popup";

import st from "../tasks.module.css";

type SignUpTaskProps = {
  data: any;
  type?: "primary" | "sequence";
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

// signUp
// {
//   "title": "To get rewards",
//   "points": 50,
//   "startAt": null,
//   "endAt": null,
//   "type": "signUp"
//   "description": "Climb the quest scoreboard by earning points, complete tasks to get points, the higher place - the bigger reward. Create account to get your first points.",
//   "isOnboardingTask":	true
// }

export const SignUpTask: FC<SignUpTaskProps> = ({
  data,
  type = "primary",
  localTasksData,
  localPoints,
  projectSoonStatus,
  projectExpiredStatus,
  setLocalTasksData,
  setLocalPoints,
  getScores,
  trackIsDone,
}) => {
  const accountInfo = useContextSelector(
    AppContext,
    state => state.accountInfo,
  );

  const [isPopupOpened, setIsPopupOpened] = useState<boolean>(false);
  const [isLoaded, setIsLoaded] = useState<boolean>(true);
  const [isExpired, setIsExpired] = useState<boolean>(false);
  const [isDone, setIsDone] = useState<boolean>(false);
  const [isError, setIsError] = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<string>("");
  const [activeStatus, setActiveStatus] = useState<number>(1);

  const tooltipStatus = useMemo(() => {
    if (projectSoonStatus) {
      return "The project hasn't started yet";
    }

    return "";
  }, [projectSoonStatus]);

  useEffect(() => {
    setIsDone(data.status === ETaskStatus.DONE);
    setIsExpired(
      data.status === ETaskStatus.EXPIRED || projectExpiredStatus.status,
    );

    if (!accountInfo?.connected && data.status !== ETaskStatus.DONE) {
      setActiveStatus(1);

      return;
    }

    if (accountInfo?.connected && data.status !== ETaskStatus.DONE) {
      setActiveStatus(2);

      return;
    }

    if (
      data.status === ETaskStatus.DONE ||
      data.status === ETaskStatus.EXPIRED
    ) {
      setActiveStatus(3);
    }
  }, [accountInfo, data]);

  const status: ETaskStatus = useMemo(() => {
    if (isDone) {
      return ETaskStatus.DONE;
    }

    if (isExpired) {
      return ETaskStatus.EXPIRED;
    }

    return ETaskStatus.ACTIVE;
  }, [isDone, isExpired]);

  const progress = useMemo(() => {
    const steps = [
      {
        id: 1,
        name: "Start",
        title: "Start -",
        status:
          activeStatus === 1
            ? ETaskStatus.ACTIVE
            : activeStatus > 1
            ? ETaskStatus.DONE
            : "",
      },
      {
        id: 2,
        name: "Complete",
        title: "Complete",
        status:
          activeStatus === 2
            ? ETaskStatus.ACTIVE
            : activeStatus > 2
            ? ETaskStatus.DONE
            : "",
      },
    ];

    return steps;
  }, [activeStatus]);

  const buttonName = useMemo(() => {
    return progress[activeStatus - 1]?.name || ETaskStatus.DONE;
  }, [activeStatus]);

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
        item.status = ETaskStatus.DONE;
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
      setIsPopupOpened(false);
    }
  };

  const handleClick = () => {
    setIsError(false);
    setErrorMessage("");

    if (buttonName === "Start" || buttonName === "Complete") {
      setIsPopupOpened(true);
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
    setActiveStatus(4);
  };

  return (
    <>
      <Tooltip value={tooltipStatus} placement="top" followCursor>
        <section
          className={classnames(st.wrapper, st["wrapper-partner"], {
            [st.blocked]: tooltipStatus !== "",
            [st.done]: status !== ETaskStatus.ACTIVE,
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
            <Box component="ul" className={st.steps} mb={{ xs: 0.5, md: 0 }}>
              {progress.map(step => (
                <li
                  className={classnames(
                    st.step,
                    { [st["step-active"]]: step.status === ETaskStatus.ACTIVE },
                    "c-font-10-13",
                  )}
                  style={{
                    color:
                      step.status === ETaskStatus.DONE
                        ? "var(--tasks-partner-text-color)"
                        : "",
                  }}
                  key={step.id}
                >
                  {step.title}
                </li>
              ))}
            </Box>

            <Popup
              isPopupOpened={isPopupOpened}
              signUpTask={data}
              isLoaded={isLoaded}
              setIsPopupOpened={setIsPopupOpened}
              confirmFlow={confirmFlow}
            />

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
