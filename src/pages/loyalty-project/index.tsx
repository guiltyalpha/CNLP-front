import { useEffect, useState, useRef, useMemo } from "react";
import { useContextSelector } from "use-context-selector";
import { useParams } from "react-router-dom";
import classnames from "classnames";
import { Box } from "@mui/material";
import { DateTime } from "luxon";
import { Helmet } from "react-helmet";

import { ILoyaltyProject, ILoyaltyTask, ILoyaltyTaskPoints, ITelegramData } from "@models";
import { ApiContext, AppContext } from "@context";
import { LoggerService } from "@services";
import { Loader } from "@components";

import { Header } from "./components/header";
import { Tasks } from "./components/tasks";
import { StickyMenu } from "./components/sticky-menu";

import st from "./loyalty.module.css";

export const LoyaltyProject = () => {
  const componentMounted = useRef(true);
  const { id } = useParams();

  const getLoyaltyProjectData = useContextSelector(ApiContext, state => state.getLoyaltyProjectData);
  const telegramLogin = useContextSelector(ApiContext, state => state.telegramLogin);

  const isWalletConnected = useContextSelector(AppContext, state => state.isWalletConnected);

  const [isLoaded, setIsLoaded] = useState<boolean>(false);

  const [projectData, setProjectData] = useState<ILoyaltyProject | null>(null);
  const [localTasksData, setLocalTasksData] = useState<ILoyaltyTask[]>([]);
  const [localPoints, setLocalPoints] = useState<ILoyaltyTaskPoints>({
    total: 0,
    available: 0,
    earned: 0,
  });
  const [telegramData, setTelegramData] = useState<ITelegramData | null>(null);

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
    if(!id || !getLoyaltyProjectData || !telegramLogin) {
      return;
    }

    try {
      const { data: loyaltyProject } = await getLoyaltyProjectData(id);
      const { data: telegramData } = await telegramLogin();

      setProjectData(loyaltyProject);
      setLocalTasksData(loyaltyProject.loyaltyTasks);
      setLocalPoints(loyaltyProject.points);
      setTelegramData(telegramData);
    } catch (error: any) {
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
      <Helmet>
        <title>AlphaLoyalty</title>
      </Helmet>

      { !isLoaded ? (
        <Loader />
      ) : (
        <>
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
                  localPoints={ localPoints }
                />
              </Box>

              <Box className={ st.tasks } mt={ { xs: 3.75, md: 1.75 } }>
                <Tasks
                  projectData={ projectData }
                  telegramData={ telegramData }
                  localTasksData={ localTasksData }
                  localPoints={ localPoints }
                  projectSoonStatus={ projectSoonStatus }
                  projectExpiredStatus={ projectExpiredStatus }
                  setLocalTasksData={ setLocalTasksData }
                  setLocalPoints={ setLocalPoints }
                />
              </Box>
            </Box>
          ) }
        </>
      ) }
    </>
  );
};
