import React from "react";

import {
  QuestionTask,
  SocialTaskTwitterQuoteRetweet,
  SocialTaskQuoteTwitterMention,
  SocialTaskTwitterVisitLink,
  SocialTaskTwitterFollow,
  SocialTaskTwitterMention,
  SocialTaskTwitterRetweet,
  SocialTaskDiscordJoin,
  SocialTaskDiscordRole,
  SuggestionsTask,
  SuggestionsMinTask,
  SuggestionsMultipleTask,
  SocialTaskMediumVisitLink,
  SocialTaskTelegramJoin,
  ReferalTask,
  ReferalTaskLink,
  PartnerTask,
} from "@components";
import { ILoyaltyTask, ILoyaltyTaskPoints, ITaskTrackingData } from "@models";

import st from "./sequence-task.module.css";

type Props = {
  data: ILoyaltyTask;
  projectSoonStatus: boolean;
  projectExpiredStatus: any;
  localTasksData: ILoyaltyTask[];
  localPoints: ILoyaltyTaskPoints;
  setLocalTasksData: React.Dispatch<React.SetStateAction<ILoyaltyTask[]>>;
  setLocalPoints: React.Dispatch<React.SetStateAction<ILoyaltyTaskPoints>>;
  getScores: () => Promise<void>;
  trackIsDone: (data: ITaskTrackingData) => void;
};

export const SequenceTask = ({
  data,
  projectSoonStatus,
  projectExpiredStatus,
  localTasksData,
  localPoints,
  setLocalTasksData,
  setLocalPoints,
  getScores,
  trackIsDone,
}: Props) => {
  return (
    <section className={st.sequence}>
      <>
        {data.tasks.length > 0 &&
          data.tasks.map((task: ILoyaltyTask) => {
            if (task.type === "partner") {
              return (
                <PartnerTask
                  key={task.id}
                  data={task}
                  type="sequence"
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

            if (task.type === "fulfilled") {
              return (
                <QuestionTask
                  key={task.id}
                  data={task}
                  type="sequence"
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

            if (task.type === "suggestion") {
              return (
                <SuggestionsTask
                  key={task.id}
                  data={task}
                  type="sequence"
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

            if (task.type === "referralLink") {
              return (
                <ReferalTask
                  key={task.id}
                  data={task}
                  type="sequence"
                  projectSoonStatus={projectSoonStatus}
                  projectExpiredStatus={projectExpiredStatus}
                  localTasksData={localTasksData}
                  localPoints={localPoints}
                  setLocalTasksData={setLocalTasksData}
                  setLocalPoints={setLocalPoints}
                />
              );
            }

            if (task.type === "visitLink") {
              return (
                <ReferalTaskLink
                  key={task.id}
                  data={task}
                  type="sequence"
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

            if (task.type === "followTwitter") {
              return (
                <SocialTaskTwitterFollow
                  key={task.id}
                  data={task}
                  type="sequence"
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

            if (task.type === "mentionTwitter") {
              if (task.body.additionalProgram) {
                return (
                  <SocialTaskQuoteTwitterMention
                    key={task.id}
                    data={task}
                    type="sequence"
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
                  type="sequence"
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

            if (task.type === "reTweetTwitter") {
              return (
                <SocialTaskTwitterRetweet
                  key={task.id}
                  data={task}
                  type="sequence"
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

            if (task.type === "checkSpaceTwitter") {
              return (
                <SocialTaskTwitterVisitLink
                  key={task.id}
                  data={task}
                  type="sequence"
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

            if (task.type === "reTweetQuoteTwitter") {
              if (task.body.additionalProgram) {
                return (
                  <SocialTaskTwitterQuoteRetweet
                    key={task.id}
                    data={task}
                    type="sequence"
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
                  type="sequence"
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

            if (task.type === "joinDiscord") {
              return (
                <SocialTaskDiscordJoin
                  key={task.id}
                  data={task}
                  type="sequence"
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

            if (task.type === "roleDiscord") {
              return (
                <SocialTaskDiscordRole
                  key={task.id}
                  data={task}
                  type="sequence"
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

            if (task.type === "email") {
              return (
                <SuggestionsMinTask
                  key={task.id}
                  data={task}
                  type="sequence"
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

            if (task.type === "multipleSuggestion") {
              return (
                <SuggestionsMultipleTask
                  key={task.id}
                  data={task}
                  type="sequence"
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

            if (task.type === "medium") {
              return (
                <SocialTaskMediumVisitLink
                  key={task.id}
                  data={task}
                  type="sequence"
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

            if (task.type === "joinTelegram") {
              return (
                <SocialTaskTelegramJoin
                  key={task.id}
                  data={task}
                  type="sequence"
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
      </>
    </section>
  );
};
