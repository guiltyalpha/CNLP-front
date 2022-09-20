import { useEffect, useState, useRef } from "react";
import { useContextSelector } from "use-context-selector";
import classnames from "classnames";
import { Box } from "@mui/material";
import { useParams, Navigate } from "react-router-dom";

import { LoggerService } from "@services";
import { ILoyaltyProject, ILoyaltyTask, ILoyaltyTaskPoints } from "@models";
import { Loader } from "@components";
import { ApiContext, AppContext } from "@context";

import { Header } from "./components/header";
import { Tasks } from "./components/tasks";
import { StickyMenu } from "./components/sticky-menu";
import { Footer } from "./components/footer";

import st from "./loyalty.module.css";

export const LoyaltyProject = () => {
  const componentMounted = useRef(true);
  const { id } = useParams();

  const getLoyaltyProjectData = useContextSelector(ApiContext, state => state.getLoyaltyProjectData);

  const isWalletConnected = useContextSelector(AppContext, state => state.isWalletConnected);

  const [isLoaded, setIsLoaded] = useState<boolean>(false);
  const [isError, setIsError] = useState<boolean>(false);

  const [projectData, setProjectData] = useState<ILoyaltyProject | null>(null);
  const [localTasksData, setLocalTasksData] = useState<ILoyaltyTask[]>([]);
  const [localPoints, setLocalPoints] = useState<ILoyaltyTaskPoints>({
    total: 0,
    earned: 0,
  });

  const getProjectData = async () => {
    if(!id || !getLoyaltyProjectData) {
      return;
    }

    try {
      const { data: loyaltyProject } = await getLoyaltyProjectData(id);
      setProjectData(loyaltyProject);
      setLocalTasksData(loyaltyProject.loyaltyTasks);
      setLocalPoints(loyaltyProject.points);
    } catch (error: any) {
      setIsError(true);
      LoggerService.error("Failed during getRequestData", error);
    } finally {
      setIsLoaded(true);
    }
  };

  useEffect(() => {
    getProjectData();

    return () => {
      componentMounted.current = false;
    };
  }, [isWalletConnected]);

  return (
    <>
      { !isLoaded ? (
        <Loader />
      ) : (
        <>
          { isError && <Navigate to="/404" /> }

          { projectData && (
            <>
              <Box
                className={ classnames(st.container, st.desctop, "c-wrap") }
                mt={ 5 }
                mb={ 5 }
              >
                { projectData && (
                  <section className={ st["info-wrapper"] }>
                    <Header projectData={ projectData }/>

                    <Box mt={ 3.75 }>
                      <Tasks
                        projectData={ projectData }
                        localTasksData={ localTasksData }
                        localPoints={ localPoints }
                        setLocalTasksData={ setLocalTasksData }
                        setLocalPoints={ setLocalPoints }
                      />
                    </Box>

                    <Box mt={ { xs: 2, sm: 5 } }>
                      <Footer projectData={ projectData }/>
                    </Box>
                  </section>
                ) }

                { projectData && (
                  <section className={ st.sticky }>
                    <div className={ st["sticky-content"]}>
                      <StickyMenu
                        projectData={ projectData }
                        localTasksData={ localTasksData }
                        localPoints={ localPoints }
                      />
                    </div>
                  </section>
                ) }
              </Box>

              <Box
                className={ classnames(st.container, st.mobile) }
                sx={ { flexDirection: "column" } }
                mt={ 5 }
                mb={ 5 }
              >
                <div className="c-wrap-2">
                  <Header projectData={ projectData }/>
                </div>

                <Box className={ classnames( st.items, "c-wrap-3") }>
                  <StickyMenu
                    projectData={ projectData }
                    localTasksData={ localTasksData }
                    localPoints={ localPoints }
                  />
                </Box>

                <Box mt={ 3.75 }>
                  <Tasks
                    projectData={ projectData }
                    localTasksData={ localTasksData }
                    localPoints={ localPoints }
                    setLocalTasksData={ setLocalTasksData }
                    setLocalPoints={ setLocalPoints }
                  />
                </Box>

                <Box
                  className="c-wrap-2"
                  mt={ { xs: 2, sm: 5 } }
                >
                  <Footer projectData={ projectData }/>
                </Box>
              </Box>
            </>
          ) }
        </>
      ) }
    </>
  );
};
