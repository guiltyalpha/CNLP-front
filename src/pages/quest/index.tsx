import { useEffect, useState, useCallback } from "react";
import { useLocation, useSearchParams } from "react-router-dom";
import { useContextSelector } from "use-context-selector";
import classnames from "classnames";
import { Box } from "@mui/material";
import { Helmet } from "react-helmet";
import { t, Trans } from "@lingui/macro";

import {
  ILoyaltyProjects,
  LoyaltyProjectStatuses,
  LoyaltyProjectReward,
  LoyaltyProjectTrending,
  ISelect,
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
  trending = "Campaigns",
  rewards = "Rewards",
  status = "Statuses",
}

const anchorId = "projects";

const Quest = () => {
  const location = useLocation();
  const [searchParams, setSearchParams] = useSearchParams();

  const campaingsSelectData: ISelect = {
    title: t({ id: "Campaigns", message: "Campaigns" }),
    items: [
      {
        id: 1,
        title: t({ id: "Trending", message: "Trending" }),
        value: LoyaltyProjectTrending.Trending.toLowerCase(),
      },
      {
        id: 2,
        title: t({ id: "Newest", message: "Newest" }),
        value: LoyaltyProjectTrending.Newest.toLowerCase(),
      },
    ],
  };

  const rewardsSelectData: ISelect = {
    title: t({ id: "Rewards", message: "Rewards" }),
    items: [
      {
        id: 3,
        title: t({ id: "Token", message: "Token" }),
        value: LoyaltyProjectReward.Token.toLowerCase(),
      },
      {
        id: 4,
        title: LoyaltyProjectReward.NFT,
        value: LoyaltyProjectReward.NFT.toLowerCase(),
      },
      {
        id: 5,
        title: t({ id: "Whitelist", message: "Whitelist" }),
        value: LoyaltyProjectReward.Whitelist.toLowerCase(),
      },
    ],
  };

  const statusesSelectData: ISelect = {
    title: t({ id: "Statuses", message: "Statuses" }),
    items: [
      {
        id: 6,
        title: t({ id: "Participating", message: "Participating" }),
        value: LoyaltyProjectStatuses.Participating.toLowerCase(),
      },
      {
        id: 7,
        title: t({ id: "Expired", message: "Expired" }),
        value: LoyaltyProjectStatuses.Expired.toLowerCase(),
      },
      {
        id: 8,
        title: t({ id: "Soon", message: "Soon" }),
        value: LoyaltyProjectStatuses.Soon.toLowerCase(),
      },
      {
        id: 9,
        title: t({ id: "Active", message: "Active" }),
        value: LoyaltyProjectStatuses.Active.toLowerCase(),
      },
    ],
  };

  const [isLoaded, setIsLoaded] = useState<boolean>(true);
  const [isMoreLoaded, setIsMoreLoaded] = useState<boolean>(true);
  const [allProjects, setAllProjects] = useState<ILoyaltyProjects[]>([]);
  const [currentPage, setCurrentPage] = useState<number | null>(1);
  const [hasMore, setHasMore] = useState<boolean>(false);
  const [searchCount, setSearchCount] = useState<number | null>(null);

  const [campaingsValues, setCampaingsValues] = useState<string[]>([]);
  const [rewardsValues, setRewardsValues] = useState<string[]>([]);
  const [statusesValues, setStatusesValues] = useState<string[]>([]);
  const [isInit, setIsInit] = useState<boolean>(false);

  const [searchVal, setSearchVal] = useState<string>("");

  const [inputValue, setInputValue] = useState<string>("");
  const [searchValues, setSearchValues] = useState<string[]>([]);

  const prevLocation = useContextSelector(
    AppContext,
    state => state.prevLocation,
  );

  const init = () => {
    const campaings = searchParams.get("trending") || "";
    const rewards = searchParams.get("reward") || "";
    const statuses = searchParams.get("status") || "";
    const search = searchParams.get("search") || "";

    if (campaings !== "") {
      setCampaingsValues(campaings.split(","));
    } else {
      setCampaingsValues([]);
    }

    if (rewards !== "") {
      setRewardsValues(rewards.split(","));
    } else {
      setRewardsValues([]);
    }

    if (statuses !== "") {
      setStatusesValues(statuses.split(","));
    } else {
      setStatusesValues([]);
    }

    if (search !== "") {
      setSearchVal(search);
      setInputValue(search);
    } else {
      setSearchVal("");
      setInputValue("");
    }

    setIsInit(true);
  };

  const handleCLearAllFilters = useCallback(() => {
    setCampaingsValues([]);
    setRewardsValues([]);
    setStatusesValues([]);
  }, []);

  useEffect(() => {
    if (isInit) {
      setCurrentPage(1);
      getProjects("regular");
    }
  }, [campaingsValues, rewardsValues, statusesValues]);

  const handleOnSearch = (v?: string) => {
    setCurrentPage(1);
    handleCLearAllFilters();
    setSearchVal(v || "");
  };

  const getProjects = async (type: "more" | "regular") => {
    const params: { [key: string]: string } = {};

    if (type === "more") {
      setIsMoreLoaded(false);

      if (currentPage) {
        const newPage = currentPage + 1;
        setCurrentPage(newPage);

        params.page = `${newPage}`;
      }
    }

    if (type === "regular") {
      setIsLoaded(false);

      if (currentPage) {
        params.page = `${currentPage}`;
      }
    }

    if (campaingsValues && campaingsValues.length > 0) {
      params.trending = campaingsValues.join(",");
    }

    if (rewardsValues && rewardsValues.length > 0) {
      params.reward = rewardsValues.join(",");
    }

    if (statusesValues && statusesValues.length > 0) {
      params.status = statusesValues.join(",");
    }

    if (searchVal) {
      params.search = searchVal;
    }

    setSearchParams(params);

    try {
      const { data } = await loyaltyService.getLoyaltyProjectsData(params);

      if (data && type === "more") {
        setAllProjects([...allProjects, ...data.loyaltyProjects]);
      }

      if (data && type === "regular") {
        setAllProjects(data.loyaltyProjects);
      }

      setSearchCount(data.searchCount);
      setSearchValues(data.projectsTitle);
      setHasMore(data.isShowMore);
    } catch (error: any) {
      LoggerService.error("Error during event response", error);
    } finally {
      if (type === "more") {
        setIsMoreLoaded(true);
      } else {
        setIsLoaded(true);
      }
    }
  };

  useEffect(() => {
    init();

    return () => {
      setIsInit(false);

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
          mb={{
            xs:
              campaingsValues.length > 0 ||
              rewardsValues.length > 0 ||
              statusesValues.length > 0
                ? 2
                : 3,
          }}
        >
          <Filter
            className={st.filter}
            campaingsValues={campaingsValues}
            setCampaingsValues={setCampaingsValues}
            campaingsSelectData={campaingsSelectData}
            rewardsValues={rewardsValues}
            setRewardsValues={setRewardsValues}
            rewardsSelectData={rewardsSelectData}
            statusesValues={statusesValues}
            setStatusesValues={setStatusesValues}
            statusesSelectData={statusesSelectData}
            handleCLearAllFilters={handleCLearAllFilters}
            searchInput={true}
            searchItems={searchValues}
            inputValue={inputValue}
            setInputValue={setInputValue}
            onSearch={handleOnSearch}
          />
        </Box>

        {searchVal && searchCount !== null && (
          <Box
            component="p"
            id={anchorId}
            className="c-font-20-24 c-font-color"
            mb={3}
          >
            {searchCount} <Trans>results found for</Trans> "{searchVal}"
          </Box>
        )}

        <Box mb={3}>
          <Projects projects={allProjects} isLoaded={isLoaded} />
        </Box>

        {hasMore && isLoaded && (
          <Box className={"c-flex-center"}>
            <Button
              style={"secondary"}
              loading={!isMoreLoaded}
              disabled={!isMoreLoaded}
              onClick={() => getProjects("more")}
            >
              <Trans>Show More</Trans>
            </Button>
          </Box>
        )}
      </Box>
    </div>
  );
};

export default Quest;
