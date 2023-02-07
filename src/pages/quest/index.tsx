import { useEffect, useState, useRef, useMemo } from "react";
import { useContextSelector } from "use-context-selector";
import { useLocation } from "react-router-dom";
import classnames from "classnames";
import { Box } from "@mui/material";
import { DateTime } from "luxon";
import { Helmet } from "react-helmet";

import {
  ILoyaltyProject,
  TLoyaltyTaskTitle,
  IFilterData,
  IFilterItem,
} from "@models";
import { LoggerService, HelperService } from "@services";
import { Loader } from "@components";
import { AppContext } from "@context";
import { loyaltyService } from "@api";

import { Hero } from "./components/hero";
import { ParticipateProjects } from "./components/participate-projects";
import { ActiveProjects } from "./components/active-projects";
import { PreviousProjects } from "./components/previous-projects";

import st from "./loyalty-event.module.css";

const Quest = () => {
  const componentMounted = useRef(true);
  const location = useLocation();

  const prevLocation = useContextSelector(
    AppContext,
    state => state.prevLocation,
  );
  const accountInfo = useContextSelector(
    AppContext,
    state => state.accountInfo,
  );

  const [isLoaded, setIsLoaded] = useState<boolean>(true);
  const [loyaltyAllProjects, setLoyaltyAllProjects] = useState<
    ILoyaltyProject[]
  >([]);
  const [loyaltyParticipatedProjects, setLoyaltyParticipatedProjects] =
    useState<ILoyaltyProject[]>([]);
  const [filtersData, setFiltersData] = useState<IFilterData[]>([]);

  const [changeStatus, setChangeStatus] = useState<boolean>(false);

  const [page, setPage] = useState<number>(0);

  const getLoyalty = async () => {
    setIsLoaded(false);

    try {
      const res = await loyaltyService.getLoyaltyProjectsData();

      if (componentMounted.current && res && res.data) {
        const filters = res.data.taskTypes.map(
          (filterType: TLoyaltyTaskTitle, fi: number) => {
            return {
              id: fi,
              title: filterType,
              status: false,
            };
          },
        );

        setFiltersData([
          {
            id: 1,
            title: "Tasks type",
            items: filters,
          },
        ]);

        setLoyaltyAllProjects(res.data.all);
        setLoyaltyParticipatedProjects(res.data.participated);
      }
    } catch (error: any) {
      LoggerService.error("Error during event response", error);
    } finally {
      setIsLoaded(true);
    }
  };

  const activeFilters = useMemo(() => {
    const activeFilterItem: IFilterItem[] = [];

    filtersData.forEach(filter => {
      filter.items.forEach((item: IFilterItem) => {
        if (item.status) {
          activeFilterItem.push(item);
        }
      });
    });

    return activeFilterItem;
  }, [filtersData]);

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

      if (startAt <= now) {
        current.push(project);
      }

      if (project.startAt === null) {
        tba.push(project);
      }

      if (startAt >= now) {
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

  const filteredActiveProjects = useMemo(() => {
    const filterString = activeFilters.reduce(
      (previousValue, currentValue) => `${previousValue} ${currentValue.title}`,
      "",
    );

    if (filterString === "") {
      return activeProjects;
    }

    const items: ILoyaltyProject[] = [];

    activeProjects.forEach(project => {
      const includeType = HelperService.ifInclude(
        project.taskTypes,
        filterString,
      );

      if (includeType) {
        items.push(project);
      }
    });

    return items;
  }, [activeProjects, activeFilters]);

  const participatedProjects = useMemo(() => {
    const now = DateTime.now().toUnixInteger();

    const projects = loyaltyParticipatedProjects.filter(project => {
      const projectEndDate = DateTime.fromISO(project.endAt).toUnixInteger();

      return now < projectEndDate && project.tasks.total > project.tasks.done;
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

      return (
        now >= projectEndDate ||
        (project.tasks.total === project.tasks.done && project.tasks.done > 0)
      );
    });

    const activeProjects = loyaltyAllProjects.filter(project => {
      const projectEndDate = DateTime.fromISO(project.endAt).toUnixInteger();

      return (
        now >= projectEndDate ||
        (project.tasks.total === project.tasks.done && project.tasks.done > 0)
      );
    });

    const previousProjects = [...activeProjects, ...participatedProjects];

    return previousProjects;
  }, [activeProjects, participatedProjects]);

  const handlePageUpdate = () => {
    setPage(prevState => prevState + 1)
  }

  const hasMore = useMemo(() => {
    //When API will be ready, you will can set loic
    return true
  }, [])

  useEffect(() => {
    getLoyalty();
  }, [accountInfo]);

  useEffect(() => {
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
        <title>AlphaQuest</title>
      </Helmet>

      {!isLoaded ? (
        <Loader />
      ) : (
        <>
          <Box
            component="section"
            className={classnames(st.wrapper, "c-wrap")}
            mt={5}
            mb={5}
          >
            <Box mb={5}>
              <Hero />
            </Box>

            {participatedProjects.length > 0 && (
              <Box mb={5}>
                <ParticipateProjects
                  projects={participatedProjects}
                  changeStatus={changeStatus}
                  setChangeStatus={setChangeStatus}
                />
              </Box>
            )}

            <Box mb={5}>
              <ActiveProjects
                activeFilters={activeFilters}
                filtersData={filtersData}
                projects={activeProjects}
                participatedProjects={participatedProjects}
                filteredProjects={filteredActiveProjects}
                changeStatus={changeStatus}
                setFiltersData={setFiltersData}
                setChangeStatus={setChangeStatus}
                hasMore={hasMore}
                onPageChange={handlePageUpdate}
              />
            </Box>
            <p className={'c-fs-16-22 c-fw-400 c-font-color-10'}>
              Seo text uniswap flow XRP celo maker amp fantom XRP revain. Dash stellar helium litecoin uniswap hedera dash digibyte stellar. Uniswap arweave amp celsius litecoin TRON IOTA. PancakeSwap tezos monero celo ox neo enjin filecoin. Decred bin helium avalanche tezos.
            </p>
          </Box>
        </>
      )}
    </div>
  );
};

export default Quest;
