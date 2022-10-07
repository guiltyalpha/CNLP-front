import { useRef, useState, useEffect, useMemo } from "react";
import { useContextSelector } from "use-context-selector";
import { Box } from "@mui/material";
import { Helmet } from "react-helmet";

import { HelperService, LoggerService } from "@services";
import { WagmiContext, ApiContext } from "@context";
import { IProjects, IFilterItem, IFilterData } from "@models";
import { Loader } from "@components";

import { ProjectGrid } from "./components/project-grid";
import { Filter } from "./components/filter";

import st from "./launcher.module.css";

export const Launcher = () => {
  const componentMounted = useRef(true);

  const getHomeProjectsData = useContextSelector(ApiContext, state => state.getHomeProjectsData);

  const networks = useContextSelector(WagmiContext, state => state.networks);

  const [isLoaded, setIsLoaded] = useState<boolean>(false);
  const [liveProjects, setLiveProjects] = useState<IProjects[]>([]);
  const [previousProjects, setPreviousProjects] = useState<IProjects[]>([]);
  const [upcomingProjects, setUpcomingProjects] = useState<IProjects[]>([]);
  const [filtersData, setFiltersData] = useState<IFilterData[]>([]);

  const getProjects = async () => {
    if(!networks || !getHomeProjectsData) {
      return;
    }

    const networksList = networks.map((network, i) => {
      return {
        id: i + 7,
        title: network.name,
        status: false
      };
    });

    const filterTypes = [
      {
        id: 1,
        title: "Category",
        items: [
          {
            id: 1,
            title: "Token sale",
            status: false,
          },
          {
            id: 2,
            title: "NFT sale",
            status: false
          },
        ],
      },
      {
        id: 2,
        title: "Status",
        items: [
          {
            id: 3,
            title: "Sale",
            status: false
          },
          {
            id: 4,
            title: "Ended",
            status: false
          },
          {
            id: 5,
            title: "Whitelisting Open",
            status: false
          },
          {
            id: 6,
            title: "Whitelisting Closed",
            status: false
          },
        ],
      },
      {
        id: 3,
        title: "Network",
        items: networksList
      },
    ];

    setFiltersData(filterTypes);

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

  const activeFilters = useMemo(() => {
    const activeFilterItem: IFilterItem[] = [];

    filtersData.forEach((filter) => {
      filter.items.forEach((item: IFilterItem) => {
        if(item.status) {
          activeFilterItem.push(item);
        }
      });
    });

    return activeFilterItem;
  }, [filtersData]);

  const filterString = useMemo(() => {
    return activeFilters.reduce((previousValue, currentValue) => `${previousValue} ${currentValue.title}`, "");
  }, [activeFilters]);

  const liveFilteredProjects = useMemo(() => {
    if(filterString === "") {
      return liveProjects;
    }

    const items: IProjects[] = [];

    liveProjects.forEach(project => {
      const filtersArr = [project.isNFT ? "NFT sale" : "Token sale", project.status, project.network.networkName];

      const includeType = HelperService.ifInclude(filtersArr, filterString);

      if(includeType) {
        items.push(project);
      }
    });

    return items;
  }, [liveProjects, filterString, activeFilters]);

  const upcomingFilteredProjects = useMemo(() => {
    if(filterString === "") {
      return upcomingProjects;
    }

    const items: IProjects[] = [];

    upcomingProjects.forEach(project => {
      const filtersArr = [project.isNFT ? "NFT sale" : "Token sale", project.status, project.network.networkName];

      const includeType = HelperService.ifInclude(filtersArr, filterString);

      if(includeType) {
        items.push(project);
      }
    });

    return items;
  }, [upcomingProjects, filterString, activeFilters]);

  const previousFilteredProjects = useMemo(() => {
    if(filterString === "") {
      return previousProjects;
    }

    const items: IProjects[] = [];

    previousProjects.forEach(project => {
      const filtersArr = [project.isNFT ? "NFT sale" : "Token sale", project.status, project.network.networkName];

      const includeType = HelperService.ifInclude(filtersArr, filterString);

      if(includeType) {
        items.push(project);
      }
    });

    return items;
  }, [previousProjects, filterString, activeFilters]);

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
          <Box
            className={ st.header }
            mb={ { xs: 3, sm: 5 } }
          >
            <Box
              component="h3"
              className="c-font-20-24 c-sm-font-32-38 c-fw-500 c-font-color"
              mb={ 3 }
            >Launcher</Box>

            <Filter
              activeFilters={ activeFilters }
              filtersData={ filtersData }
              setFiltersData={ setFiltersData }
            />
          </Box>

          { liveFilteredProjects.length > 0 && (
            <Box mb={ { xs: 5, sm: 7.5 } }>
              <ProjectGrid
                title="Live"
                projects={ liveFilteredProjects }
              />
            </Box>
          ) }

          { upcomingFilteredProjects.length > 0 && (
            <Box mb={ { xs: 5, sm: 7.5 } }>
              <ProjectGrid
                title="Upcoming projects"
                projects={ upcomingFilteredProjects }
              />
            </Box>
          ) }

          { previousFilteredProjects.length > 0 && (
            <Box mb={ { xs: 5, sm: 7.5 } }>
              <ProjectGrid
                title="Previous projects"
                projects={ previousFilteredProjects }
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
