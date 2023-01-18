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
  SequenceTask,
} from "@components";
import { ILoyaltyTask, ILoyaltyTaskPoints } from "@models";

import st from "./items.module.css";

type Props = {
  tasks: ILoyaltyTask[];
  projectSoonStatus: boolean;
  projectExpiredStatus: any;
  localTasksData: ILoyaltyTask[];
  localPoints: ILoyaltyTaskPoints;
  setLocalTasksData: React.Dispatch<React.SetStateAction<ILoyaltyTask[]>>;
  setLocalPoints: React.Dispatch<React.SetStateAction<ILoyaltyTaskPoints>>;
};

export const Items = ({
  tasks,
  projectSoonStatus,
  projectExpiredStatus,
  localTasksData,
  localPoints,
  setLocalTasksData,
  setLocalPoints,
}: Props) => {
  return (
    <section className={st.tasks}>
      {tasks.length > 0 &&
        tasks.map((task: ILoyaltyTask) => {
          if (task.type === "partner") {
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
              />
            );
          }

          if (task.type === "fulfilled") {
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
              />
            );
          }

          if (task.type === "suggestion") {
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
              />
            );
          }

          if (task.type === "referralLink") {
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

          if (task.type === "visitLink") {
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
              />
            );
          }

          if (task.type === "followTwitter") {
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
              />
            );
          }

          if (task.type === "mentionTwitter") {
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
              />
            );
          }

          if (task.type === "reTweetTwitter") {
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
              />
            );
          }

          if (task.type === "checkSpaceTwitter") {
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
              />
            );
          }

          if (task.type === "reTweetQuoteTwitter") {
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
              />
            );
          }

          if (task.type === "joinDiscord") {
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
              />
            );
          }

          if (task.type === "roleDiscord") {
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
              />
            );
          }

          if (task.type === "email") {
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
              />
            );
          }

          if (task.type === "multipleSuggestion") {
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
              />
            );
          }

          if (task.type === "medium") {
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
              />
            );
          }

          if (task.type === "joinTelegram") {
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
              />
            );
          }

          if (task.type === "sequence") {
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
              />
            );
          }
        })}
    </section>
  );
};
