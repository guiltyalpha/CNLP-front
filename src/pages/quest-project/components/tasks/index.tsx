import React, { useState, useMemo } from "react";
import { useContextSelector } from "use-context-selector";
import { t, Trans } from "@lingui/macro";
import classnames from "classnames";
import { Box } from "@mui/material";
import { cloneDeep } from "lodash";
import { DateTime } from "luxon";
import { useLocation } from "react-router-dom";

import { Scroll } from "@components";
import { AppContext, TranslatorContext } from "@context";
import {
  ILoyaltyProject,
  ILoyaltyTask,
  ILoyaltyMultipleSuggestion,
  ETaskStatus,
} from "@models";

import { ConnectAccount } from "../connect-account";

import { Items } from "./items";

import st from "./tasks.module.css";
import { amplitude } from "@analytics";

type Props = {
  projectData: ILoyaltyProject | null;
  localTasksData: ILoyaltyTask[];
  localPoints: number;
  projectSoonStatus: boolean;
  projectExpiredStatus: any;
  setLocalTasksData: React.Dispatch<React.SetStateAction<ILoyaltyTask[]>>;
  setLocalPoints: React.Dispatch<React.SetStateAction<number>>;
  getScores: () => Promise<void>;
};

enum ETaskType {
  ALL_TASK = "All tasks",
  ACTIVE = "Active",
  DONE = "Done",
}

interface ITask {
  id: number;
  title: ETaskType;
}

export const Tasks = ({
  projectData,
  localTasksData,
  localPoints,
  projectSoonStatus,
  projectExpiredStatus,
  setLocalTasksData,
  setLocalPoints,
  getScores,
}: Props) => {
  const filterTypes: ITask[] = [
    {
      id: 1,
      title: ETaskType.ALL_TASK,
    },
    {
      id: 2,
      title: ETaskType.ACTIVE,
    },
    {
      id: 3,
      title: ETaskType.DONE,
    },
  ];

  const [activeFilter, setActiveFilter] = useState<ETaskType>(
    ETaskType.ALL_TASK,
  );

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
  const currentLanguage = useContextSelector(
    TranslatorContext,
    state => state.language,
  );

  const location = useLocation();

  const tasks = useMemo(() => {
    const localTasks: ILoyaltyTask[] = [];

    localTasksData.forEach((task: ILoyaltyTask) => {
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
          taskItem["multipleStatus"] = ETaskStatus.ACTIVE;

          if (task.startAt !== null || task.endAt !== null) {
            localTasks.push({ ...taskItem, status: ETaskStatus.ACTIVE });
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
            taskItem["multipleStatus"] = ETaskStatus.DONE;

            localTasks.push({ ...taskItem, status: ETaskStatus.DONE });
          }

          const isOnReview = task.body.suggestions?.find(
            (task: ILoyaltyMultipleSuggestion) => task.status === "onReview",
          );

          if (
            (isOnReview || task.body.suggestions.length < task.body.attempts) &&
            !isExpired
          ) {
            const taskItem = cloneDeep(task);
            taskItem["multipleStatus"] = ETaskStatus.ACTIVE;

            if (task.startAt !== null || task.endAt !== null) {
              localTasks.push({ ...taskItem, status: ETaskStatus.ACTIVE });
            }
          }
        }

        return;
      }

      localTasks.push(task);
    });

    localTasks.sort((a, b) => {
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

      if (ta > tb) {
        return -1;
      }

      if (ta < tb) {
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

    if (activeFilter === ETaskType.ALL_TASK) {
      return localTasks;
    }

    if (activeFilter === ETaskType.ACTIVE) {
      return localTasks.filter(task => task.status === ETaskStatus.ACTIVE);
    }

    if (activeFilter === ETaskType.DONE) {
      return localTasks.filter(task => task.status === ETaskStatus.DONE);
    }

    return [];
  }, [localTasksData, activeFilter]);

  const tasksObj = useMemo(() => {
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

    onbordingTasks.sort((a, b) => (a.type > b.type ? 1 : -1));

    return {
      regularTasks,
      onbordingTasks,
    };
  }, [tasks, activeFilter]);

  return (
    <Box component="section">
      <section>
        {!accountInfo?.connected &&
          projectData &&
          projectData.name !== "AlphaGuilty" && (
            <ConnectAccount
              title={t({
                id: "Tasks are disabled, to make them available, please login",
                message:
                  "Tasks are disabled, to make them available, please login",
              })}
              redirectUrl={location.pathname}
            />
          )}

        {projectData && (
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
                  {filterTypes.map(type => (
                    <li key={type.id}>
                      <button
                        className={classnames(
                          st["filter-item"],
                          {
                            [st["filter-item-active"]]:
                              activeFilter === type.title,
                          },
                          "c-font-16-20",
                        )}
                        onClick={() => {
                          setActiveFilter(type.title);

                          amplitude.captureEvent({
                            eventType: "quest_tasks_filter_tap",
                            eventOptions: {
                              filter_type: type.title,
                              previous_page: prevLocation?.current || "unknown",
                              current_page: location.pathname,
                              is_wallet_connected: Boolean(isWalletConnected),
                              is_logined: Boolean(accountInfo?.connected),
                              campaign_source:
                                sourceInfo?.campaign_source || "unknown",
                              campaign_name:
                                sourceInfo?.campaign_name || "unknown",
                              campaign_creative:
                                sourceInfo?.campaign_creative || "unknown",
                              user_creation_time:
                                accountInfo?.investorCreatingTime || "unknown",
                              active_quests:
                                accountInfo?.activeQuests || "unknown",
                            },
                            userId: accountInfo?.analytics_id,
                          });
                        }}
                      >
                        {currentLanguage === "en" && type.title}
                        {currentLanguage === "uk" &&
                          type.title === ETaskType.ALL_TASK &&
                          "Всі завдання"}
                        {currentLanguage === "uk" &&
                          type.title === ETaskType.ACTIVE &&
                          "Активні"}
                        {currentLanguage === "uk" &&
                          type.title === ETaskType.DONE &&
                          "Завершені"}
                      </button>
                    </li>
                  ))}
                </ul>
              </Scroll>
            </div>
          </Box>
        )}

        {tasksObj.onbordingTasks && tasksObj.onbordingTasks.length > 0 && (
          <Box
            component="section"
            mb={{
              xs:
                tasksObj.regularTasks && tasksObj.regularTasks.length > 0
                  ? 2
                  : 0,
            }}
          >
            <Items
              tasks={tasksObj.onbordingTasks}
              projectSoonStatus={projectSoonStatus}
              projectExpiredStatus={projectExpiredStatus}
              localTasksData={localTasksData}
              localPoints={localPoints}
              setLocalTasksData={setLocalTasksData}
              setLocalPoints={setLocalPoints}
              getScores={getScores}
            />
          </Box>
        )}

        {tasksObj.regularTasks && tasksObj.regularTasks.length > 0 && (
          <Items
            tasks={tasksObj.regularTasks}
            projectSoonStatus={projectSoonStatus}
            projectExpiredStatus={projectExpiredStatus}
            localTasksData={localTasksData}
            localPoints={localPoints}
            setLocalTasksData={setLocalTasksData}
            setLocalPoints={setLocalPoints}
            getScores={getScores}
          />
        )}
      </section>

      {tasks && tasks.length === 0 && (
        <p className="c-font-16-20 c-font-color">
          <Trans>No tasks</Trans>
        </p>
      )}
    </Box>
  );
};
