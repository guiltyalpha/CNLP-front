import { useEffect, useState, useRef, useMemo } from "react";
import { useContextSelector } from "use-context-selector";
import { useParams, useLocation, useNavigate } from "react-router-dom";
import classnames from "classnames";
import { Box } from "@mui/material";
import { DateTime } from "luxon";
import { Helmet } from "react-helmet";

import {
  ILoyaltyProject,
  ILoyaltyTask,
  LoyaltyProjectsScoreboard,
} from "@models";
import { AppContext } from "@context";
import { LoggerService } from "@services";
import { Loader } from "@components";
import { loyaltyService } from "@api";

import { Header } from "./components/header";
import { Tasks } from "./components/tasks";
import { StickyMenu } from "./components/sticky-menu";
import { Scoreboard } from "./components/scoreboard";

import st from "./loyalty.module.css";

const QuestProject = () => {
  const componentMounted = useRef(true);
  const { id } = useParams();
  const location = useLocation();
  const navigate = useNavigate();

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

  const [scores, setScores] = useState<LoyaltyProjectsScoreboard[]>([]);
  const [projectData, setProjectData] = useState<ILoyaltyProject | null>(null);
  const [userPlace, setUserPlace] = useState<number | null>(null);
  const [localTasksData, setLocalTasksData] = useState<ILoyaltyTask[]>([]);
  const [localPoints, setLocalPoints] = useState<number>(0);
  const [scoreboardPage, setScoreboardPage] = useState(1);
  const [scoreboardHasMore, setScoreboardHasMore] = useState(true);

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
      const { data } = await loyaltyService.getLoyaltyProjectData(id);

      if (!data) {
        navigate("/404");
      }

      setProjectData(data);

      if (data.loyaltyTasks) {
        setLocalTasksData(data.loyaltyTasks);
      }

      if (data.projectInvestorInfo) {
        // setScores(data.projectInvestorInfo.scoreboard);
        setLocalPoints(data.projectInvestorInfo.earnedPoints);
        setUserPlace(data.projectInvestorInfo.place);
      }
    } catch (error: any) {
      LoggerService.error("Failed during get project data", error);
    } finally {
      setIsLoaded(true);
      setIsScoresLoaded(true);
    }
  };

  const getScores = async () => {
    if (!id) {
      return;
    }

    try {
      setIsScoresLoaded(false);
      const { data: scoreboardData } =
        await loyaltyService.getLoyaltyScoreboard(id, scoreboardPage, 25);

      setScores(scoreboardData.scoreboard);
      setLocalPoints(scoreboardData.userInfo.earnedPoints);
      setUserPlace(scoreboardData.userInfo.place);
    } catch (error) {
      LoggerService.error("Failed during getScores", error);
    } finally {
      setIsScoresLoaded(true);
    }
  };

  const getScoresPaginate = async () => {
    if (!id || !scoreboardHasMore) {
      return;
    }

    try {
      const { data: scoreboardData } =
          await loyaltyService.getLoyaltyScoreboard(id, scoreboardPage, 25);
      setScoreboardHasMore(+scoreboardData.pageSize <= scoreboardData.scoreboard.length);

      const newScores: LoyaltyProjectsScoreboard[] = scoreboardData.scoreboard.map((score: LoyaltyProjectsScoreboard, i: number) => {
        if(!scores.length) {return score;}

        const place = scores[scores.length -1].place + (i + 1);

        return {
          ...score,
          place
        }
      });
      setScores([...scores, ...newScores]);
      setScoreboardPage(prevState => prevState + 1);
    } catch (error) {
      LoggerService.error("Failed during getScores", error);
    }
  };

  useEffect(() => {
    getProjectData();
    getScoresPaginate();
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
                    place={userPlace}
                    isShowDetails={isShowDetails}
                  />

                  <Scoreboard
                    className={st.scoreboard}
                    scores={scores}
                    isScoresLoaded={isScoresLoaded}
                    isShowDetails={isShowDetails}
                    setIsShowDetails={setIsShowDetails}
                    handleNext={getScoresPaginate}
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
