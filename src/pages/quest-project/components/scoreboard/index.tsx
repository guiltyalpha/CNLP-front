import { useState, useEffect } from "react";
import { useContextSelector } from "use-context-selector";
import { useParams } from "react-router-dom";
import { Box } from "@mui/material";
import classnames from "classnames";
import { Trans } from "@lingui/macro";

import { HelperService, LoggerService } from "@services";
import { ITableColumn, IScore, IUserInfo } from "@models";
import { Table, Icon, Loader } from "@components";
import { AppContext } from "@context";
import { loyaltyService } from "@api";

import scoreboard from "@assets/images/scoreboard/scoreboard.png";

import { ConnectAccount } from "../connect-account";

import st from "./scorebord.module.css";

export const Scoreboard = () => {
  const { id } = useParams();

  const accountInfo = useContextSelector(
    AppContext,
    state => state.accountInfo,
  );

  const [scores, setScores] = useState<IScore[]>([]);
  const [isLoaded, setIsLoaded] = useState<boolean>(false);

  const columns: ITableColumn<IScore>[] = [
    {
      header: "Place",
      render: ({ place }: IScore) => (
        <div className={st.place}>
          {place < 4 && (
            <Icon
              className={classnames("table-content", st.decor)}
              name={`place-${place}`}
              size="24"
            />
          )}

          <p className="table-content">{place}</p>
        </div>
      ),
      width: "23%",
      align: "center",
    },
    {
      header: "Name",
      render: ({ wallet }: IScore) => {
        const isUser = accountInfo?.username
          ? accountInfo?.username === wallet
          : false;

        return (
          <>
            {isUser && <div className="decor" />}

            <p className="table-content">{wallet}</p>
          </>
        );
      },
      width: "23%",
      align: "center",
    },
    {
      header: "Points on Project",
      render: ({ earnedPoints }: IScore) => {
        const number = earnedPoints.toFixed(2);

        return (
          <p className="table-content">
            {HelperService.addNumberSeparator(number)}
          </p>
        );
      },
      width: "31%",
      align: "center",
    },
    {
      header: "Tasks",
      render: ({ projectTasksCount, completedProjectTasksCount }: IScore) => (
        <>
          <p className="table-content c-font-color-8">
            {completedProjectTasksCount}
          </p>
          <p className="table-content c-font-color-5">/</p>
          <p className="table-content c-font-color-5">{projectTasksCount}</p>
        </>
      ),
      width: "23%",
      align: "center",
    },
  ];

  const getScores = async () => {
    if (!id) {
      return;
    }

    try {
      setIsLoaded(false);
      const { data: scoreboardData } =
        await loyaltyService.getLoyaltyScoreboard(id);
      setScores(scoreboardData.scoreboard);
    } catch (error) {
      LoggerService.error("Failed during getScores", error);
    } finally {
      setIsLoaded(true);
    }
  };

  useEffect(() => {
    getScores();
  }, [accountInfo]);

  return (
    <div style={{ position: "relative" }}>
      {!isLoaded ? (
        <Box p={2}>
          <Loader />
        </Box>
      ) : (
        <>
          {scores.length > 0 ? (
            <section className={st.table}>
              <Table
                mobile={0}
                columns={columns}
                items={scores}
                loaded={true}
                type="secondary"
                emptyTitle="You haven't participated in any projects"
                maxHeight={509}
              />
            </section>
          ) : (
            <>
              {!accountInfo?.connected ? (
                <ConnectAccount title="No one has started the tasks, be the first and get the first place" />
              ) : (
                <section className={st["table-decor"]}>
                  <div className={st.image}>
                    <img
                      className="lazyload"
                      src={scoreboard}
                      title="scoreboard"
                    />
                  </div>

                  <p
                    className={classnames(
                      st.text,
                      "c-font-16-22 c-sm-font-20-24 c-font-color c-text-center",
                    )}
                  >
                    <Trans>
                      No one has started the tasks, be the first and get the
                      first place
                    </Trans>
                  </p>
                </section>
              )}
            </>
          )}
        </>
      )}
    </div>
  );
};
