import { useEffect, useState, useRef, useMemo } from "react";
import { useContextSelector } from "use-context-selector";
import { useParams, useLocation } from "react-router-dom";
import classnames from "classnames";
import { Box } from "@mui/material";
import { DateTime } from "luxon";
import { Helmet } from "react-helmet";

import {
  ILoyaltyProject,
  ILoyaltyTask,
  ILoyaltyTaskPoints,
  IScore,
} from "@models";
import { AppContext } from "@context";
import { LoggerService } from "@services";
import { Loader } from "@components";
import { loyaltyService } from "@api";
import { IPrize } from "@models";

import { Header } from "./components/header";
import { Tasks } from "./components/tasks";
import { StickyMenu } from "./components/sticky-menu";
import { Scoreboard } from "./components/scoreboard";

import st from "./loyalty.module.css";

const QuestProject = () => {
  const componentMounted = useRef(true);
  const { id } = useParams();
  const location = useLocation();

  const userPrizePool: IPrize[] = [
    {
      title: "112",
      subTitle: "USDT",
    },
    {
      title: "78",
      subTitle: "NFT",
    },
    {
      title: "40",
      subTitle: "AQ",
    },
    {
      title: "W",
    },
  ];

  const projectPrizePool: IPrize[] = [
    {
      place: "1",
      title: "$60 + 800SKG",
    },
    {
      place: "2",
      title: "$40 + 400SKG",
    },
    {
      place: "3",
      title: "$30 + 200SKG",
    },
    {
      place: "4-10",
      title: "$10 + 100SKG",
    },
    {
      place: "11-20",
      title: "100SKG",
    },
  ];

  const prevLocation = useContextSelector(
    AppContext,
    state => state.prevLocation,
  );
  const accountInfo = useContextSelector(
    AppContext,
    state => state.accountInfo,
  );

  const [isLoaded, setIsLoaded] = useState<boolean>(false);
  const [isScoresLoaded, setIsScoresLoaded] = useState<boolean>(false);
  const [isShowDetails, setIsShowDetails] = useState<boolean>(false);

  const [scores, setScores] = useState<IScore[]>([]);
  const [projectData, setProjectData] = useState<ILoyaltyProject | null>(null);
  const [localTasksData, setLocalTasksData] = useState<ILoyaltyTask[]>([]);
  const [localPoints, setLocalPoints] = useState<ILoyaltyTaskPoints>({
    total: 0,
    available: 0,
    earned: 0,
  });

  const projectSoonStatus = useMemo(() => {
    if (!projectData) {
      return false;
    }

    const now = DateTime.now().toMillis();
    const start = projectData.startAt
      ? DateTime.fromISO(`${projectData.startAt}`).toUTC().toMillis()
      : null;

    if (!start) {
      return true;
    }

    if (now < start) {
      return true;
    }

    return false;
  }, [projectData]);

  const projectExpiredStatus = useMemo(() => {
    if (!projectData) {
      return {
        status: false,
        date: "",
      };
    }

    const now = DateTime.now().toMillis();
    const end = projectData.endAt
      ? DateTime.fromISO(`${projectData.endAt}`).toUTC().toMillis()
      : null;

    if (end && now > end) {
      return {
        status: true,
        date: projectData.endAt,
      };
    }

    return {
      status: false,
      date: "",
    };
  }, [projectData]);

  const getProjectData = async () => {
    if (!id) {
      return;
    }

    try {
      const res = await loyaltyService.getLoyaltyProjectData(id);

      if (res && res.data) {
        setProjectData(res.data);
        setLocalTasksData(res.data.loyaltyTasks);
        setLocalPoints(res.data.points);
      }
    } catch (error: any) {
      LoggerService.error("Failed during get project data", error);
    } finally {
      setIsLoaded(true);
    }
  };

  const getScores = async () => {
    if (!id) {
      return;
    }

    try {
      setIsScoresLoaded(false);
      const { data: scoreboardData } =
        await loyaltyService.getLoyaltyScoreboard(id);
      setScores(scoreboardData.scoreboard);
    } catch (error) {
      LoggerService.error("Failed during getScores", error);
    } finally {
      setIsScoresLoaded(true);
    }
  };

  useEffect(() => {
    getScores();
    getProjectData();
  }, [accountInfo]);

  useEffect(() => {
    return () => {
      componentMounted.current = false;

      if (prevLocation) {
        prevLocation.current = location.pathname;
      }
    };
  }, [projectData]);

  return (
    <div className="background-other">
      <Helmet>
        <title>AlphaQuest</title>
      </Helmet>

      <Box
        className={classnames(st.container)}
        sx={{ flexDirection: "column" }}
        mt={5}
        mb={5}
      >
        {!isLoaded ? (
          <Loader />
        ) : (
          <>
            {projectData && (
              <>
                <Box className={st.header}>
                  <Header projectData={projectData} />
                </Box>

                <Box className={st.sticky} mb={{ xs: 3, md: 0 }}>
                  <StickyMenu
                    className={st["sticky-menu"]}
                    projectData={projectData}
                    localPoints={localPoints}
                    projectPrizePool={projectPrizePool}
                    userPrizePool={userPrizePool}
                    isShowDetails={isShowDetails}
                  />

                  <Scoreboard
                    className={st.scoreboard}
                    scores={scores}
                    isScoresLoaded={isScoresLoaded}
                    isShowDetails={isShowDetails}
                    setIsShowDetails={setIsShowDetails}
                  />
                </Box>

                <Box className={st.tasks}>
                  <Tasks
                    projectData={projectData}
                    localTasksData={localTasksData}
                    localPoints={localPoints}
                    projectSoonStatus={projectSoonStatus}
                    projectExpiredStatus={projectExpiredStatus}
                    setLocalTasksData={setLocalTasksData}
                    setLocalPoints={setLocalPoints}
                    getScores={getScores}
                  />
                </Box>
              </>
            )}
          </>
        )}
      </Box>
    </div>
  );
};

export default QuestProject;
