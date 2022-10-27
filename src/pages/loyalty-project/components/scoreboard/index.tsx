import { useState, useEffect } from "react";
import { useContextSelector } from "use-context-selector";
import { useParams } from "react-router-dom";
import { Box } from "@mui/material";
import classnames from "classnames";

import { HelperService, LoggerService } from "@services";
import { ITableColumn, IScore, IUserInfo } from "@models";
import { Table, Icon, Loader } from "@components";
import { ApiContext, AppContext } from "@context";

import scoreboard from "@assets/images/scoreboard/scoreboard.png";

import { ConnectWallet } from "../connect-wallet";

import st from "./scorebord.module.css";

export const Scoreboard = () => {
  const { id } = useParams();

  const getLoyaltyScoreboard = useContextSelector(ApiContext, state => state.getLoyaltyScoreboard);

  const isWalletConnected = useContextSelector(AppContext, state => state.isWalletConnected);

  const [scores, setScores] = useState<IScore[]>([]);
  const [userInfo, setUserInfo] = useState<IUserInfo | null>(null);
  const [isLoaded, setIsLoaded] = useState<boolean>(false);

  const columns: ITableColumn<IScore>[] = [
    {
      header: "Place",
      render: ({ place }: IScore) => (
        <div className={ st.place }>
          { place < 4 && (
            <Icon
              className={ classnames("table-content", st.decor) }
              name={ `place-${place}` }
              size="24"
            />
          ) }

          <p className="table-content">{ place }</p>
        </div>
      ),
      width: "23%",
      align: "center"
    },
    {
      header: "Wallet",
      render: ({ wallet }: IScore) => {
        const isUser = userInfo ? HelperService.getShortAddress(userInfo.wallet, 4) === wallet : false;

        return (
          <>
            { isUser && ( <div className="decor"></div> ) }

            <p className="table-content">{ wallet }</p>
          </>
        );
      },
      width: "23%",
      align: "center"
    },
    {
      header: "Points on Project",
      render: ({ earnedPoints }: IScore) => (
        <p className="table-content">{ HelperService.addNumberSeparator(earnedPoints) }</p>
      ),
      width: "31%",
      align: "center"
    },
    {
      header: "Tasks",
      render: ({ projectTasksCount, completedProjectTasksCount }: IScore) => (
        <>
          <p className="table-content c-font-color-8">{ completedProjectTasksCount }</p>
          <p className="table-content c-font-color-5">/</p>
          <p className="table-content c-font-color-5">{ projectTasksCount }</p>
        </>
      ),
      width: "23%",
      align: "center"
    },
  ];

  const getScores = async() => {
    if(!getLoyaltyScoreboard || !id) {
      return;
    }

    try {
      setIsLoaded(false);
      const { data: scoreboardData } = await getLoyaltyScoreboard(id);
      setScores(scoreboardData.scoreboard);
      setUserInfo(scoreboardData.userInfo);
    } catch (error) {
      LoggerService.error("Failed during getScores", error);
    } finally {
      setIsLoaded(true);
    }
  };

  useEffect(() => {
    getScores();
  }, [isWalletConnected]);

  return (
    <div style={ { position: "relative" } }>
      { !isLoaded ? (
        <Box p={ 2 }>
          <Loader />
        </Box>
      ) : (
        <>
          { scores.length > 0 ? (
            <section className={ st.table }>
              <Table
                mobile={ 0 }
                columns={ columns }
                items={ scores }
                loaded={ true }
                type="secondary"
                emptyTitle="You haven't participated in any projects"
                maxHeight={ 500 }
              />
            </section>
          ) : (
            <>
              { !isWalletConnected ? (
                <ConnectWallet title="No one has started the tasks, be the first and get the first place"/>
              ) : (
                <section className={ st["table-decor"] }>
                  <div className={ st.image }>
                    <img
                      className="lazyload"
                      src={ scoreboard }
                      title="scoreboard"
                    />
                  </div>

                  <p className={ classnames(st.text, "c-font-16-22 c-sm-font-20-24 c-font-color c-text-center") }>No one has started the tasks, be the first and get the first place</p>
                </section>
              ) }
            </>
          ) }
        </>
      ) }
    </div>
  );
};
