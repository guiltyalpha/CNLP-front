import React, { useState, useMemo } from "react";
import { useContextSelector } from "use-context-selector";
import { Trans } from "@lingui/macro";
import classnames from "classnames";
import { Box } from "@mui/material";
import { cloneDeep } from "lodash";
import { DateTime } from "luxon";

import { Scroll } from "@components";
import { AppContext } from "@context";
import {
  ILoyaltyProject,
  ILoyaltyTask,
  ILoyaltyTaskPoints,
  ILoyaltyMultipleSuggestion,
} from "@models";

import { ConnectAccount } from "../connect-account";
import { Items } from "./items";

import st from "./tasks.module.css";

type Props = {
  projectData: ILoyaltyProject | null;
  localTasksData: ILoyaltyTask[];
  localPoints: ILoyaltyTaskPoints;
  projectSoonStatus: boolean;
  projectExpiredStatus: any;
  setLocalTasksData: React.Dispatch<React.SetStateAction<ILoyaltyTask[]>>;
  setLocalPoints: React.Dispatch<React.SetStateAction<ILoyaltyTaskPoints>>;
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
          taskItem["multipleStatus"] = "active";

          if (task.startAt !== null || task.endAt !== null) {
            localTasks.push({ ...taskItem, status: "active" });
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

            localTasks.push({ ...taskItem, status: "done" });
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

            if (task.startAt !== null || task.endAt !== null) {
              localTasks.push({ ...taskItem, status: "active" });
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
      return localTasks.filter(task => task.status === "active");
    }

    if (activeFilter === ETaskType.DONE) {
      return localTasks.filter(task => task.status === "done");
    }

    return [];
  }, [localTasksData, activeFilter]);

  return (
    <Box component="section">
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
                        onClick={() => setActiveFilter(type.title)}
                      >
                        {type.title}
                      </button>
                    </li>
                  ))}
                </ul>
              </Scroll>
            </div>
          </Box>
        )}

        <Items
          tasks={tasks}
          projectSoonStatus={projectSoonStatus}
          projectExpiredStatus={projectExpiredStatus}
          localTasksData={localTasksData}
          localPoints={localPoints}
          setLocalTasksData={setLocalTasksData}
          setLocalPoints={setLocalPoints}
          getScores={getScores}
        />
      </section>

      {tasks && tasks.length === 0 && (
        <p className="c-font-16-20 c-font-color">
          <Trans>No tasks</Trans>
        </p>
      )}
    </Box>
  );
};
