import React, { useState, useMemo, useRef } from "react";
import { useContextSelector } from "use-context-selector";
import classnames from "classnames";
import { Box } from "@mui/material";
import { DateTime } from "luxon";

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
  // SuggestionsMultipleTask,
  SocialTaskMediumVisitLink,
  SocialTaskTelegramJoin,
  ReferalTask,
  ReferalTaskLink,
  PartnerTask,
  Tabs,
  Scroll,
} from "@components";
import { AppContext } from "@context";
import {
  TTabs,
  ILoyaltyProject,
  ILoyaltyTask,
  ELoyaltyTaskTitle,
  ILoyaltyTaskPoints,
  ITelegramData,
} from "@models";

import { ConnectWallet } from "../connect-wallet";
import { Scoreboard } from "../scoreboard";

import st from "./tasks.module.css";

type Props = {
  projectData: ILoyaltyProject | null
  telegramData: ITelegramData | null
  localTasksData: ILoyaltyTask[]
  localPoints: ILoyaltyTaskPoints
  projectSoonStatus: boolean
  projectExpiredStatus: any
  setLocalTasksData: React.Dispatch<React.SetStateAction<ILoyaltyTask[]>>
  setLocalPoints: React.Dispatch<React.SetStateAction<ILoyaltyTaskPoints>>
}

export const Tasks = ({
  projectData,
  telegramData,
  localTasksData,
  localPoints,
  projectSoonStatus,
  projectExpiredStatus,
  setLocalTasksData,
  setLocalPoints,
}: Props) => {
  const ref = useRef<HTMLDivElement>(null);

  const [activeTab, setActiveTab] = useState<TTabs | string>("Tasks");
  const [activeFilter, setActiveFilter] = useState<string>("All tasks");
  const isWalletConnected = useContextSelector(AppContext, state => state.isWalletConnected);

  const tasks = useMemo(() => {
    if(activeFilter === "All tasks") {
      return localTasksData;
    }

    return localTasksData.filter(task => (ELoyaltyTaskTitle as any)[task.type] === activeFilter);
  }, [localTasksData, activeFilter]);

  const tasksList = useMemo(() => {
    if(!tasks) {
      return;
    }

    const expired: ILoyaltyTask[] = [];
    const active: ILoyaltyTask[] = [];
    const done: ILoyaltyTask[] = [];
    const nullable: ILoyaltyTask[] = [];

    tasks.forEach((task: ILoyaltyTask) => {
      if(task.status !== "done" && task.status !== "expired") {
        if(task.startAt === null || task.endAt === null) {
          nullable.push(task);
        } else {
          active.push(task);
        }
      }

      if(task.status === "done") {
        done.push(task);
      }

      if(task.status === "expired") {
        expired.push(task);
      }
    });

    nullable.sort((a, b) => {
      if(a.points > b.points) {
        return -1;
      }

      if(a.points < b.points) {
        return 1;
      }

      return 0;
    });

    active.sort((a, b) => {
      let ta: any = null;
      let tb: any = null;

      if(a.body?.additionalProgram?.additionalProgramEndAt) {
        ta = DateTime.fromISO(a.body.additionalProgram.additionalProgramEndAt).toUnixInteger();
      }

      if(!a.body?.additionalProgram?.additionalProgramEndAt && a.endAt) {
        ta = DateTime.fromISO(a.endAt).toUnixInteger();
      }

      if(b.body?.additionalProgram?.additionalProgramEndAt) {
        tb = DateTime.fromISO(b.body.additionalProgram.additionalProgramEndAt).toUnixInteger();
      }

      if(!b.body?.additionalProgram?.additionalProgramEndAt && b.endAt) {
        tb = DateTime.fromISO(b.endAt).toUnixInteger();
      }

      if(ta < tb) {
        return -1;
      }

      if(ta > tb) {
        return 1;
      }

      if(a.points > b.points) {
        return -1;
      }

      if(a.points < b.points) {
        return 1;
      }

      return 0;
    });


    done.sort((a, b) => {
      if ((ELoyaltyTaskTitle as any)[a.type] > (ELoyaltyTaskTitle as any)[b.type]) {
        return 1;
      }

      if ((ELoyaltyTaskTitle as any)[a.type] < (ELoyaltyTaskTitle as any)[b.type]) {
        return -1;
      }

      return 0;
    });

    expired.sort((a, b) => {
      if ((ELoyaltyTaskTitle as any)[a.type] > (ELoyaltyTaskTitle as any)[b.type]) {
        return 1;
      }

      if ((ELoyaltyTaskTitle as any)[a.type] < (ELoyaltyTaskTitle as any)[b.type]) {
        return -1;
      }

      return 0;
    });

    return [...active, ...nullable, ...done, ...expired];
  }, [tasks]);

  const maxWidth = useMemo(() => {
    if(ref.current) {
      return ref.current.offsetWidth;
    }

    return 0;
  }, [ref.current]);

  const tabs = useMemo(() => {
    return [
      {
        id: 1,
        tab: "Tasks",
        title: `Tasks (${ tasksList && tasksList.length })`
      },
      {
        id: 2,
        tab: "Scoreboard",
        title: "Scoreboard"
      }
    ];
  }, [tasksList]);

  return (
    <Box component="section">
      <Box
        component="section"
        mb={ 3 }
        ref={ ref }
      >
        <Tabs
          activeTab={ activeTab }
          tabs={ tabs }
          changeFn={ (tab) => setActiveTab(tab) }
        />
      </Box>

      { activeTab === "Tasks" && (
        <>
          <section>
            { !isWalletConnected && (
              <ConnectWallet title="Tasks are disabled, to make them available, please login"/>
            ) }

            { projectData && projectData.taskTypes.length > 1 && (
              <Box
                className={ classnames(st["filter-wrapper"]) }
                style={ { maxWidth: `${ maxWidth }px` } }
                component="section"
                mb={ 1.5 }
              >
                <Scroll overflowBehavior={ { x: "scroll", y: "hidden" } } type="table">
                  <ul className={ st.filter }>
                    <li>
                      <button
                        className={ classnames(st["filter-item"], { [st["filter-item-active"]]: activeFilter === "All tasks" }, "c-font-16-20") }
                        onClick={ () => setActiveFilter("All tasks") }
                      >All tasks</button>
                    </li>

                    { projectData.taskTypes
                      .filter((value, index, self) => self.indexOf(value) === index)
                      .map((type, it) => (
                        <li key={ it }>
                          <button
                            className={ classnames(st["filter-item"], { [st["filter-item-active"]]: activeFilter === type }, "c-font-16-20") }
                            onClick={ () => setActiveFilter(type) }
                          >
                            { type }
                          </button>
                        </li>
                      ) )
                    }
                  </ul>
                </Scroll>
              </Box>
            ) }

            <section className={ st.tasks }>
              { tasksList && tasksList.map((task: ILoyaltyTask) => {
                if(task.type === "partner") {
                  return (
                    <PartnerTask
                      key={ task.id }
                      data={ task }
                      projectSoonStatus={ projectSoonStatus }
                      projectExpiredStatus={ projectExpiredStatus }
                      localTasksData={ localTasksData }
                      localPoints={ localPoints }
                      setLocalTasksData={ setLocalTasksData }
                      setLocalPoints={ setLocalPoints }
                    />
                  );
                }

                if(task.type === "fulfilled") {
                  return (
                    <QuestionTask
                      key={ task.id }
                      data={ task }
                      projectSoonStatus={ projectSoonStatus }
                      projectExpiredStatus={ projectExpiredStatus }
                      localTasksData={ localTasksData }
                      localPoints={ localPoints }
                      setLocalTasksData={ setLocalTasksData }
                      setLocalPoints={ setLocalPoints }
                    />
                  );
                }

                if(task.type === "suggestion") {
                  return (
                    <SuggestionsTask
                      key={ task.id }
                      data={ task }
                      projectSoonStatus={ projectSoonStatus }
                      projectExpiredStatus={ projectExpiredStatus }
                      localTasksData={ localTasksData }
                      localPoints={ localPoints }
                      setLocalTasksData={ setLocalTasksData }
                      setLocalPoints={ setLocalPoints }
                    />
                  );
                }

                if(task.type === "referralLink") {
                  return (
                    <ReferalTask
                      key={ task.id }
                      data={ task }
                      projectSoonStatus={ projectSoonStatus }
                      projectExpiredStatus={ projectExpiredStatus }
                      localTasksData={ localTasksData }
                      localPoints={ localPoints }
                      setLocalTasksData={ setLocalTasksData }
                      setLocalPoints={ setLocalPoints }
                    />
                  );
                }

                if(task.type === "visitLink") {
                  return (
                    <ReferalTaskLink
                      key={ task.id }
                      data={ task }
                      projectSoonStatus={ projectSoonStatus }
                      projectExpiredStatus={ projectExpiredStatus }
                      localTasksData={ localTasksData }
                      localPoints={ localPoints }
                      setLocalTasksData={ setLocalTasksData }
                      setLocalPoints={ setLocalPoints }
                    />
                  );
                }

                if(task.type === "followTwitter") {
                  return (
                    <SocialTaskTwitterFollow
                      key={ task.id }
                      data={ task }
                      projectSoonStatus={ projectSoonStatus }
                      projectExpiredStatus={ projectExpiredStatus }
                      localTasksData={ localTasksData }
                      localPoints={ localPoints }
                      setLocalTasksData={ setLocalTasksData }
                      setLocalPoints={ setLocalPoints }
                    />
                  );
                }

                if(task.type === "mentionTwitter") {
                  if(task.body.additionalProgram) {
                    return (
                      <SocialTaskQuoteTwitterMention
                        key={ task.id }
                        data={ task }
                        projectSoonStatus={ projectSoonStatus }
                        projectExpiredStatus={ projectExpiredStatus }
                        localTasksData={ localTasksData }
                        localPoints={ localPoints }
                        setLocalTasksData={ setLocalTasksData }
                        setLocalPoints={ setLocalPoints }
                      />
                    );
                  }

                  return (
                    <SocialTaskTwitterMention
                      key={ task.id }
                      data={ task }
                      projectSoonStatus={ projectSoonStatus }
                      projectExpiredStatus={ projectExpiredStatus }
                      localTasksData={ localTasksData }
                      localPoints={ localPoints }
                      setLocalTasksData={ setLocalTasksData }
                      setLocalPoints={ setLocalPoints }
                    />
                  );
                }

                if(task.type === "reTweetTwitter") {
                  return (
                    <SocialTaskTwitterRetweet
                      key={ task.id }
                      data={ task }
                      projectSoonStatus={ projectSoonStatus }
                      projectExpiredStatus={ projectExpiredStatus }
                      localTasksData={ localTasksData }
                      localPoints={ localPoints }
                      setLocalTasksData={ setLocalTasksData }
                      setLocalPoints={ setLocalPoints }
                    />
                  );
                }

                if(task.type === "checkSpaceTwitter") {
                  return (
                    <SocialTaskTwitterVisitLink
                      key={ task.id }
                      data={ task }
                      projectSoonStatus={ projectSoonStatus }
                      projectExpiredStatus={ projectExpiredStatus }
                      localTasksData={ localTasksData }
                      localPoints={ localPoints }
                      setLocalTasksData={ setLocalTasksData }
                      setLocalPoints={ setLocalPoints }
                    />
                  );
                }

                if(task.type === "reTweetQuoteTwitter") {
                  if(task.body.additionalProgram) {
                    return (
                      <SocialTaskTwitterQuoteRetweet
                        key={ task.id }
                        data={ task }
                        projectSoonStatus={ projectSoonStatus }
                        projectExpiredStatus={ projectExpiredStatus }
                        localTasksData={ localTasksData }
                        localPoints={ localPoints }
                        setLocalTasksData={ setLocalTasksData }
                        setLocalPoints={ setLocalPoints }
                      />
                    );
                  }

                  return (
                    <SocialTaskTwitterRetweet
                      key={ task.id }
                      data={ task }
                      projectSoonStatus={ projectSoonStatus }
                      projectExpiredStatus={ projectExpiredStatus }
                      localTasksData={ localTasksData }
                      localPoints={ localPoints }
                      setLocalTasksData={ setLocalTasksData }
                      setLocalPoints={ setLocalPoints }
                    />
                  );
                }

                if(task.type === "joinDiscord") {
                  return (
                    <SocialTaskDiscordJoin
                      key={ task.id }
                      data={ task }
                      projectSoonStatus={ projectSoonStatus }
                      projectExpiredStatus={ projectExpiredStatus }
                      localTasksData={ localTasksData }
                      localPoints={ localPoints }
                      setLocalTasksData={ setLocalTasksData }
                      setLocalPoints={ setLocalPoints }
                    />
                  );
                }

                if(task.type === "roleDiscord") {
                  return (
                    <SocialTaskDiscordRole
                      key={ task.id }
                      data={ task }
                      projectSoonStatus={ projectSoonStatus }
                      projectExpiredStatus={ projectExpiredStatus }
                      localTasksData={ localTasksData }
                      localPoints={ localPoints }
                      setLocalTasksData={ setLocalTasksData }
                      setLocalPoints={ setLocalPoints }
                    />
                  );
                }

                if(task.type === "email") {
                  return (
                    <SuggestionsMinTask
                      key={ task.id }
                      data={ task }
                      projectSoonStatus={ projectSoonStatus }
                      projectExpiredStatus={ projectExpiredStatus }
                      localTasksData={ localTasksData }
                      localPoints={ localPoints }
                      setLocalTasksData={ setLocalTasksData }
                      setLocalPoints={ setLocalPoints }
                    />
                  );
                }

                // if(task.type === "multipleSuggestion") {
                //   return (
                //     <SuggestionsMultipleTask
                //       key={ task.id }
                //       data={ task }
                //       projectSoonStatus={ projectSoonStatus }
                //       projectExpiredStatus={ projectExpiredStatus }
                //       localTasksData={ localTasksData }
                //       localPoints={ localPoints }
                //       setLocalTasksData={ setLocalTasksData }
                //       setLocalPoints={ setLocalPoints }
                //     />
                //   );
                // }

                if(task.type === "medium") {
                  return (
                    <SocialTaskMediumVisitLink
                      key={ task.id }
                      data={ task }
                      projectSoonStatus={ projectSoonStatus }
                      projectExpiredStatus={ projectExpiredStatus }
                      localTasksData={ localTasksData }
                      localPoints={ localPoints }
                      setLocalTasksData={ setLocalTasksData }
                      setLocalPoints={ setLocalPoints }
                    />
                  );
                }

                if(task.type === "joinTelegram") {
                  return (
                    <SocialTaskTelegramJoin
                      key={ task.id }
                      data={ task }
                      telegramData={ telegramData }
                      projectSoonStatus={ projectSoonStatus }
                      projectExpiredStatus={ projectExpiredStatus }
                      localTasksData={ localTasksData }
                      localPoints={ localPoints }
                      setLocalTasksData={ setLocalTasksData }
                      setLocalPoints={ setLocalPoints }
                    />
                  );
                }
              })}
            </section>
          </section>
          { tasksList && tasksList.length === 0 && (
            <p className="c-font-16-20 c-font-color">No tasks</p>
          )}
        </>
      ) }

      { activeTab === "Scoreboard" && (
        <Scoreboard />
      ) }
    </Box>
  );
};
