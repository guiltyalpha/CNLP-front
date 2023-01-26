import { useRef, useState, useEffect, useMemo } from "react";
import { useContextSelector } from "use-context-selector";
import { Box } from "@mui/material";
import { Helmet } from "react-helmet";
import { useLocation } from "react-router-dom";

import { HelperService, LoggerService } from "@services";
import { WagmiContext, ApiContext, AppContext } from "@context";
import { IProjects, IFilterItem, IFilterData } from "@models";
import { Loader } from "@components";

import { ProjectGrid } from "./components/project-grid";
import { Filter } from "./components/filter";

import st from "./launcher.module.css";

export const Launcher = () => {
  const componentMounted = useRef(true);
  const location = useLocation();

  const getHomeProjectsData = useContextSelector(
    ApiContext,
    (state) => state.getHomeProjectsData
  );
  const prevLocation = useContextSelector(
    AppContext,
    (state) => state.prevLocation
  );

  const networks = useContextSelector(WagmiContext, (state) => state.networks);

  const [isLoaded, setIsLoaded] = useState<boolean>(false);
  const [liveProjects, setLiveProjects] = useState<IProjects[]>([]);
  const [previousProjects, setPreviousProjects] = useState<IProjects[]>([]);
  const [upcomingProjects, setUpcomingProjects] = useState<IProjects[]>([]);
  const [filtersData, setFiltersData] = useState<IFilterData[]>([]);

  const getProjects = async () => {
    if (!networks || !getHomeProjectsData) {
      return;
    }

    const networksList = networks.map((network, i) => {
      return {
        id: i + 7,
        title: network.name,
        status: false,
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
            status: false,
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
            status: false,
          },
          {
            id: 4,
            title: "Ended",
            status: false,
          },
          {
            id: 5,
            title: "Whitelisting Open",
            status: false,
          },
          {
            id: 6,
            title: "Whitelisting Closed",
            status: false,
          },
        ],
      },
      {
        id: 3,
        title: "Network",
        items: networksList,
      },
    ];

    setFiltersData(filterTypes);

    try {
      const { data: allProjects } = await getHomeProjectsData();
      const groupedProjects = HelperService.groupProjects(
        allProjects,
        networks
      );
      const sortedProjects = HelperService.sortProjects(groupedProjects);

      if (componentMounted.current) {
        setLiveProjects(sortedProjects.liveProjects);
        setUpcomingProjects(sortedProjects.upcomingProjects);
        setPreviousProjects(sortedProjects.previousProjects);
        setIsLoaded(true);
      }
    } catch (err: any) {
      LoggerService.error(
        "Error during getting projects on launcher page",
        err
      );
    } finally {
      setIsLoaded(true);
    }
  };

  const activeFilters = useMemo(() => {
    const activeFilterItem: IFilterItem[] = [];

    filtersData.forEach((filter) => {
      filter.items.forEach((item: IFilterItem) => {
        if (item.status) {
          activeFilterItem.push({ ...item, category: filter.title });
        }
      });
    });

    return activeFilterItem;
  }, [filtersData]);

  const filters = useMemo(() => {
    const selectedFilters: {
      category: string[];
      status: string[];
      network: string[];
    } = {
      category: [],
      status: [],
      network: [],
    };

    activeFilters.forEach((filterItem) => {
      if (filterItem.category === "Category") {
        selectedFilters.category.push(filterItem.title);
      }

      if (filterItem.category === "Status") {
        selectedFilters.status.push(filterItem.title);
      }

      if (filterItem.category === "Network") {
        selectedFilters.network.push(filterItem.title);
      }
    });

    return selectedFilters;
  }, [activeFilters]);

  const checkItems = (projects: IProjects[]) => {
    const items: IProjects[] = [];

    projects.forEach((project) => {
      const projectCategory = project.isNFT ? "NFT sale" : "Token sale";

      let includeCategory = true;
      let includeStatus = true;
      let includeNetwork = true;

      if (filters.category.length > 0) {
        includeCategory = HelperService.ifInclude(
          filters.category,
          projectCategory
        );
      }

      if (filters.status.length > 0 && project.status) {
        includeStatus = HelperService.ifInclude(filters.status, project.status);
      }

      if (filters.network.length > 0) {
        includeNetwork = HelperService.ifInclude(
          filters.network,
          project.network.networkName
        );
      }

      if (includeCategory && includeStatus && includeNetwork) {
        items.push(project);
      }
    });

    return items;
  };

  const liveFilteredProjects = useMemo(() => {
    if (
      filters.category.length === 0 &&
      filters.status.length === 0 &&
      filters.network.length === 0
    ) {
      return liveProjects;
    }

    const items = checkItems(liveProjects);

    return items;
  }, [liveProjects, filters, activeFilters]);

  const upcomingFilteredProjects = useMemo(() => {
    if (
      filters.category.length === 0 &&
      filters.status.length === 0 &&
      filters.network.length === 0
    ) {
      return upcomingProjects;
    }

    const items = checkItems(upcomingProjects);

    return items;
  }, [upcomingProjects, filters, activeFilters]);

  const previousFilteredProjects = useMemo(() => {
    if (
      filters.category.length === 0 &&
      filters.status.length === 0 &&
      filters.network.length === 0
    ) {
      return previousProjects;
    }

    const items = checkItems(previousProjects);

    return items;
  }, [previousProjects, filters, activeFilters]);

  useEffect(() => {
    getProjects();

    return () => {
      componentMounted.current = false;

      if (prevLocation) {
        prevLocation.current = location.pathname;
      }
    };
  }, []);

  return (
    <div className="background-other">
      <Helmet>
        <title>AlphaLauncher</title>
      </Helmet>
      {isLoaded ? (
        <Box
          className="c-wrap"
          component="section"
          mt={{ xs: 3, sm: 5 }}
          sx={{ flex: 1 }}
        >
          <Box className={st.header} mb={{ xs: 3, sm: 5 }}>
            <Box
              component="h3"
              className="c-font-20-24 c-sm-font-32-38 c-fw-500 c-font-color"
              mb={3}
            >
              AlphaLauncher
            </Box>

            <Filter
              activeFilters={activeFilters}
              filtersData={filtersData}
              setFiltersData={setFiltersData}
            />
          </Box>

          {liveFilteredProjects.length > 0 && (
            <Box mb={{ xs: 5, sm: 7.5 }}>
              <ProjectGrid title="Live" projects={liveFilteredProjects} />
            </Box>
          )}

          {upcomingFilteredProjects.length > 0 && (
            <Box mb={{ xs: 5, sm: 7.5 }}>
              <ProjectGrid
                title="Upcoming projects"
                projects={upcomingFilteredProjects}
              />
            </Box>
          )}

          {previousFilteredProjects.length > 0 && (
            <Box mb={{ xs: 5, sm: 7.5 }}>
              <ProjectGrid
                title="Previous projects"
                projects={previousFilteredProjects}
              />
            </Box>
          )}
        </Box>
      ) : (
        <Loader />
      )}
      ;
    </div>
  );
};
