import { useEffect, useState, useRef, useMemo } from "react";
import { useContextSelector } from "use-context-selector";
import { useLocation } from "react-router-dom";
import classnames from "classnames";
import { Box } from "@mui/material";
import { Helmet } from "react-helmet";
import { Trans } from "@lingui/macro";

import { ILoyaltyProject, IFilterData, IFilterItem } from "@models";
import { LoggerService } from "@services";
import { Button } from "@components";
import { AppContext } from "@context";
import { loyaltyService } from "@api";

import { Hero } from "./components/hero";
import { Projects } from "./components/projects";
import { Filter } from "./components/filter";

import st from "./loyalty-event.module.css";

const enum EFilterCategories {
  campaings = "Campaings",
  rewards = "Rewards",
  statuses = "Statuses",
}

const anchorId = "projects";

const Quest = () => {
  const componentMounted = useRef(true);
  const location = useLocation();
  const [isLoaded, setIsLoaded] = useState<boolean>(false);
  const [page, setPage] = useState<number>(0);
  const [hasMore, setHasMore] = useState<boolean>(false);
  const [allProjects, setAllProjects] = useState<ILoyaltyProject[]>([]);
  const [searchVal, setSearchVal] = useState<string>("");
  const [filtersData, setFiltersData] = useState<IFilterData[]>([
    {
      id: 1,
      title: EFilterCategories.campaings,
      items: [
        {
          id: 1,
          title: "Trending",
          status: false,
        },
        {
          id: 2,
          title: "Newest",
          status: false,
        },
      ],
    },
    {
      id: 2,
      title: EFilterCategories.rewards,
      items: [
        {
          id: 3,
          title: "Token",
          status: false,
        },
        {
          id: 4,
          title: "NFT",
          status: false,
        },
        {
          id: 5,
          title: "Whitelist",
          status: false,
        },
      ],
    },
    {
      id: 3,
      title: EFilterCategories.statuses,
      items: [
        {
          id: 6,
          title: "Participating",
          status: false,
        },
        {
          id: 7,
          title: "Expired",
          status: false,
        },
        {
          id: 8,
          title: "Soon",
          status: false,
        },
        {
          id: 9,
          title: "Done",
          status: false,
        },
      ],
    },
  ]);

  const prevLocation = useContextSelector(
    AppContext,
    state => state.prevLocation,
  );

  const getProjects = async () => {
    setIsLoaded(false);

    try {
      const res = await loyaltyService.getLoyaltyProjectsData();

      if (componentMounted.current && res && res.data) {
        setAllProjects([...res.data.all, ...res.data.participated]);
      }
    } catch (error: any) {
      LoggerService.error("Error during event response", error);
    } finally {
      setTimeout(() => {
        setIsLoaded(true);
      }, 100);
    }
  };

  const activeFilters = useMemo(() => {
    const activeFilterItem: IFilterItem[] = [];

    filtersData.forEach(filter => {
      filter.items.forEach((item: IFilterItem) => {
        if (item.status) {
          activeFilterItem.push({ ...item, category: filter.title });
        }
      });
    });

    return activeFilterItem;
  }, [filtersData]);

  const handlePageUpdate = () => {
    setPage(prevState => prevState + 1);
  };

  useEffect(() => {
    getProjects();

    return () => {
      componentMounted.current = false;

      if (prevLocation) {
        prevLocation.current = location.pathname;
      }
    };
  }, [searchVal, activeFilters]);

  return (
    <div className="background-other">
      <Helmet>
        <title>AlphaQuest</title>
      </Helmet>

      <Box
        component="section"
        className={classnames(st.wrapper, "c-wrap")}
        mt={5}
        mb={5}
      >
        <Box mb={5}>
          <Hero anchorId={anchorId} />
        </Box>

        <Box
          component="h3"
          id={anchorId}
          className="c-font-20-24 c-sm-font-32-38 c-fw-500 c-font-color"
          mb={2}
        >
          <Trans>Join new AlphaQuest projects</Trans>
        </Box>

        <Box
          className={"c-flex c-flex-items-center"}
          gap={1}
          mb={{ xs: activeFilters.length > 0 ? 2 : 3 }}
        >
          <Filter
            className={st.filter}
            activeFilters={activeFilters}
            filtersData={filtersData}
            setFiltersData={setFiltersData}
            searchInput={true}
            onSearch={setSearchVal}
          />
        </Box>

        <Box mb={3}>
          <Projects projects={allProjects} isLoaded={isLoaded} />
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
            Uniswap arweave amp celsius litecoin TRON IOTA. PancakeSwap tezos
            monero celo ox neo enjin filecoin. Decred bin helium avalanche
            tezos.
          </Trans>
        </p>
      </Box>
    </div>
  );
};

export default Quest;
