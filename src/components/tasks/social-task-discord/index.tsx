import { useState, useMemo, useEffect, useRef } from "react";
import { useContextSelector } from "use-context-selector";
import { browserName } from "react-device-detect";
import classnames from "classnames";
import { Box } from "@mui/system";

import { Icon, TimeStatus, Button, Tooltip } from "@components";
import { HelperService, LoggerService } from "@services";
import { AppContext, ApiContext } from "@context";
import { TStatus, ILoyaltyTask, ILoyaltyTaskPoints } from "@models";

import st from "../tasks.module.css";

type Props = {
  data: any
  localTasksData: ILoyaltyTask[]
  localPoints: ILoyaltyTaskPoints
  projectSoonStatus: boolean
  projectExpiredStatus: any
  setLocalTasksData: React.Dispatch<React.SetStateAction<ILoyaltyTask[]>>
  setLocalPoints: React.Dispatch<React.SetStateAction<ILoyaltyTaskPoints>>
}

const icons = {
  active: "loyalty-discord",
  done: "loyalty-done",
  expired: "loyalty-ended",
};

//joinDiscord
// {
//   "title": "Join discord",
//   "points": 500,
//   "startAt": "2022-07-05T10:44:21.693Z",
//   "endAt": "2022-09-21T10:40:21.693Z",
//   "type": "joinDiscord",
//   "serverId": "1234903157580296192"
//   "inviteLink": "1234903157580296192"
// }

//roleDiscord
// {
//   "title": "Role discord",
//   "points": 500,
//   "startAt": "2022-07-05T10:44:21.693Z",
//   "endAt": "2022-09-21T10:40:21.693Z",
//   "type": "roleDiscord",
//   "serverId":	"1011642101152362586",
//   "roleId":	"1021684915760287784",
//   "roleName":	"LVL10",
//   "description":	"Check if you have 10lvl",
// }

export const SocialTaskDiscord = ({
  data,
  localTasksData,
  localPoints,
  projectSoonStatus,
  projectExpiredStatus,
  setLocalTasksData,
  setLocalPoints,
}: Props) => {
  const postLoyaltyTaskCompleted = useContextSelector(ApiContext, state => state.postLoyaltyTaskCompleted);
  const discordLogin = useContextSelector(ApiContext, state => state.discordLogin);
  const discordToken = useContextSelector(ApiContext, state => state.discordToken);

  const isWalletConnected = useContextSelector(AppContext, state => state.isWalletConnected);

  const isTaskLoginClick = useRef<boolean>(false);
  const [isLoaded, setIsLoaded] = useState<boolean>(true);
  const [isExpired, setIsExpired] = useState<boolean>(false);
  const [isDone, setIsDone] = useState<boolean>(false);
  const [isError, setIsError] = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<string>("");
  const [activeStatus, setActiveStatus] = useState<number>(1);

  const tooltipStatus = useMemo (() => {
    if(!isWalletConnected) {
      return "Login via Wallet to start task";
    }

    if(projectSoonStatus) {
      return "The project hasn't started yet";
    }

    return "";
  }, [isWalletConnected, projectSoonStatus]);

  useEffect(() => {
    setIsDone(data.status === "done");
    setIsExpired(data.status === "expired" || projectExpiredStatus.status);

    if(data.status === "done" || data.status === "expired") {
      setActiveStatus(4);
    } else {
      if(data.type === "joinDiscord") {
        setActiveStatus(localStorage.getItem("discordCode") ? 2 : 1);
      }

      if(data.type === "roleDiscord") {
        setActiveStatus(localStorage.getItem("discordCode") ? 3 : 1);
      }
    }
  }, [data]);

  const status: TStatus = useMemo(() => {
    if(isDone) {
      return "done";
    }

    if(isExpired) {
      return "expired";
    }

    return "active";
  }, [isDone, isExpired]);

  const progress = useMemo(() => {
    const btnTypes: any = {
      joinDiscord: {
        name: "Join",
        title: "Join -",
      },
      roleDiscord: {
        name: "Role",
        title: "Role -",
      }
    };

    const steps = [
      {
        id: 1,
        name: "Connect",
        title: "Connect -",
        status: activeStatus === 1 ? "active" : activeStatus > 1 ? "done" : "",
        hide: false
      },
      {
        id: 2,
        name: btnTypes[data.type].name,
        title: btnTypes[data.type].title,
        status: activeStatus === 2 ? "active" : activeStatus > 2 ? "done" : "",
        hide: data.type === "roleDiscord"
      },
      {
        id: 3,
        name: "Confirm",
        title: "Confirm",
        status: activeStatus === 3 ? "active" : activeStatus > 3 ? "done" : "",
        hide: false
      },
    ];

    return steps;
  }, [activeStatus]);

  const buttonName = useMemo(() => {
    return progress[activeStatus - 1]?.name || "Done";
  }, [activeStatus]);

  const isDisabled = useMemo(() => {
    if(tooltipStatus !== "") {
      return true;
    }

    if(!isLoaded) {
      return true;
    }

    return false;
  }, [isLoaded, tooltipStatus]);

  const handleError = (error: any) => {
    const { response } = error;

    if(response.status === 420) {
      setIsError(true);
      setErrorMessage("Authorization error");
      localStorage.removeItem("discordCode");
      const event = new StorageEvent("storage", {
        key: "discordCode",
        newValue: null
      });
      window.dispatchEvent( event );
      setActiveStatus(1);
    }

    if(response.status === 400) {
      setIsError(true);
      setErrorMessage("Discord task not completed");
      setActiveStatus(2);

      if(data.type === "joinDiscord") {
        setActiveStatus(2);
      }

      if(data.type === "roleDiscord") {
        setActiveStatus(3);
      }
    }
  };

  const loginDiscord = async () => {
    if(!discordLogin) {
      return;
    }

    try {
      const win = window.open();

      const { data } = await discordLogin();

      isTaskLoginClick.current = true;

      if(win) {
        win.location = data.authorizationUrl;
      }

      // if(browserName === "Safari" || browserName === "Mobile Safari") {
      // console.log("b: ", browserName);

      // const a = document.createElement("a");
      // a.href = data.authorizationUrl;
      // a.target = "_blank";

      // a.click();
      // a.remove();

      return;
      // }

      window.open(data.authorizationUrl, "discord-auth", "height=700,width=500");
    } catch (error) {
      LoggerService.error("Error during referral task response", error);
    }
  };

  const tokenDiscord = async(code: string) => {
    if(!discordToken) {
      return;
    }

    try {
      await discordToken(code);

      isTaskLoginClick.current = false;

      localStorage.setItem("discordCode", "true");

      const event = new StorageEvent("storage", {
        key: "discordCode",
        newValue: "true"
      });

      window.dispatchEvent( event );
    } catch (error) {
      LoggerService.error("Error during referral task response", error);
    }
  };

  const handleStorageChange = (e: any) => {
    if(e.key !== "discordCode") {
      return;
    }

    const { newValue: code } = e;

    if(code === null) {
      setActiveStatus(1);

      return;
    }

    if(code && code !== "true" && isTaskLoginClick.current) {
      tokenDiscord(code);

      return;
    }

    if(code && code === "true" && data.status === "active") {
      if(data.type === "joinDiscord") {
        setActiveStatus(2);
      }

      if(data.type === "roleDiscord") {
        setActiveStatus(3);
      }
    }
  };

  const joinDiscord = () => {
    window.open(data.body.inviteLink, "_blank");
    setActiveStatus(3);
  };

  const confirmFlow = async () => {
    if(!postLoyaltyTaskCompleted) {
      return;
    }

    try {
      setIsLoaded(false);
      const { data: socialData } = await postLoyaltyTaskCompleted(data.id, {});

      if(socialData.success.status) {
        const index = localTasksData.findIndex((task: ILoyaltyTask) => task.id === data.id);
        const item: ILoyaltyTask = localTasksData.splice(index, 1)[0];
        item.status = "done";
        item.body = {
          ...item.body,
          completedAt: socialData.success.body.completedAt,
        };

        setLocalTasksData([
          ...localTasksData,
          item
        ]);

        setLocalPoints(
          {
            total: localPoints.total,
            available: localPoints.available,
            earned: localPoints.earned + item.points
          }
        );

        setActiveStatus(4);
        setIsDone(true);

        return;
      }

      handleError({ response: { status: 400 } });
    } catch (error: any) {
      handleError(error);
      LoggerService.error("Error during referral task response", error);
    } finally {
      setIsLoaded(true);
    }
  };

  const handleClick = () => {
    setIsError(false);
    setErrorMessage("");

    if(buttonName === "Connect") {
      loginDiscord();

      return;
    }

    if(buttonName === "Join") {
      joinDiscord();

      return;
    }

    confirmFlow();
  };

  const handleTaskExpired = () => {
    const index = localTasksData.findIndex((task: ILoyaltyTask) => task.id === data.id);
    const item: ILoyaltyTask = localTasksData.splice(index, 1)[0];
    item.status = "expired";

    setLocalTasksData([
      ...localTasksData,
      item
    ]);

    setLocalPoints(
      {
        total: localPoints.total - item.points,
        available: localPoints.available,
        earned: localPoints.earned
      }
    );

    setIsExpired(true);
    setActiveStatus(4);
  };

  useEffect(() => {
    window.addEventListener("storage", handleStorageChange);

    return () => {
      window.removeEventListener("storage", handleStorageChange);
    };
  }, []);

  return (
    <>
      <Tooltip
        value={ tooltipStatus }
        placement="top"
        followCursor
      >
        <section className={ classnames(st.wrapper, st["wrapper-social-discord"], { [st.blocked]: tooltipStatus !== "", [st.done]: status !== "active" }) }>
          { isError && (
            <div className={ st.error }>
              <Icon name="allarm" size="16" />

              <Box
                component="p"
                className="c-font-10-16 c-font-color"
                ml={ .5 }
              >{ errorMessage }</Box>
            </div>
          ) }

          <Box
            className={ classnames( st.left ) }
            mb={ { xs: 2, md: 0 } }
          >
            <div className={ classnames( st.score, st["score-social-discord"] ) }>
              <Icon
                name={ icons[status] }
                size="64"
              />

              { status === "active" && (
                <p className={ classnames( st.point, "c-font-20-22 c-sm-font-24-29 c-fw-500 c-font-color") }>{ HelperService.addNumberSeparator(data.points) }<span className="c-font-14-16 c-fw-500 c-font-color">pnts</span></p>
              ) }

              { (status === "done" || status === "expired") && (
                <div className={ classnames( st.point) }>
                  <p className="c-font-20-22 c-sm-font-24-29 c-fw-500 c-font-color">{ status === "done" ? "DONE!" : "EXPIRED" }</p>
                  <p className="c-font-12-14 c-sm-font-14-16 c-fw-500 c-font-color">{ status === "done" ? "earned " : "" }{ HelperService.addNumberSeparator(data.points) }</p>
                  <p className="c-font-12-14 c-sm-font-14-16 c-fw-500 c-font-color">pnts</p>
                </div>
              ) }
            </div>
          </Box>

          <section className={ st.content }>
            <Box
              component="ul"
              className={ st.steps }
              mb={ { xs: .5, md: 0 } }
            >
              { progress.map(step => (
                <li
                  className={ classnames(st.step, { [st["step-active"]]: step.status === "active", [st["step-hide"]]: step.hide }, "c-font-10-13") }
                  style={ { color: step.status === "done" ? "var(--tasks-social-discord-text-color)" : "" } }
                  key={ step.id }
                >{ step.title }</li>
              )) }
            </Box>

            <div className={ st["social-content"] }>
              <Box
                mr={ { md: 2 } }
                mb={ { xs: status === "active" ? 2 : 0, md: 0 } }
              >
                <p className="c-font-24-29 c-fw-500 c-font-color">{ data.title }</p>

                { data.body.description && ( <p className="c-font-14-18 c-font-color">{ data.body.description }</p> ) }
              </Box>

              { status === "active" && (
                <Button
                  className={ st.button }
                  style="task"
                  size="task"
                  type="button"
                  loading={ !isLoaded }
                  disabled={ isDisabled }
                  onClick={ handleClick }
                >
                  <div className={ classnames(st["button-content"], { [st.discord]: true }) }>
                    <Icon
                      name="discord"
                      size="16"
                    />

                    <span className={ st["button-text"]}>{ buttonName }</span>
                  </div>
                </Button>
              ) }
            </div>
          </section>

          { ((data.startAt && data.endAt) || (data.startAt === null && data.endAt === null && data.body.completedAt) || projectSoonStatus || projectExpiredStatus.status) && (
            <div className={ st.timer }>
              <TimeStatus
                soonStatus={ projectSoonStatus }
                expiredStatus={ projectExpiredStatus }
                dateCompleted={ data.body.completedAt }
                dateStart={ data.startAt }
                dateEnd={ data.endAt }
                done={ status === "done" }
                color="var(--tasks-social-discord-text-color)"
                colorfull={ true }
                expiredDate={ true }
                onComplete={ () => {
                  handleTaskExpired();
                } }
              />
            </div>
          ) }
        </section>
      </Tooltip>
    </>
  );
};
