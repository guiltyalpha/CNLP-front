import { useEffect, useState, useRef, useMemo } from "react";
import { useContextSelector } from "use-context-selector";
import { useParams, Navigate } from "react-router-dom";
import classnames from "classnames";
import { Box } from "@mui/material";
import { DateTime } from "luxon";
import { Helmet } from "react-helmet";

import { ILoyaltyProject, ILoyaltyTask, ILoyaltyTaskPoints } from "@models";
import { ApiContext, AppContext } from "@context";
import { LoggerService } from "@services";
import { Loader } from "@components";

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
    available: 0,
    earned: 0,
  });

  const projectSoonStatus = useMemo(() => {
    if(!projectData) {
      return false;
    }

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
    if(!projectData) {
      return {
        status: false,
        date: ""
      };
    }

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

  // TODO: update logic
  useEffect(() => {
    getProjectData();

    return () => {
      componentMounted.current = false;
    };
  }, [isWalletConnected]);

  return (
    <>
      <Helmet>
        <title>AlphaLoyalty</title>
      </Helmet>

      { !isLoaded ? (
        <Loader />
      ) : (
        <>
          { isError && <Navigate to="/404" /> }

          { projectData && (
            <Box
              className={ classnames(st.container) }
              sx={ { flexDirection: "column" } }
              mt={ 5 }
              mb={ 5 }
            >
              <div className={ st.header }>
                <Header projectData={ projectData }/>
              </div>

              <Box className={ classnames( st.sticky ) }>
                <StickyMenu
                  projectData={ projectData }
                  localTasksData={ localTasksData }
                  localPoints={ localPoints }
                  projectExpiredStatus={ projectExpiredStatus }
                  projectSoonStatus={ projectSoonStatus }
                />
              </Box>

              <Box className={ st.tasks } mt={ { xs: 3.75, md: 1.75 } }>
                <Tasks
                  projectData={ projectData }
                  localTasksData={ localTasksData }
                  localPoints={ localPoints }
                  projectSoonStatus={ projectSoonStatus }
                  projectExpiredStatus={ projectExpiredStatus }
                  setLocalTasksData={ setLocalTasksData }
                  setLocalPoints={ setLocalPoints }
                />
              </Box>

              <Box
                className={ st.footer }
                mt={ { xs: 2, md: 0 } }
              >
                <Footer projectData={ projectData }/>
              </Box>
            </Box>
          ) }
        </>
      ) }
    </>
  );
};
