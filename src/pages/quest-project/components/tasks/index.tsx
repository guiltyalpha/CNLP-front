import React, { useState, useMemo } from "react";
import { useContextSelector } from "use-context-selector";
import classnames from "classnames";
import { Box } from "@mui/material";
import { DateTime } from "luxon";
import { cloneDeep } from "lodash";
import { Trans } from "@lingui/macro";

import { Tabs, Scroll } from "@components";
import { AppContext } from "@context";
import {
  TLoyaltyTabs,
  ILoyaltyProject,
  ILoyaltyTask,
  ELoyaltyTaskTitle,
  ILoyaltyTaskPoints,
  ILoyaltyMultipleSuggestion,
} from "@models";

import { ConnectAccount } from "../connect-account";
import { Scoreboard } from "../scoreboard";
import { Items } from "./items";

import st from "./tasks.module.css";
import { amplitude } from "@analytics";
import { useLocation } from "react-router-dom";

type Props = {
  projectData: ILoyaltyProject | null;
  localTasksData: ILoyaltyTask[];
  localPoints: ILoyaltyTaskPoints;
  projectSoonStatus: boolean;
  projectExpiredStatus: any;
  setLocalTasksData: React.Dispatch<React.SetStateAction<ILoyaltyTask[]>>;
  setLocalPoints: React.Dispatch<React.SetStateAction<ILoyaltyTaskPoints>>;
};

export const Tasks = ({
  projectData,
  localTasksData,
  localPoints,
  projectSoonStatus,
  projectExpiredStatus,
  setLocalTasksData,
  setLocalPoints,
}: Props) => {
  const [activeTab, setActiveTab] = useState<TLoyaltyTabs | string>("Tasks");
  const [activeFilter, setActiveFilter] = useState<string>("All tasks");
  const accountInfo = useContextSelector(
    AppContext,
    state => state.accountInfo,
  );
  const isWalletConnected = useContextSelector(
    AppContext,
    state => state.isWalletConnected,
  );
  const prevLocation = useContextSelector(
    AppContext,
    state => state.prevLocation,
  );
  const sourceInfo = useContextSelector(AppContext, state => state.sourceInfo);

  const location = useLocation();

  const tasks = useMemo(() => {
    if (activeFilter === "All tasks") {
      return localTasksData;
    }

    return localTasksData.filter(
      task => (ELoyaltyTaskTitle as any)[task.type] === activeFilter,
    );
  }, [localTasksData, activeFilter]);

  const tasksList = useMemo(() => {
    if (!tasks) {
      return [];
    }

    const expired: ILoyaltyTask[] = [];
    const active: ILoyaltyTask[] = [];
    const done: ILoyaltyTask[] = [];
    const nullable: ILoyaltyTask[] = [];

    tasks.forEach((task: ILoyaltyTask) => {
      if (task.status === "active" || task.status === "additionalProgram") {
        if (task.startAt === null || task.endAt === null) {
          nullable.push(task);
        } else {
          active.push(task);
        }
      }

      if (task.status === "multipleDone") {
        let isExpired = false;

        if (task.endAt) {
          const currentDate = DateTime.now().toUnixInteger();

          isExpired =
            currentDate > DateTime.fromISO(task.endAt).toUnixInteger();
        }

        if (!task.endAt && projectData?.endAt) {
          const currentDate = DateTime.now().toUnixInteger();

          isExpired =
            currentDate > DateTime.fromISO(projectData?.endAt).toUnixInteger();
        }

        if (!task.body.suggestions && !isExpired) {
          const taskItem = cloneDeep(task);
          taskItem["multipleStatus"] = "active";

          if (task.startAt === null || task.endAt === null) {
            nullable.push(taskItem);
          } else {
            active.push(taskItem);
          }
        }

        if (
          task.body.suggestions &&
          task.body.suggestions.length > 0 &&
          task.body.attempts
        ) {
          const isDone = task.body.suggestions?.find(
            (task: ILoyaltyMultipleSuggestion) =>
              task.status === "confirmed" || task.status === "rejected",
          );

          if (isDone) {
            const taskItem = cloneDeep(task);
            taskItem["multipleStatus"] = "done";

            done.push(taskItem);
          }

          const isOnReview = task.body.suggestions?.find(
            (task: ILoyaltyMultipleSuggestion) => task.status === "onReview",
          );

          if (
            (isOnReview || task.body.suggestions.length < task.body.attempts) &&
            !isExpired
          ) {
            const taskItem = cloneDeep(task);
            taskItem["multipleStatus"] = "active";

            if (task.startAt === null || task.endAt === null) {
              nullable.push(taskItem);
            } else {
              active.push(taskItem);
            }
          }
        }
      }

      if (task.status === "done") {
        done.push(task);
      }

      if (task.status === "expired") {
        expired.push(task);
      }
    });

    nullable.sort((a, b) => {
      if (a.points > b.points) {
        return -1;
      }

      if (a.points < b.points) {
        return 1;
      }

      return 0;
    });

    active.sort((a, b) => {
      let ta: any = null;
      let tb: any = null;

      if (a.body?.additionalProgram?.additionalProgramEndAt) {
        ta = DateTime.fromISO(
          a.body.additionalProgram.additionalProgramEndAt,
        ).toUnixInteger();
      }

      if (!a.body?.additionalProgram?.additionalProgramEndAt && a.endAt) {
        ta = DateTime.fromISO(a.endAt).toUnixInteger();
      }

      if (b.body?.additionalProgram?.additionalProgramEndAt) {
        tb = DateTime.fromISO(
          b.body.additionalProgram.additionalProgramEndAt,
        ).toUnixInteger();
      }

      if (!b.body?.additionalProgram?.additionalProgramEndAt && b.endAt) {
        tb = DateTime.fromISO(b.endAt).toUnixInteger();
      }

      if (ta < tb) {
        return -1;
      }

      if (ta > tb) {
        return 1;
      }

      if (a.points > b.points) {
        return -1;
      }

      if (a.points < b.points) {
        return 1;
      }

      return 0;
    });

    done.sort((a, b) => {
      if (
        (ELoyaltyTaskTitle as any)[a.type] > (ELoyaltyTaskTitle as any)[b.type]
      ) {
        return 1;
      }

      if (
        (ELoyaltyTaskTitle as any)[a.type] < (ELoyaltyTaskTitle as any)[b.type]
      ) {
        return -1;
      }

      return 0;
    });

    expired.sort((a, b) => {
      if (
        (ELoyaltyTaskTitle as any)[a.type] > (ELoyaltyTaskTitle as any)[b.type]
      ) {
        return 1;
      }

      if (
        (ELoyaltyTaskTitle as any)[a.type] < (ELoyaltyTaskTitle as any)[b.type]
      ) {
        return -1;
      }

      return 0;
    });

    return [...active, ...nullable, ...done, ...expired];
  }, [tasks]);

  const tabs = useMemo(() => {
    return [
      {
        id: 1,
        tab: "Tasks",
        title: `Tasks (${tasksList && tasksList.length})`,
      },
      {
        id: 2,
        tab: "Scoreboard",
        title: "Scoreboard",
      },
    ];
  }, [tasksList]);

  const setFilterType = (type: string) => {
    () => {
      setActiveFilter(type);
      amplitude.captureEvent({
        eventType: "quest_tasks_filter_tap",
        eventOptions: {
          filter_type: type,
          previous_page: prevLocation?.current || "unknown",
          current_page: location.pathname,
          is_wallet_connected: Boolean(isWalletConnected),
          is_logined: Boolean(accountInfo?.connected),
          campaign_source: sourceInfo?.campaign_source || "unknown",
          campaign_name: sourceInfo?.campaign_name || "unknown",
          campaign_creative: sourceInfo?.campaign_creative || "unknown",
          user_creation_time: accountInfo?.investorCreatingTime || "unknown",
          active_quests: accountInfo?.activeQuests || "unknown",
        },
      });
    };
  };

  return (
    <Box component="section">
      <Box component="section" mb={3}>
        <Tabs
          activeTab={activeTab}
          tabs={tabs}
          changeFn={tab => {
            setActiveTab(tab);
            if (tab === "Tasks") {
              amplitude.captureEvent({
                eventType: "quest_tasks_bar_tap",
                eventOptions: {
                  previous_page: prevLocation?.current || "unknown",
                  current_page: location.pathname,
                  is_wallet_connected: Boolean(isWalletConnected),
                  is_logined: Boolean(accountInfo?.connected),
                  campaign_source: sourceInfo?.campaign_source || "unknown",
                  campaign_name: sourceInfo?.campaign_name || "unknown",
                  campaign_creative: sourceInfo?.campaign_creative || "unknown",
                  user_creation_time:
                    accountInfo?.investorCreatingTime || "unknown",
                  active_quests: accountInfo?.activeQuests || "unknown",
                },
              });
            } else if (tab === "Scoreboard") {
              amplitude.captureEvent({
                eventType: "quest_scoreboard_tap",
                eventOptions: {
                  previous_page: prevLocation?.current || "unknown",
                  current_page: location.pathname,
                  is_wallet_connected: Boolean(isWalletConnected),
                  is_logined: Boolean(accountInfo?.connected),
                  campaign_source: sourceInfo?.campaign_source || "unknown",
                  campaign_name: sourceInfo?.campaign_name || "unknown",
                  campaign_creative: sourceInfo?.campaign_creative || "unknown",
                  user_creation_time:
                    accountInfo?.investorCreatingTime || "unknown",
                  active_quests: accountInfo?.activeQuests || "unknown",
                },
              });
            }
          }}
        />
      </Box>

      {activeTab === "Tasks" && (
        <>
          <section>
            {!accountInfo?.connected && (
              <ConnectAccount title="Tasks are disabled, to make them available, please login" />
            )}

            {projectData && projectData.taskTypes.length > 1 && (
              <Box
                className={classnames(st["filter-wrapper"])}
                component="section"
                mb={1.5}
              >
                <div className={st["filter-content"]}>
                  <Scroll
                    overflowBehavior={{ x: "scroll", y: "hidden" }}
                    type="table"
                  >
                    <ul className={st.filter}>
                      <li>
                        <button
                          className={classnames(
                            st["filter-item"],
                            {
                              [st["filter-item-active"]]:
                                activeFilter === "All tasks",
                            },
                            "c-font-16-20",
                          )}
                          onClick={() => setFilterType("All tasks")}
                        >
                          <Trans>All tasks</Trans>
                        </button>
                      </li>

                      {projectData.taskTypes
                        .filter(
                          (value, index, self) => self.indexOf(value) === index,
                        )
                        .map((type, it) => (
                          <li key={it}>
                            <button
                              className={classnames(
                                st["filter-item"],
                                {
                                  [st["filter-item-active"]]:
                                    activeFilter === type,
                                },
                                "c-font-16-20",
                              )}
                              onClick={() => setFilterType(type)}
                            >
                              {type}
                            </button>
                          </li>
                        ))}
                    </ul>
                  </Scroll>
                </div>
              </Box>
            )}

            <Items
              tasks={tasksList}
              projectSoonStatus={projectSoonStatus}
              projectExpiredStatus={projectExpiredStatus}
              localTasksData={localTasksData}
              localPoints={localPoints}
              setLocalTasksData={setLocalTasksData}
              setLocalPoints={setLocalPoints}
            />
          </section>

          {tasksList && tasksList.length === 0 && (
            <p className="c-font-16-20 c-font-color">No tasks</p>
          )}
        </>
      )}

      {activeTab === "Scoreboard" && <Scoreboard />}
    </Box>
  );
};
