import React, { useState, useMemo } from "react";
import { useContextSelector } from "use-context-selector";
import classnames from "classnames";
import { Box } from "@mui/material";
import { DateTime } from "luxon";

import {
  QuestionTask,
  SocialTaskTwitter,
  SocialTaskDiscord,
  SuggestionsTask,
  ReferalTask,
  ReferalTaskLink,
  Tabs,
  Scroll,
} from "@components";
import { AppContext } from "@context";
import {
  TTabs,
  ILoyaltyProject,
  ILoyaltyTask,
  ELoyaltyTaskTitle,
  ILoyaltyTaskPoints
} from "@models";

import { ConnectWallet } from "../connect-wallet";
import { Scoreboard } from "../scoreboard";

import st from "./tasks.module.css";

type Props = {
  projectData: ILoyaltyProject
  localTasksData: ILoyaltyTask[]
  localPoints: ILoyaltyTaskPoints
  setLocalTasksData: React.Dispatch<React.SetStateAction<ILoyaltyTask[]>>
  setLocalPoints: React.Dispatch<React.SetStateAction<ILoyaltyTaskPoints>>
}

export const Tasks = ({
  projectData,
  localTasksData,
  localPoints,
  setLocalTasksData,
  setLocalPoints,
}: Props) => {
  const [activeTab, setActiveTab] = useState<TTabs | string>("Tasks");
  const [activeFilter, setActiveFilter] = useState<string>("All tasks");
  const isWalletConnected = useContextSelector(AppContext, state => state.isWalletConnected);

  const tabs = useMemo(() => {
    return [
      {
        id: 1,
        tab: "Tasks",
        title: `Tasks (${ projectData.loyaltyTasks.length })`
      },
      {
        id: 2,
        tab: "Scoreboard",
        title: "Scoreboard"
      }
    ];
  }, [projectData]);

  const projectSoonStatus = useMemo(() => {
    const now = DateTime.now().toMillis();
    const start = projectData.startAt ? DateTime.fromISO(`${projectData.startAt}`).toUTC().toMillis() : null;

    if(!start) {
      return true;
    }

    if(now < start) {
      return true;
    }

    return false;
  }, [projectData]);

  const projectExpiredStatus = useMemo(() => {
    const now = DateTime.now().toMillis();
    const end = projectData.endAt ? DateTime.fromISO(`${projectData.endAt}`).toUTC().toMillis() : null;

    if(end && now > end) {
      return {
        status: true,
        date: projectData.endAt
      };
    }

    return {
      status: false,
      date: ""
    };
  }, [projectData]);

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

    tasks.forEach((task: ILoyaltyTask) => {
      if(task.status === "active") {
        active.push(task);
      }

      if(task.status === "done") {
        done.push(task);
      }

      if(task.status === "expired") {
        expired.push(task);
      }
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

    active.sort((a, b) => {
      const ta = a.startAt ? DateTime.fromISO(a.startAt).toUnixInteger() : NaN;
      const tb = b.startAt ? DateTime.fromISO(b.startAt).toUnixInteger() : NaN;

      if (ta > tb) {
        return 1;
      }

      if (ta < tb) {
        return -1;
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

    return [...active, ...done, ...expired];
  }, [tasks]);

  return (
    <Box component="section">
      <Box component="section" mb={ 3 }>
        <Tabs
          activeTab={ activeTab }
          tabs={ tabs }
          changeFn={ (tab) => setActiveTab(tab) }
        />
      </Box>

      { activeTab === "Tasks" && (
        <>
          { projectData.loyaltyTasks.length > 0 ? (
            <section>
              { !isWalletConnected && (
                <ConnectWallet title="Tasks are disabled, to make them available, please login"/>
              ) }

              { projectData.taskTypes.length > 1 && (
                <Box
                  className={ classnames(st["filter-wrapper"], "c-user-select-none") }
                  component="section"
                  mb={ 3 }
                >
                  <Scroll overflow-behavior="{ x: 's', y: 'h' }" visibility="hidden">
                    <ul className={ st.filter }>
                      <li>
                        <button
                          className={ classnames(st["filter-item"], { [st["filter-item-active"]]: activeFilter === "All tasks" }, "c-font-16-20") }
                          onClick={ () => setActiveFilter("All tasks") }
                        >All tasks</button>
                      </li>

                      { projectData.taskTypes
                        .map((type) => (ELoyaltyTaskTitle as any)[type])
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

                  if(task.type === "followTwitter"
                  || task.type === "mentionTwitter"
                  || task.type === "tweetTwitter"
                  || task.type === "reTweetTwitter") {
                    return (
                      <SocialTaskTwitter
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

                  if(task.type === "joinDiscord"
                  || task.type === "roleDiscord") {
                    return (
                      <SocialTaskDiscord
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
                })}
              </section>
            </section>
          ) : (
            <p className="c-font-16-20 c-font-color">No tasks</p>
          ) }
        </>
      ) }

      { activeTab === "Scoreboard" && (
        <Scoreboard />
      ) }
    </Box>
  );
};
