import { useEffect, useState, useRef, useCallback } from "react";
import { useLocation, useSearchParams } from "react-router-dom";
import { useContextSelector } from "use-context-selector";
import classnames from "classnames";
import { Box } from "@mui/material";
import { Helmet } from "react-helmet";
import { Trans } from "@lingui/macro";

import {
  ILoyaltyProjects,
  IFilterData,
  IFilterItem,
  LoyaltyProjectStatuses,
  LoyaltyProjectReward,
  LoyaltyProjectTrending,
} from "@models";
import { LoggerService } from "@services";
import { Button } from "@components";
import { AppContext } from "@context";
import { loyaltyService } from "@api";

import { Hero } from "./components/hero";
import { Projects } from "./components/projects";
import { Filter } from "./components/filter";

import st from "./loyalty-event.module.css";

const enum EFilterCategories {
  trending = "Campaings",
  rewards = "Rewards",
  status = "Statuses",
}

const anchorId = "projects";

const Quest = () => {
  const componentMounted = useRef(true);
  const location = useLocation();
  const [searchParams, setSearchParams] = useSearchParams();

  const [activeFilters, setActiveFilters] = useState<IFilterItem[]>([]);

  const filterCampaings = searchParams.get("trending") || "";
  const filterRewards = searchParams.get("reward") || "";
  const filterStatuses = searchParams.get("status") || "";
  const filterSearch = searchParams.get("search") || "";

  const [campaingsVal, setCampaingsVal] = useState<string>(filterCampaings);
  const [rewardsVal, setRewardsVal] = useState<string>(filterRewards);
  const [statusesVal, setStatusesVal] = useState<string>(filterStatuses);
  const [searchVal, setSearchVal] = useState<string>(filterSearch);

  const [inputValue, setInputValue] = useState<string>(filterSearch);
  const [searchValues, setSearchValues] = useState<string[]>([]);

  const [isLoaded, setIsLoaded] = useState<boolean>(true);
  const [isMoreLoaded, setIsMoreLoaded] = useState<boolean>(true);
  const [allProjects, setAllProjects] = useState<ILoyaltyProjects[]>([]);

  const [currentPage, setCurrentPage] = useState<number>(1);
  const [hasMore, setHasMore] = useState<boolean>(false);

  const [filtersData, setFiltersData] = useState<IFilterData[]>([
    {
      id: 1,
      title: EFilterCategories.trending,
      items: [
        {
          id: 1,
          title: LoyaltyProjectTrending.Trending,
          status: filterCampaings.includes(
            LoyaltyProjectTrending.Trending.toLowerCase(),
          ),
        },
        {
          id: 2,
          title: LoyaltyProjectTrending.Newest,
          status: filterCampaings.includes(
            LoyaltyProjectTrending.Newest.toLowerCase(),
          ),
        },
      ],
    },
    {
      id: 2,
      title: EFilterCategories.rewards,
      items: [
        {
          id: 3,
          title: LoyaltyProjectReward.Token,
          status: filterRewards.includes(
            LoyaltyProjectReward.Token.toLowerCase(),
          ),
        },
        {
          id: 4,
          title: LoyaltyProjectReward.NFT,
          status: filterRewards.includes(
            LoyaltyProjectReward.NFT.toLowerCase(),
          ),
        },
        {
          id: 5,
          title: LoyaltyProjectReward.Whitelist,
          status: filterRewards.includes(
            LoyaltyProjectReward.Whitelist.toLowerCase(),
          ),
        },
      ],
    },
    {
      id: 3,
      title: EFilterCategories.status,
      items: [
        {
          id: 6,
          title: LoyaltyProjectStatuses.Participating,
          status: filterStatuses.includes(
            LoyaltyProjectStatuses.Participating.toLowerCase(),
          ),
        },
        {
          id: 7,
          title: LoyaltyProjectStatuses.Expired,
          status: filterStatuses.includes(
            LoyaltyProjectStatuses.Expired.toLowerCase(),
          ),
        },
        {
          id: 8,
          title: LoyaltyProjectStatuses.Soon,
          status: filterStatuses.includes(
            LoyaltyProjectStatuses.Soon.toLowerCase(),
          ),
        },
        {
          id: 9,
          title: LoyaltyProjectStatuses.Active,
          status: filterStatuses.includes(
            LoyaltyProjectStatuses.Active.toLowerCase(),
          ),
        },
      ],
    },
  ]);

  const prevLocation = useContextSelector(
    AppContext,
    state => state.prevLocation,
  );

  const handleMore = async () => {
    setIsMoreLoaded(false);

    const newPage = currentPage + 1;
    setCurrentPage(newPage);

    const params: { [key: string]: string } = {
      page: `${newPage}`,
    };

    if (campaingsVal) {
      params.trending = campaingsVal;
    }

    if (rewardsVal) {
      params.reward = rewardsVal;
    }

    if (statusesVal) {
      params.status = statusesVal;
    }

    if (searchVal) {
      params.search = searchVal;
    }

    setSearchParams(params);

    try {
      const { data } = await loyaltyService.getLoyaltyProjectsData(params);

      if (componentMounted.current && data) {
        setAllProjects([...allProjects, ...data.loyaltyProjects]);
      }

      setHasMore(data.isShowMore);
    } catch (error: any) {
      LoggerService.error("Error during event response", error);
    } finally {
      setIsMoreLoaded(true);
    }
  };

  const getProjects = async () => {
    setIsLoaded(false);
    const params: { [key: string]: string } = {
      page: `${currentPage}`,
    };

    if (campaingsVal) {
      params.trending = campaingsVal;
    }

    if (rewardsVal) {
      params.reward = rewardsVal;
    }

    if (statusesVal) {
      params.status = statusesVal;
    }

    if (searchVal) {
      params.search = searchVal;
    }

    setSearchParams(params);

    try {
      const { data } = await loyaltyService.getLoyaltyProjectsData(params);

      if (componentMounted.current && data) {
        setAllProjects(data.loyaltyProjects);
      }

      setSearchValues(data.projectsTitle);

      setHasMore(data.isShowMore);
    } catch (error: any) {
      LoggerService.error("Error during event response", error);
    } finally {
      setIsLoaded(true);
    }
  };

  const handleFiltersChange = useCallback(() => {
    const activeFilterItem: IFilterItem[] = [];
    let postTrending = "";
    let postReward = "";
    let postStatus = "";

    filtersData.forEach(filter => {
      filter.items.forEach((item: IFilterItem) => {
        if (item.status) {
          activeFilterItem.push({ ...item, category: filter.title });

          if (filter.title === EFilterCategories.trending) {
            if (postTrending === "") {
              postTrending = postTrending.concat("", item.title.toLowerCase());
            } else {
              postTrending = postTrending.concat(",", item.title.toLowerCase());
            }
          }

          if (filter.title === EFilterCategories.rewards) {
            if (postReward === "") {
              postReward = postReward.concat("", item.title.toLowerCase());
            } else {
              postReward = postReward.concat(",", item.title.toLowerCase());
            }
          }

          if (filter.title === EFilterCategories.status) {
            if (postStatus === "") {
              postStatus = postStatus.concat("", item.title.toLowerCase());
            } else {
              postStatus = postStatus.concat(",", item.title.toLowerCase());
            }
          }
        }
      });
    });

    setCampaingsVal(postTrending);
    setRewardsVal(postReward);
    setStatusesVal(postStatus);

    setCurrentPage(1);
    setActiveFilters(activeFilterItem);
  }, [filtersData]);

  useEffect(() => {
    handleFiltersChange();
  }, [filtersData]);

  useEffect(() => {
    getProjects();
  }, [campaingsVal, rewardsVal, statusesVal, searchVal]);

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
            filtersData={filtersData}
            activeFilters={activeFilters}
            searchInput={true}
            inputValue={inputValue}
            searchItems={searchValues}
            setInputValue={setInputValue}
            setFiltersData={setFiltersData}
            onSearch={setSearchVal}
          />
        </Box>

        {searchVal && (
          <Box
            component="p"
            id={anchorId}
            className="c-font-20-24 c-font-color"
            mb={3}
          >
            {allProjects.length} <Trans>results found for</Trans> "{searchVal}"
          </Box>
        )}

        <Box mb={3}>
          <Projects projects={allProjects} isLoaded={isLoaded} />
        </Box>

        {hasMore && isLoaded && (
          <Box mb={5} className={"c-flex-center"}>
            <Button
              style={"secondary"}
              loading={!isMoreLoaded}
              disabled={!isMoreLoaded}
              onClick={handleMore}
            >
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
