import { useState, useMemo, useEffect } from "react";
import { useContextSelector } from "use-context-selector";
import { Box } from "@mui/system";
import classnames from "classnames";

import { Icon, TimeStatus, Button, Tooltip, Markdown } from "@components";
import { HelperService, LoggerService } from "@services";
import { AppContext, ApiContext } from "@context";
import { TStatus, ILoyaltyTask, ILoyaltyTaskPoints } from "@models";

import st from "../tasks.module.css";

type Props = {
  data: ILoyaltyTask
  localTasksData: ILoyaltyTask[]
  localPoints: ILoyaltyTaskPoints
  projectSoonStatus: boolean
  projectExpiredStatus: any
  setLocalTasksData: React.Dispatch<React.SetStateAction<ILoyaltyTask[]>>
  setLocalPoints: React.Dispatch<React.SetStateAction<ILoyaltyTaskPoints>>
}

const icons = {
  active: "loyalty-referal-link",
  done: "loyalty-done",
  expired: "loyalty-ended",
};

//referal-link
// {
//   "title": "Refer a friend – copy and send link to your friend",
//   "points": 960,
//   "startAt": "2022-09-15T14:47:11.394Z",
//   "endAt": "2022-09-15T14:47:11.394Z",
//   "type": "referralLink",
//   "redirectLink": "https://goolge.com"
// }

export const ReferalTaskLink = ({
  data,
  localTasksData,
  localPoints,
  projectSoonStatus,
  projectExpiredStatus,
  setLocalTasksData,
  setLocalPoints,
}: Props) => {
  const postLoyaltyTaskCompleted = useContextSelector(ApiContext, state => state.postLoyaltyTaskCompleted);

  const isWalletConnected = useContextSelector(AppContext, state => state.isWalletConnected);

  const [isLoaded, setIsLoaded] = useState<boolean>(true);
  const [isExpired, setIsExpired] = useState<boolean>(false);
  const [isDone, setIsDone] = useState<boolean>(false);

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

  const buttonName = useMemo(() => {
    if(isDone) {
      return "Visited";
    }

    return "Visit site";
  }, [isDone]);

  const showTimer = useMemo(() => {
    if(projectSoonStatus) {
      return true;
    }

    if(projectExpiredStatus.status) {
      return true;
    }

    if(data.startAt && data.endAt) {
      return true;
    }

    if(data.startAt === null && data.endAt === null && data.body.completedAt) {
      return true;
    }

    return false;
  }, [projectSoonStatus, projectExpiredStatus.status, data]);

  const isDisabled = useMemo(() => {
    if(tooltipStatus !== "") {
      return true;
    }

    return false;
  }, [tooltipStatus]);

  const handleClick = async () => {
    if(!postLoyaltyTaskCompleted) {
      return;
    }

    try {
      setIsLoaded(false);
      const { data: referalData } = await postLoyaltyTaskCompleted(data.id, {});

      if(referalData.success.status) {
        const index = localTasksData.findIndex((task: ILoyaltyTask) => task.id === data.id);
        const item: ILoyaltyTask = localTasksData.splice(index, 1)[0];
        item.status = "done";
        item.body = {
          completedAt: referalData.success.body.completedAt,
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

        setIsDone(true);

        return;
      }
    } catch (error) {
      LoggerService.error("Error during referral task response", error);
    } finally {
      setIsLoaded(true);
    }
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
  };

  return (
    <Tooltip
      value={ tooltipStatus }
      placement="top"
      followCursor
    >
      <section className={ classnames(st.wrapper, st["wrapper-referal-link"], { [st.blocked]: tooltipStatus !== "", [st.done]: status !== "active" }) }>
        <Box
          className={ classnames( st.left ) }
          mb={ { xs: 2, md: 0 } }
        >
          <div>
            <div className={ classnames( st.score, st["score-referal-link"] ) }>
              <div className={ st["icon-wrapper"] }>
                <Icon
                  name={ icons[status] }
                  size="24"
                />
              </div>

              { status === "active" && (
                <Box
                  component="p"
                  className={ classnames( st.point, "c-font-20-22 c-sm-font-24-29 c-fw-500 c-font-color") }
                  ml={ 1 }
                >{ HelperService.addNumberSeparator(data.points) }<span className="c-font-14-16 c-fw-500 c-font-color">tkn</span></Box>
              ) }

              { (status === "done" || status === "expired") && (
                <Box ml={ 1 }>
                  <p className="c-font-20-22 c-sm-font-24-29 c-fw-500 c-font-color">{ status === "done" ? "DONE!" : "EXPIRED" }</p>
                  <p className={ classnames(st["point-mobile"], "c-font-12-14 c-sm-font-14-16 c-fw-500 c-font-color") }>{ status === "done" ? "Earned " : "" }{ HelperService.addNumberSeparator(data.points) }tkn</p>
                </Box>
              ) }
            </div>

            <Box mt={ { xs: 0, md: 1 } }>
              { showTimer && (
                <div className={ st.timer }>
                  <TimeStatus
                    soonStatus={ projectSoonStatus }
                    expiredStatus={ projectExpiredStatus }
                    dateCompleted={ data.body.completedAt }
                    dateStart={ data.startAt }
                    dateEnd={ data.endAt }
                    done={ status === "done" }
                    color="var(--tasks-referal-link-text-color)"
                    colorfull={ true }
                    expiredDate={ true }
                    format="MMMM dd"
                    onComplete={ () => {
                      handleTaskExpired();
                    } }
                  />
                </div>
              ) }

              { (status === "done" || status === "expired") && (
                <p className={ classnames( st["point-desctop"], "c-font-12-14 c-sm-font-14-16 c-fw-500 c-font-color") }>{ status === "done" ? "Earned " : "" }{ HelperService.addNumberSeparator(data.points) }tkn</p>
              ) }
            </Box>
          </div>
        </Box>

        <section className={ st.content }>
          <div className={ st["social-content"] }>
            <Box
              className="c-font-color"
              mr={ { md: 2 } }
              mb={ { xs: status === "active" ? 2 : 0, md: 0 } }
            >
              <p className="c-font-24-29 c-fw-500">{ data.title }</p>

              { data.body.description && (
                <Markdown>{ HelperService.parseMd(data.body.description) }</Markdown>
              ) }
            </Box>

            { status === "active" && (
              <Button
                className={ st.button }
                style="task"
                size="task"
                type="button"
                href={ data.body.link }
                target="_blank"
                loading={ !isLoaded }
                disabled={ isDisabled }
                onClick={ handleClick }
              >
                <div className={ classnames(st["button-content"]) }>
                  <Icon
                    name={ !isDone ? "web" : "check-mark" }
                    size={ !isDone ? "16" : "12" }
                  />

                  <span>{ buttonName }</span>
                </div>
              </Button>
            ) }
          </div>
        </section>
      </section>
    </Tooltip>
  );
};
