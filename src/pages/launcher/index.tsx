import { useRef, useState, useEffect, useMemo, useCallback } from "react";
import { useContextSelector } from "use-context-selector";
import { Box } from "@mui/material";
import { Helmet } from "react-helmet";
import { useLocation } from "react-router-dom";
import { Trans } from "@lingui/macro";

import { HelperService, LoggerService } from "@services";
import { WagmiContext, AppContext } from "@context";
import { IProjects, INetwork, ISelect } from "@models";
import { Loader } from "@components";
import { homeService } from "@api";

import { ProjectGrid } from "./components/project-grid";
import { Filter } from "./components/filter";

import st from "./launcher.module.css";

const Launcher = () => {
  const componentMounted = useRef(true);
  const location = useLocation();

  const prevLocation = useContextSelector(
    AppContext,
    state => state.prevLocation,
  );

  const networks = useContextSelector(WagmiContext, state => state.networks);

  const [isLoaded, setIsLoaded] = useState<boolean>(false);
  const [liveProjects, setLiveProjects] = useState<IProjects[]>([]);
  const [previousProjects, setPreviousProjects] = useState<IProjects[]>([]);
  const [upcomingProjects, setUpcomingProjects] = useState<IProjects[]>([]);

  const [categoryValues, setCategoryValues] = useState<string[]>([]);
  const [networksValues, setNetworksValues] = useState<string[]>([]);
  const [statusValues, setStatusValues] = useState<string[]>([]);

  const categorySelectData: ISelect = useMemo(() => {
    return {
      title: "Category",
      items: [
        {
          id: 1,
          title: "Token sale",
          value: "token sale",
        },
        {
          id: 2,
          title: "NFT sale",
          value: "nft sale",
        },
      ],
    };
  }, []);

  const statusSelectData: ISelect = useMemo(() => {
    return {
      title: "Status",
      items: [
        {
          id: 1,
          title: "Sale",
          value: "Sale",
        },
        {
          id: 2,
          title: "Ended",
          value: "Ended",
        },
        {
          id: 3,
          title: "Whitelisting Open",
          value: "Whitelisting Open",
        },
        {
          id: 4,
          title: "Whitelisting Closed",
          value: "Whitelisting Closed",
        },
      ],
    };
  }, []);

  const networksSelectData: ISelect = useMemo(() => {
    if (!networks) {
      return {
        id: 3,
        title: "Network",
        items: [],
      };
    }

    return {
      id: 3,
      title: "Network",
      items: networks.map((network: INetwork) => ({
        id: network.chainId,
        title: network.name,
        value: network.name,
      })),
    };
  }, [networks]);

  const checkItems = (projects: IProjects[]) => {
    const items: IProjects[] = [];

    projects.forEach(project => {
      const projectCategory = project.isNFT ? "nft sale" : "token sale";

      let includeCategory = true;
      let includeStatus = true;
      let includeNetwork = true;

      if (categoryValues.length > 0) {
        includeCategory = HelperService.ifInclude(
          categoryValues,
          projectCategory,
        );
      }

      if (statusValues.length > 0 && project.status) {
        includeStatus = HelperService.ifInclude(statusValues, project.status);
      }

      if (networksValues.length > 0) {
        includeNetwork = HelperService.ifInclude(
          networksValues,
          project.network.networkName,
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
      categoryValues.length === 0 &&
      statusValues.length === 0 &&
      networksValues.length === 0
    ) {
      return liveProjects;
    }

    const items = checkItems(liveProjects);

    return items;
  }, [liveProjects, categoryValues, networksValues, statusValues]);

  const upcomingFilteredProjects = useMemo(() => {
    if (
      categoryValues.length === 0 &&
      statusValues.length === 0 &&
      networksValues.length === 0
    ) {
      return upcomingProjects;
    }

    const items = checkItems(upcomingProjects);

    return items;
  }, [upcomingProjects, categoryValues, networksValues, statusValues]);

  const previousFilteredProjects = useMemo(() => {
    if (
      categoryValues.length === 0 &&
      statusValues.length === 0 &&
      networksValues.length === 0
    ) {
      return previousProjects;
    }

    const items = checkItems(previousProjects);

    return items;
  }, [previousProjects, categoryValues, networksValues, statusValues]);

  const getProjects = async () => {
    if (!networks) {
      return;
    }

    try {
      const { data: allProjects } = await homeService.getHomeProjectsData();
      const groupedProjects = HelperService.groupProjects(
        allProjects,
        networks,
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
        err,
      );
    } finally {
      setIsLoaded(true);
    }
  };

  const handleCLearAllFilters = useCallback(() => {
    setCategoryValues([]);
    setNetworksValues([]);
    setStatusValues([]);
  }, []);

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
              <Trans>AlphaLauncher</Trans>
            </Box>

            <Filter
              categoryValues={categoryValues}
              setCategoryValues={setCategoryValues}
              categorySelectData={categorySelectData}
              networksValues={networksValues}
              setNetworksValues={setNetworksValues}
              networksSelectData={networksSelectData}
              statusValues={statusValues}
              setStatusValues={setStatusValues}
              statusSelectData={statusSelectData}
              handleCLearAllFilters={handleCLearAllFilters}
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

export default Launcher;
