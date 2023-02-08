import { useEffect, useState, useRef, useMemo } from "react";
import { useContextSelector } from "use-context-selector";
import { useLocation } from "react-router-dom";
import classnames from "classnames";
import { Box } from "@mui/material";
import { Helmet } from "react-helmet";
import { Trans } from "@lingui/macro";

import {
  ILoyaltyProject,
  TLoyaltyTaskTitle,
  IFilterData,
  IFilterItem,
} from "@models";
import { LoggerService, HelperService } from "@services";
import { Loader, Button, SearchInput } from "@components";
import { AppContext } from "@context";
import { loyaltyService } from "@api";

import { Hero } from "./components/hero";
import { Projects } from "./components/projects";
import { Filter } from "./components/filter";

import st from "./loyalty-event.module.css";

const Quest = () => {
  const componentMounted = useRef(true);
  const location = useLocation();
  const [isLoaded, setIsLoaded] = useState<boolean>(false);
  const [page, setPage] = useState<number>(0);
  const [allProjects, setAllProjects] = useState<ILoyaltyProject[]>([]);
  const [filtersData, setFiltersData] = useState<IFilterData[]>([]);

  const prevLocation = useContextSelector(
    AppContext,
    state => state.prevLocation,
  );

  const getProjects = async () => {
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

        setAllProjects([...res.data.all, ...res.data.participated]);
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

  const filteredProjects = useMemo(() => {
    const filterString = activeFilters.reduce(
      (previousValue, currentValue) => `${previousValue} ${currentValue.title}`,
      "",
    );

    if (filterString === "") {
      return allProjects;
    }

    const items: ILoyaltyProject[] = [];

    allProjects.forEach(project => {
      const includeType = HelperService.ifInclude(
        project.taskTypes,
        filterString,
      );

      if (includeType) {
        items.push(project);
      }
    });

    return items;
  }, [allProjects, activeFilters]);

  const handlePageUpdate = () => {
    setPage(prevState => prevState + 1);
  };

  const hasMore = useMemo(() => {
    //When API will be ready, you will can set loic
    return true;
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

            <Box
              component="h3"
              className="c-font-20-24 c-sm-font-32-38 c-fw-500 c-font-color"
              mb={2}
            >
              <Trans>Join new AlphaQuest projects</Trans>
            </Box>

            <Box className={"c-flex c-flex-items-center"} gap={1} mb={3}>
              <Filter
                activeFilters={activeFilters}
                filtersData={filtersData}
                isDisabled={filteredProjects.length === 0}
                setFiltersData={setFiltersData}
              />

              <SearchInput items={[]} onSearch={e => console.log(e)} />
            </Box>

            <Box mb={3}>
              <Projects projects={filteredProjects} />
            </Box>

            {hasMore && (
              <Box mb={5} className={"c-flex-center"}>
                <Button onClick={handlePageUpdate} style={"secondary"}>
                  <Trans>Show More</Trans>
                </Button>
              </Box>
            )}

            <p className={"c-fs-16-22 c-fw-400 c-font-color-10"}>
              <Trans>
                Seo text uniswap flow XRP celo maker amp fantom XRP revain. Dash
                stellar helium litecoin uniswap hedera dash digibyte stellar.
                Uniswap arweave amp celsius litecoin TRON IOTA. PancakeSwap
                tezos monero celo ox neo enjin filecoin. Decred bin helium
                avalanche tezos.
              </Trans>
            </p>
          </Box>
        </>
      )}
    </div>
  );
};

export default Quest;
