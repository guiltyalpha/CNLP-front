import { useRef, useState, useEffect } from "react";
import { useContextSelector } from "use-context-selector";
import { Box } from "@mui/material";
import { Helmet } from "react-helmet";

import { HelperService, LoggerService } from "@services";
import { WagmiContext, ApiContext } from "@context";
import { IProjects } from "@models";
import { Loader } from "@components";

import { ProjectGrid } from "./project-grid";

export const Launcher = () => {
  const componentMounted = useRef(true);

  const getHomeProjectsData = useContextSelector(ApiContext, state => state.getHomeProjectsData);

  const networks = useContextSelector(WagmiContext, state => state.networks);

  const [isLoaded, setIsLoaded] = useState<boolean>(false);
  const [liveProjects, setLiveProjects] = useState<IProjects[]>([]);
  const [previousProjects, setPreviousProjects] = useState<IProjects[]>([]);
  const [upcomingProjects, setUpcomingProjects] = useState<IProjects[]>([]);

  const getProjects = async () => {
    if(!networks || !getHomeProjectsData) {
      return;
    }

    try {
      const { data: allProjects } = await getHomeProjectsData();
      const groupedProjects = HelperService.groupProjects(allProjects, networks);
      const sortedProjects = HelperService.sortProjects(groupedProjects);

      if (componentMounted.current) {
        setLiveProjects(sortedProjects.liveProjects);
        setUpcomingProjects(sortedProjects.upcomingProjects);
        setPreviousProjects(sortedProjects.previousProjects);
        setIsLoaded(true);
      }
    } catch (err: any) {
      LoggerService.error("Error during getting projects on launcher page", err);
    } finally {
      setIsLoaded(true);
    }
  };

  useEffect(() => {
    getProjects();

    return () => {
      componentMounted.current = false;
    };
  }, []);

  return (
    <>
      <Helmet>
        <title>Launcher</title>
      </Helmet>

      { isLoaded ? (
        <Box
          className="c-wrap"
          component="section"
          mt={ { xs: 3, sm: 5 } }
          sx={ { flex: 1 } }
        >
          { liveProjects.length > 0 && (
            <Box mb={ { xs: 5, sm: 7.5 } }>
              <ProjectGrid
                title="Live"
                projects={ liveProjects }
              />
            </Box>
          ) }

          { upcomingProjects.length > 0 && (
            <Box mb={ { xs: 5, sm: 7.5 } }>
              <ProjectGrid
                title="Upcoming projects"
                projects={ upcomingProjects }
              />
            </Box>
          ) }

          { previousProjects.length > 0 && (
            <Box mb={ { xs: 5, sm: 7.5 } }>
              <ProjectGrid
                title="Previous projects"
                projects={ previousProjects }
              />
            </Box>
          ) }
        </Box>
      ) : (
        <Loader />
      ) };
    </>
  );
};
