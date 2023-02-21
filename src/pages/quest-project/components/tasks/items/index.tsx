import { FC, useState, useEffect, useCallback } from "react";

import {
  SocialTaskTwitterQuoteRetweet,
  SocialTaskQuoteTwitterMention,
  SocialTaskTwitterVisitLink,
  SocialTaskMediumVisitLink,
  SocialTaskTwitterMention,
  SocialTaskTwitterRetweet,
  SocialTaskTwitterFollow,
  SuggestionsMultipleTask,
  SocialTaskTelegramJoin,
  SocialTaskDiscordJoin,
  SocialTaskDiscordRole,
  SuggestionsMinTask,
  ReferalTaskLink,
  SuggestionsTask,
  WatchVideoTask,
  SequenceTask,
  QuestionTask,
  ReferalTask,
  PartnerTask,
  SignUpTask,
} from "@components";
import { ILoyaltyTask, ITaskTrackingData, ELoyaltyTasks } from "@models";
import { amplitude } from "@analytics";

import st from "./items.module.css";
import { useContextSelector } from "use-context-selector";
import { AppContext } from "@context";
import { useLocation } from "react-router-dom";

type ItemsProps = {
  tasks: ILoyaltyTask[];
  projectSoonStatus: boolean;
  projectExpiredStatus: any;
  localTasksData: ILoyaltyTask[];
  localPoints: number;
  setLocalTasksData: React.Dispatch<React.SetStateAction<ILoyaltyTask[]>>;
  setLocalPoints: React.Dispatch<React.SetStateAction<number>>;
  getScores: () => Promise<void>;
};

export const Items: FC<ItemsProps> = ({
  tasks,
  projectSoonStatus,
  projectExpiredStatus,
  localTasksData,
  localPoints,
  setLocalTasksData,
  setLocalPoints,
  getScores,
}) => {
  const prevLocation = useContextSelector(
    AppContext,
    state => state.prevLocation,
  );
  const isWalletConnected = useContextSelector(
    AppContext,
    state => state.isWalletConnected,
  );
  const accountInfo = useContextSelector(
    AppContext,
    state => state.accountInfo,
  );
  const getAccountInfo = useContextSelector(
    AppContext,
    state => state.getUserInitialInfo,
  );
  const sourceInfo = useContextSelector(AppContext, state => state.sourceInfo);

  const location = useLocation();
  const [regularTasks, setRegularTasks] = useState<ILoyaltyTask[]>([]);
  const [onbordingTasks, setOnbordingTasks] = useState<ILoyaltyTask[]>([]);

  useEffect(() => {
    const regularTasks: ILoyaltyTask[] = [];
    const onbordingTasks: ILoyaltyTask[] = [];

    tasks.forEach((taskItem: ILoyaltyTask) => {
      if (taskItem.body.isOnboardingTask) {
        onbordingTasks.push(taskItem);

        return;
      }

      if (!taskItem.body.isOnboardingTask) {
        regularTasks.push(taskItem);
      }
    });

    if (regularTasks.length > 0) {
      setRegularTasks(regularTasks);
    }

    if (onbordingTasks.length > 0) {
      const sortedArr = onbordingTasks.sort((a, b) => (a.id > b.id ? 1 : -1));
      setOnbordingTasks(sortedArr);
    }
  }, [tasks]);

  const trackIsDone = useCallback(
    async ({ taskName, taskPoints, questPointsSum }: ITaskTrackingData) => {
      if (!getAccountInfo) {
        return;
      }
      await getAccountInfo();

      amplitude.captureEvent({
        eventType: "quest_task_done",
        eventOptions: {
          task_name: taskName,
          task_points: taskPoints,
          quest_points_sum: questPointsSum,
          previous_page: prevLocation?.current || "unknown",
          current_page: location.pathname,
          is_wallet_connected: Boolean(isWalletConnected),
          is_logined: Boolean(accountInfo?.connected),
          campaign_source: sourceInfo?.campaign_source || "unknown",
          campaign_name: sourceInfo?.campaign_name || "unknown",
          campaign_creative: sourceInfo?.campaign_creative || "unknown",
          user_creation_time: accountInfo?.investorCreatingTime || "unknown",
          active_quests: accountInfo?.activeQuests || 0,
        },
      });
    },
    [accountInfo],
  );

  return (
    <section className={st.tasks}>
      {onbordingTasks.length > 0 &&
        onbordingTasks.map((taskItem: ILoyaltyTask) => {
          if (taskItem.type === ELoyaltyTasks.SIGN_UP) {
            return (
              <SignUpTask
                key={taskItem.id}
                data={taskItem}
                projectSoonStatus={projectSoonStatus}
                projectExpiredStatus={projectExpiredStatus}
                localTasksData={localTasksData}
                localPoints={localPoints}
                setLocalTasksData={setLocalTasksData}
                setLocalPoints={setLocalPoints}
                getScores={getScores}
                trackIsDone={trackIsDone}
              />
            );
          }

          if (taskItem.type === ELoyaltyTasks.WATCH_VIDEO) {
            const additionalTask = onbordingTasks.find(
              task => task.type === ELoyaltyTasks.COMPLETED_ONBOARDING,
            );

            return (
              <WatchVideoTask
                key={taskItem.id}
                data={taskItem}
                additionalTaskData={additionalTask}
                projectSoonStatus={projectSoonStatus}
                projectExpiredStatus={projectExpiredStatus}
                localTasksData={localTasksData}
                localPoints={localPoints}
                setLocalTasksData={setLocalTasksData}
                setLocalPoints={setLocalPoints}
                getScores={getScores}
                trackIsDone={trackIsDone}
              />
            );
          }
        })}

      {regularTasks.length > 0 &&
        regularTasks.map((task: ILoyaltyTask) => {
          if (task.type === ELoyaltyTasks.WATCH_VIDEO) {
            return (
              <WatchVideoTask
                key={task.id}
                data={task}
                projectSoonStatus={projectSoonStatus}
                projectExpiredStatus={projectExpiredStatus}
                localTasksData={localTasksData}
                localPoints={localPoints}
                setLocalTasksData={setLocalTasksData}
                setLocalPoints={setLocalPoints}
                getScores={getScores}
                trackIsDone={trackIsDone}
              />
            );
          }

          if (task.type === ELoyaltyTasks.PARTNER) {
            return (
              <PartnerTask
                key={task.id}
                data={task}
                projectSoonStatus={projectSoonStatus}
                projectExpiredStatus={projectExpiredStatus}
                localTasksData={localTasksData}
                localPoints={localPoints}
                setLocalTasksData={setLocalTasksData}
                setLocalPoints={setLocalPoints}
                getScores={getScores}
                trackIsDone={trackIsDone}
              />
            );
          }

          if (task.type === ELoyaltyTasks.FULFILLED) {
            return (
              <QuestionTask
                key={task.id}
                data={task}
                projectSoonStatus={projectSoonStatus}
                projectExpiredStatus={projectExpiredStatus}
                localTasksData={localTasksData}
                localPoints={localPoints}
                setLocalTasksData={setLocalTasksData}
                setLocalPoints={setLocalPoints}
                getScores={getScores}
                trackIsDone={trackIsDone}
              />
            );
          }

          if (task.type === ELoyaltyTasks.SUGGESTION) {
            return (
              <SuggestionsTask
                key={task.id}
                data={task}
                projectSoonStatus={projectSoonStatus}
                projectExpiredStatus={projectExpiredStatus}
                localTasksData={localTasksData}
                localPoints={localPoints}
                setLocalTasksData={setLocalTasksData}
                setLocalPoints={setLocalPoints}
                getScores={getScores}
                trackIsDone={trackIsDone}
              />
            );
          }

          if (task.type === ELoyaltyTasks.REFERRAL_LINK) {
            return (
              <ReferalTask
                key={task.id}
                data={task}
                projectSoonStatus={projectSoonStatus}
                projectExpiredStatus={projectExpiredStatus}
                localTasksData={localTasksData}
                localPoints={localPoints}
                setLocalTasksData={setLocalTasksData}
                setLocalPoints={setLocalPoints}
              />
            );
          }

          if (task.type === ELoyaltyTasks.VISIT_LINK) {
            return (
              <ReferalTaskLink
                key={task.id}
                data={task}
                projectSoonStatus={projectSoonStatus}
                projectExpiredStatus={projectExpiredStatus}
                localTasksData={localTasksData}
                localPoints={localPoints}
                setLocalTasksData={setLocalTasksData}
                setLocalPoints={setLocalPoints}
                getScores={getScores}
                trackIsDone={trackIsDone}
              />
            );
          }

          if (task.type === ELoyaltyTasks.FOLLOW_TWITTER) {
            return (
              <SocialTaskTwitterFollow
                key={task.id}
                data={task}
                projectSoonStatus={projectSoonStatus}
                projectExpiredStatus={projectExpiredStatus}
                localTasksData={localTasksData}
                localPoints={localPoints}
                setLocalTasksData={setLocalTasksData}
                setLocalPoints={setLocalPoints}
                getScores={getScores}
                trackIsDone={trackIsDone}
              />
            );
          }

          if (task.type === ELoyaltyTasks.MENTION_TWITTER) {
            if (task.body.additionalProgram) {
              return (
                <SocialTaskQuoteTwitterMention
                  key={task.id}
                  data={task}
                  projectSoonStatus={projectSoonStatus}
                  projectExpiredStatus={projectExpiredStatus}
                  localTasksData={localTasksData}
                  localPoints={localPoints}
                  setLocalTasksData={setLocalTasksData}
                  setLocalPoints={setLocalPoints}
                  getScores={getScores}
                />
              );
            }

            return (
              <SocialTaskTwitterMention
                key={task.id}
                data={task}
                projectSoonStatus={projectSoonStatus}
                projectExpiredStatus={projectExpiredStatus}
                localTasksData={localTasksData}
                localPoints={localPoints}
                setLocalTasksData={setLocalTasksData}
                setLocalPoints={setLocalPoints}
                getScores={getScores}
                trackIsDone={trackIsDone}
              />
            );
          }

          if (task.type === ELoyaltyTasks.RE_TWEET_TWITTER) {
            return (
              <SocialTaskTwitterRetweet
                key={task.id}
                data={task}
                projectSoonStatus={projectSoonStatus}
                projectExpiredStatus={projectExpiredStatus}
                localTasksData={localTasksData}
                localPoints={localPoints}
                setLocalTasksData={setLocalTasksData}
                setLocalPoints={setLocalPoints}
                getScores={getScores}
                trackIsDone={trackIsDone}
              />
            );
          }

          if (task.type === ELoyaltyTasks.CHECK_SPACE_TWITTER) {
            return (
              <SocialTaskTwitterVisitLink
                key={task.id}
                data={task}
                projectSoonStatus={projectSoonStatus}
                projectExpiredStatus={projectExpiredStatus}
                localTasksData={localTasksData}
                localPoints={localPoints}
                setLocalTasksData={setLocalTasksData}
                setLocalPoints={setLocalPoints}
                getScores={getScores}
                trackIsDone={trackIsDone}
              />
            );
          }

          if (task.type === ELoyaltyTasks.RE_TWEET_QUOTE_TWITTER) {
            if (task.body.additionalProgram) {
              return (
                <SocialTaskTwitterQuoteRetweet
                  key={task.id}
                  data={task}
                  projectSoonStatus={projectSoonStatus}
                  projectExpiredStatus={projectExpiredStatus}
                  localTasksData={localTasksData}
                  localPoints={localPoints}
                  setLocalTasksData={setLocalTasksData}
                  setLocalPoints={setLocalPoints}
                  getScores={getScores}
                />
              );
            }

            return (
              <SocialTaskTwitterRetweet
                key={task.id}
                data={task}
                projectSoonStatus={projectSoonStatus}
                projectExpiredStatus={projectExpiredStatus}
                localTasksData={localTasksData}
                localPoints={localPoints}
                setLocalTasksData={setLocalTasksData}
                setLocalPoints={setLocalPoints}
                getScores={getScores}
                trackIsDone={trackIsDone}
              />
            );
          }

          if (task.type === ELoyaltyTasks.JOIN_DISCORD) {
            return (
              <SocialTaskDiscordJoin
                key={task.id}
                data={task}
                projectSoonStatus={projectSoonStatus}
                projectExpiredStatus={projectExpiredStatus}
                localTasksData={localTasksData}
                localPoints={localPoints}
                setLocalTasksData={setLocalTasksData}
                setLocalPoints={setLocalPoints}
                getScores={getScores}
                trackIsDone={trackIsDone}
              />
            );
          }

          if (task.type === ELoyaltyTasks.ROLE_DISCORD) {
            return (
              <SocialTaskDiscordRole
                key={task.id}
                data={task}
                projectSoonStatus={projectSoonStatus}
                projectExpiredStatus={projectExpiredStatus}
                localTasksData={localTasksData}
                localPoints={localPoints}
                setLocalTasksData={setLocalTasksData}
                setLocalPoints={setLocalPoints}
                getScores={getScores}
                trackIsDone={trackIsDone}
              />
            );
          }

          if (task.type === ELoyaltyTasks.EMAIL) {
            return (
              <SuggestionsMinTask
                key={task.id}
                data={task}
                projectSoonStatus={projectSoonStatus}
                projectExpiredStatus={projectExpiredStatus}
                localTasksData={localTasksData}
                localPoints={localPoints}
                setLocalTasksData={setLocalTasksData}
                setLocalPoints={setLocalPoints}
                getScores={getScores}
                trackIsDone={trackIsDone}
              />
            );
          }

          if (task.type === ELoyaltyTasks.MULTIPLE_SUGGESTION) {
            return (
              <SuggestionsMultipleTask
                key={`${task.id}-${task.multipleStatus}`}
                data={task}
                projectSoonStatus={projectSoonStatus}
                projectExpiredStatus={projectExpiredStatus}
                localTasksData={localTasksData}
                localPoints={localPoints}
                setLocalTasksData={setLocalTasksData}
                setLocalPoints={setLocalPoints}
                getScores={getScores}
              />
            );
          }

          if (task.type === ELoyaltyTasks.MEDIUM) {
            return (
              <SocialTaskMediumVisitLink
                key={task.id}
                data={task}
                projectSoonStatus={projectSoonStatus}
                projectExpiredStatus={projectExpiredStatus}
                localTasksData={localTasksData}
                localPoints={localPoints}
                setLocalTasksData={setLocalTasksData}
                setLocalPoints={setLocalPoints}
                getScores={getScores}
                trackIsDone={trackIsDone}
              />
            );
          }

          if (task.type === ELoyaltyTasks.JOIN_TELEGRAM) {
            return (
              <SocialTaskTelegramJoin
                key={task.id}
                data={task}
                projectSoonStatus={projectSoonStatus}
                projectExpiredStatus={projectExpiredStatus}
                localTasksData={localTasksData}
                localPoints={localPoints}
                setLocalTasksData={setLocalTasksData}
                setLocalPoints={setLocalPoints}
                getScores={getScores}
                trackIsDone={trackIsDone}
              />
            );
          }

          if (task.type === ELoyaltyTasks.SEQUENCE) {
            return (
              <SequenceTask
                key={task.id}
                data={task}
                projectSoonStatus={projectSoonStatus}
                projectExpiredStatus={projectExpiredStatus}
                localTasksData={localTasksData}
                localPoints={localPoints}
                setLocalTasksData={setLocalTasksData}
                setLocalPoints={setLocalPoints}
                getScores={getScores}
                trackIsDone={trackIsDone}
              />
            );
          }
        })}
    </section>
  );
};
