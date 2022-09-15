import { useState, useMemo } from "react";
import { useContextSelector } from "use-context-selector";
import classnames from "classnames";
import { Box } from "@mui/material";

import {
  QuestionTask,
  SocialTask,
  SuggestionsTask,
  ReferalTask,
  ReferalTaskLink,
  Tabs,
  Scroll,
} from "@components";
import { AppContext } from "@context";
import { TTabs, ILoyaltyProject, ILoyaltyTask, ELoyaltyTaskTitle } from "@models";

import { ConnectWallet } from "../connect-wallet";

import st from "./tasks.module.css";

type Props = {
  projectData: ILoyaltyProject
}

export const Tasks = ({
  projectData,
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

  const tasks = useMemo(() => {
    if(activeFilter === "All tasks") {
      return projectData.loyaltyTasks;
    }

    return projectData.loyaltyTasks.filter(task => task.type === activeFilter);
  }, [projectData, activeFilter]);

  return (
    <Box component="section" mb={ 5 }>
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
                <ConnectWallet />
              ) }

              { projectData.taskTypes.length > 1 && (
                <Box
                  className={ classnames(st["filter-wrapper"], "c-user-select-none") }
                  component="section"
                  mb={ 3 }
                >
                  <Scroll overflow-behavior="{ x: 's', y: 'h' }" visibility="hidden">
                    <ul className={ st.filter }>
                      <li
                        className={ classnames(st["filter-item"], { [st["filter-item-active"]]: activeFilter === "All tasks" }, "c-font-16-20") }
                        onClick={ () => setActiveFilter("All tasks") }
                      >All tasks</li>

                      { projectData.taskTypes.map((type, it) => (
                        <li
                          className={ classnames(st["filter-item"], { [st["filter-item-active"]]: activeFilter === type }, "c-font-16-20") }
                          key={ it }
                          onClick={ () => setActiveFilter(type) }
                        >{ (ELoyaltyTaskTitle as any)[type] }</li>
                      ) )}
                    </ul>
                  </Scroll>
                </Box>
              ) }

              <section className={ st.tasks }>
                { tasks.map((task: ILoyaltyTask) => {
                  if(task.type === "referralLink") {
                    return <ReferalTask key={ task.id } data={ task } />;
                  }

                  if(task.type === "visitLink") {
                    return <ReferalTaskLink key={ task.id } data={ task } />;
                  }
                })}

                {/* <QuestionTask data={ { s: "2" } } />

                <SocialTask data={ { s: "2" } } />

                <ReferalTask data={ { s: "2" } } />

                <ReferalTaskLink data={ { s: "2" } } />

                <SuggestionsTask data={ { s: "2" } } /> */}
              </section>
            </section>
          ) : (
            <p className="c-font-16-20 c-font-color">No tasks</p>
          ) }
        </>
      ) }

      { activeTab === "Scoreboard" && (
        <p className="c-font-16-20 c-font-color">Scoreboard</p>
      ) }
    </Box>
  );
};
