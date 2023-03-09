import { useState, useMemo, useEffect } from "react";
import { useContextSelector } from "use-context-selector";
import classnames from "classnames";
import { Box } from "@mui/system";
import { t, Trans } from "@lingui/macro";

import {
  Icon,
  TimeStatus,
  Button,
  Tooltip,
  Markdown,
  TwitterLogin,
} from "@components";
import { HelperService, LoggerService } from "@services";
import { AppContext } from "@context";
import {
  ETaskStatus,
  ILoyaltyTask,
  TSocialDataType,
  ITaskTrackingData,
} from "@models";
import { loyaltyService, authService } from "@api";

import st from "../tasks.module.css";

type Props = {
  data: any;
  type: "primary" | "sequence";
  localTasksData: ILoyaltyTask[];
  localPoints: number;
  projectSoonStatus: boolean;
  projectExpiredStatus: any;
  setLocalTasksData: React.Dispatch<React.SetStateAction<ILoyaltyTask[]>>;
  setLocalPoints: React.Dispatch<React.SetStateAction<number>>;
  getScores: () => Promise<void>;
  trackIsDone: (data: ITaskTrackingData) => void;
};

const icons = {
  active: "loyalty-twitter",
  done: "loyalty-done",
  expired: "loyalty-ended",
};

//mentionTwitter
// {
//   "title": "Mention Twitter",
//   "points": 5,
//   "startAt": "2022-07-05T10:44:21.693Z",
//   "endAt": "2022-12-15T10:40:21.693Z",
//   "type": "mentionTwitter",
//   "mentionUserName": "elonmusk"
// }

export const SocialTaskTwitterMention = ({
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
  const isSocialAuthLoaded = useContextSelector(
    AppContext,
    state => state.isSocialAuthLoaded,
  );
  const setIsSocialAuthLoaded = useContextSelector(
    AppContext,
    state => state.setIsSocialAuthLoaded,
  );
  const setAccountInfo = useContextSelector(
    AppContext,
    state => state.setAccountInfo,
  );
  const setIsRestrictionForCreationPopupOpen = useContextSelector(
    AppContext,
    state => state.setIsRestrictionForCreationPopupOpen,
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
        name: t({ id: "Connect", message: "Connect" }),
        title: t({ id: "Connect -", message: "Connect -" }),
        status:
          activeStatus === 1
            ? ETaskStatus.ACTIVE
            : activeStatus > 1
            ? ETaskStatus.DONE
            : "",
      },
      {
        id: 2,
        name: t({ id: "Mention", message: "Mention" }),
        title: t({ id: "Mention -", message: "Mention -" }),
        status:
          activeStatus === 2
            ? ETaskStatus.ACTIVE
            : activeStatus > 2
            ? ETaskStatus.DONE
            : "",
      },
      {
        id: 3,
        name: t({ id: "Confirm", message: "Confirm" }),
        title: t({ id: "Confirm t", message: "Confirm" }),
        status:
          activeStatus === 3
            ? ETaskStatus.ACTIVE
            : activeStatus > 3
            ? ETaskStatus.DONE
            : "",
      },
    ];

    return steps;
  }, [activeStatus]);

  const buttonName = useMemo(() => {
    return (
      progress[activeStatus - 1]?.name || t({ id: "Done", message: "Done" })
    );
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

  const handleConnectAccount = async (data: TSocialDataType) => {
    if (
      !setAccountInfo ||
      !accountInfo ||
      !setIsSocialAuthLoaded ||
      data.error
    ) {
      if (setIsSocialAuthLoaded) {
        setIsSocialAuthLoaded(true);
      }

      return;
    }

    try {
      const { data: res } = await authService.twitterToken(data);

      setAccountInfo({
        ...accountInfo,
        connectedAccounts: {
          ...accountInfo.connectedAccounts,
          twitter: res.username,
        },
      });
    } catch (error: any) {
      handleError(error);
    } finally {
      setIsSocialAuthLoaded(true);
    }
  };

  const handleClick = () => {
    setIsError(false);
    setErrorMessage("");

    if (buttonName === t({ id: "Mention", message: "Mention" })) {
      mentionTwitter();

      return;
    }

    confirmFlow();
  };

  const handleError = (error: any) => {
    const { response } = error;

    if (response.status === 400) {
      setIsError(true);
      setErrorMessage("Twitter task not completed");
      setActiveStatus(2);

      return;
    }

    if (response.status === 409 && setIsRestrictionForCreationPopupOpen) {
      const { username } = response.data;

      setIsRestrictionForCreationPopupOpen({
        open: true,
        type: "twitter",
        username: username,
      });

      return;
    }

    LoggerService.error("Error during social task - 'twitter mention'", error);
  };

  const mentionTwitter = () => {
    window.open(
      `https://twitter.com/intent/tweet?text=@${data.body.mentionUserName}`,
      "_blank",
    );
    setActiveStatus(3);
  };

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

        setLocalPoints(localPoints + item.points);

        setActiveStatus(4);
        setIsDone(true);
        getScores();

        trackIsDone({
          taskName: data.title,
          taskPoints: data.points,
          questPointsSum: localPoints + item.points,
        });

        return;
      }

      handleError({ response: { status: 400 } });
    } catch (error: any) {
      handleError(error);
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

    setIsExpired(true);
    setActiveStatus(4);
  };

  useEffect(() => {
    setIsDone(data.status === ETaskStatus.DONE);
    setIsExpired(
      data.status === ETaskStatus.EXPIRED || projectExpiredStatus.status,
    );

    if (
      data.status === ETaskStatus.DONE ||
      data.status === ETaskStatus.EXPIRED
    ) {
      setActiveStatus(4);
    } else {
      setActiveStatus(accountInfo?.connectedAccounts.twitter ? 2 : 1);
    }
  }, [data]);

  return (
    <>
      <Tooltip value={tooltipStatus} placement="top" followCursor>
        <section
          className={classnames(st.wrapper, st["wrapper-social"], {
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
                      <Trans>pnt</Trans>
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
                    <Trans>pnt</Trans>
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
                        ? "var(--tasks-social-text-color)"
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
                mb={{ xs: status === ETaskStatus.ACTIVE ? 1.5 : 0 }}
              >
                <p className="c-font-24-29 c-fw-500">{data.title}</p>

                {data.body.description && (
                  <Markdown>
                    {HelperService.parseMd(data.body.description)}
                  </Markdown>
                )}
              </Box>

              {accountInfo?.connectedAccounts.twitter &&
                status === ETaskStatus.ACTIVE && (
                  <Button
                    className={st.button}
                    style="task"
                    size="task"
                    type="button"
                    loading={!isLoaded}
                    disabled={isDisabled}
                    onClick={handleClick}
                  >
                    <div
                      className={classnames(st["button-content"], st.twitter)}
                    >
                      <Icon name="twitter" size="16" />

                      <Box component="span" ml={1}>
                        {buttonName}
                      </Box>
                    </div>
                  </Button>
                )}

              {!accountInfo?.connectedAccounts.twitter &&
                status === ETaskStatus.ACTIVE && (
                  <TwitterLogin
                    className={classnames(st["button-content"], st.discord)}
                    text={t({ id: "Connect", message: "Connect" })}
                    handleData={(data: TSocialDataType) => {
                      handleConnectAccount(data);
                    }}
                    iconSize="16"
                    isSocialLoaded={isLoaded && isSocialAuthLoaded}
                    clickInitFn={() => {
                      if (!setIsSocialAuthLoaded) {
                        return;
                      }

                      setIsSocialAuthLoaded(false);
                    }}
                  />
                )}
            </div>
          </section>
        </section>
      </Tooltip>
    </>
  );
};

SocialTaskTwitterMention.defaultProps = {
  type: "primary",
} as Partial<Props>;
