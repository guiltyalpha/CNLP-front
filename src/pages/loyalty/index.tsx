import { useEffect, useState, useRef, useMemo } from "react";
import { useContextSelector } from "use-context-selector";
import classnames from "classnames";
import { Box } from "@mui/material";
import { DateTime } from "luxon";
import { Helmet } from "react-helmet";

import { ILoyaltyProject, TLoyaltyTaskTitle, IFilterData, IFilterItem } from "@models";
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
  const [filtersData, setFiltersData] = useState<IFilterData[]>([]);

  const [changeStatus, setChangeStatus] = useState<boolean>(false);

  const getLoyalty = async () => {
    if(!getLoyaltyProjectsData) {
      return;
    }

    setIsLoaded(false);

    try {
      const { data: loyaltyProjects } = await getLoyaltyProjectsData();

      if (componentMounted.current) {
        const filters = loyaltyProjects.taskTypes.map((filterType: TLoyaltyTaskTitle, fi: number) => {
          return {
            id: fi,
            title: filterType,
            status: false
          };
        });

        setFiltersData([
          {
            id: 1,
            title: "Tasks type",
            items: filters
          }
        ]);

        setLoyaltyAllProjects(loyaltyProjects.all);
        setLoyaltyParticipatedProjects(loyaltyProjects.participated);
      }
    } catch (error: any) {
      LoggerService.error("Error during event response", error);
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

  const activeProjects = useMemo(() => {
    const filterString = activeFilters.reduce((previousValue, currentValue) => `${previousValue} ${currentValue.title}`, "");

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

      function ifInclude(array: string[], string: string) {
        try {
          array.forEach(item => {
            const include = string.includes(item);

            if(include) {
              throw(true);
            }
          });

          return false;
        } catch (val) {
          return true;
        }
      }

      if(startAt <= now) {
        if(filterString === "") {
          current.push(project);
        } else {
          const includeType = ifInclude(project.taskTypes, filterString);

          if(includeType) {
            current.push(project);
          }
        }
      }

      if(project.startAt === null) {
        if(filterString === "") {
          tba.push(project);
        } else {
          const includeType = ifInclude(project.taskTypes, filterString);

          if(includeType) {
            tba.push(project);
          }
        }
      }

      if(startAt >= now) {
        if(filterString === "") {
          future.push(project);
        } else {
          const includeType = ifInclude(project.taskTypes, filterString);

          if(includeType) {
            future.push(project);
          }
        }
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
  }, [loyaltyAllProjects, changeStatus, activeFilters]);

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
      <Helmet>
        <title>AlphaLoyalty</title>
      </Helmet>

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

            <Box mb={ 5 }>
              <ActiveProjects
                activeFilters={ activeFilters }
                filtersData={ filtersData }
                projects={ activeProjects }
                changeStatus={ changeStatus }
                setFiltersData={ setFiltersData }
                setChangeStatus={ setChangeStatus }
              />
            </Box>

            { previousProjects.length > 0 && (
              <PreviousProjects projects={ previousProjects }/>
            ) }
          </Box>
        </>
      ) }
    </>
  );
};
