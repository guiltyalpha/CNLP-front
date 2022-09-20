import { useEffect, useState, useRef, useMemo } from "react";
import { useContextSelector } from "use-context-selector";
import classnames from "classnames";
import { Box } from "@mui/material";
import { DateTime } from "luxon";

import { ILoyaltyProject } from "@models";
import { LoggerService } from "@services";
import { Loader } from "@components";
import { ApiContext, AppContext } from "@context";

import { ParticipateProjects } from "./components/participate-projects";
import { ActiveProjects } from "./components/active-projects";
import { PreviousProjects } from "./components/previous-projects";

import st from "./loyalty-event.module.css";

export const Loyalty = () => {
  const componentMounted = useRef(true);

  const getLoyaltyProjectsData = useContextSelector(ApiContext, state => state.getLoyaltyProjectsData);

  const isWalletConnected = useContextSelector(AppContext, state => state.isWalletConnected);

  const [isLoaded, setIsLoaded] = useState<boolean>(true);
  const [loyaltyAllProjects, setLoyaltyAllProjects] = useState<ILoyaltyProject[]>([]);
  const [loyaltyParticipatedProjects, setLoyaltyParticipatedProjects] = useState<ILoyaltyProject[]>([]);

  const [changeStatus, setChangeStatus] = useState<boolean>(false);

  const getLoyalty = async () => {
    if(!getLoyaltyProjectsData) {
      return;
    }

    setIsLoaded(false);

    try {
      const { data: loyaltyProjects } = await getLoyaltyProjectsData();

      if (componentMounted.current) {
        setLoyaltyAllProjects(loyaltyProjects.all);
        setLoyaltyParticipatedProjects(loyaltyProjects.participated);
      }
    } catch (error: any) {
      LoggerService.error("Error during event response", error);
    } finally {
      setIsLoaded(true);
    }
  };

  const activeProjects = useMemo(() => {
    const now = DateTime.now().toUnixInteger();

    const projects = loyaltyAllProjects.filter(project => {
      const projectEndDate = DateTime.fromISO(project.endAt).toUnixInteger();

      return project.startAt === null || now <= projectEndDate;
    });

    const tba: ILoyaltyProject[] = [];
    const future: ILoyaltyProject[] = [];
    const current: ILoyaltyProject[] = [];

    projects.forEach(project => {
      const startAt = DateTime.fromISO(project.startAt).toUnixInteger();

      if(startAt <= now) {
        current.push(project);
      }

      if(project.startAt === null) {
        tba.push(project);
      }

      if(startAt >= now) {
        future.push(project);
      }
    });

    current.sort((a, b) => {
      const ta = DateTime.fromISO(a.startAt).toUnixInteger();
      const tb = DateTime.fromISO(b.startAt).toUnixInteger();

      if (ta > tb) {
        return 1;
      }

      if (ta < tb) {
        return -1;
      }

      return 0;
    });

    future.sort((a, b) => {
      const ta = DateTime.fromISO(a.startAt).toUnixInteger();
      const tb = DateTime.fromISO(b.startAt).toUnixInteger();

      if (ta > tb) {
        return 1;
      }

      if (ta < tb) {
        return -1;
      }

      return 0;
    });

    return [...current, ...future, ...tba];
  }, [loyaltyAllProjects, changeStatus]);

  const participatedProjects = useMemo(() => {
    const now = DateTime.now().toUnixInteger();

    const projects = loyaltyParticipatedProjects.filter(project => {
      const projectEndDate = DateTime.fromISO(project.endAt).toUnixInteger();

      return now < projectEndDate;
    });

    return projects.sort((a, b) => {
      const ta = DateTime.fromISO(a.startAt).toUnixInteger();
      const tb = DateTime.fromISO(b.startAt).toUnixInteger();

      if (ta > tb) {
        return 1;
      }

      if (ta < tb) {
        return -1;
      }

      return 0;
    });
  }, [loyaltyParticipatedProjects, changeStatus]);

  const previousProjects = useMemo(() => {
    const now = DateTime.now().toUnixInteger();

    const participatedProjects = loyaltyParticipatedProjects.filter(project => {
      const projectEndDate = DateTime.fromISO(project.endAt).toUnixInteger();

      return now >= projectEndDate || (project.tasks.total === project.tasks.done && project.tasks.done > 0);
    });

    const activeProjects = loyaltyAllProjects.filter(project => {
      const projectEndDate = DateTime.fromISO(project.endAt).toUnixInteger();

      // console.group(project.projectName);
      // console.log(now > projectEndDate);
      // console.log(project.tasks.total === project.tasks.done && project.tasks.done > 0);
      // console.log("now: ", now);
      // console.log("end: ", projectEndDate);
      // console.groupEnd();

      return now >= projectEndDate || (project.tasks.total === project.tasks.done && project.tasks.done > 0);
    });

    const previousProjects = [...activeProjects, ...participatedProjects];

    return previousProjects;
  }, [activeProjects, participatedProjects]);

  useEffect(() => {
    getLoyalty();
  }, [isWalletConnected]);

  useEffect(() => {
    return () => {
      componentMounted.current = false;
    };
  }, []);

  return (
    <>
      { !isLoaded ? (
        <Loader />
      ) : (
        <>
          <Box
            component="section"
            className={ classnames(st.wrapper, "c-wrap") }
            mt={ 5 }
            mb={ 5 }
          >
            { participatedProjects.length > 0 && (
              <Box mb={ 5 }>
                <ParticipateProjects
                  projects={ participatedProjects }
                  changeStatus={ changeStatus }
                  setChangeStatus={ setChangeStatus }
                />
              </Box>
            ) }

            { activeProjects.length > 0 && (
              <Box mb={ 5 }>
                <ActiveProjects
                  projects={ activeProjects }
                  changeStatus={ changeStatus }
                  setChangeStatus={ setChangeStatus }
                />
              </Box>
            ) }

            { previousProjects.length > 0 && (
              <PreviousProjects projects={ previousProjects }/>
            ) }
          </Box>
        </>
      ) }
    </>
  );
};
