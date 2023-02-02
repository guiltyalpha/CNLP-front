import { useContextSelector } from "use-context-selector";
import { Box } from "@mui/material";
import classnames from "classnames";
import { Trans } from "@lingui/macro";

import { HelperService } from "@services";
import { ITableColumn, IScore } from "@models";
import { Table, Icon, Loader } from "@components";
import { AppContext } from "@context";

import scoreboard from "@assets/images/scoreboard/scoreboard.png";

import { ConnectAccount } from "../connect-account";

import st from "./scorebord.module.css";

type Props = {
  scores: IScore[];
  isScoresLoaded: boolean;
};

export const Scoreboard = ({ scores, isScoresLoaded }: Props) => {
  const accountInfo = useContextSelector(
    AppContext,
    state => state.accountInfo,
  );

  const columns: ITableColumn<IScore>[] = [
    {
      header: "Place",
      render: ({ place, wallet }: IScore) => {
        const isUser = accountInfo?.username
          ? accountInfo?.username === wallet
          : false;

        return (
          <div className={st.place}>
            {place < 4 && (
              <Icon
                className={classnames("table-content", st.decor)}
                name={`place-${place}`}
                size="20"
              />
            )}

            <p
              className={classnames("table-content", {
                "c-font-color-3": isUser,
                "c-font-color-10": place < 4,
              })}
            >
              {place}
            </p>
          </div>
        );
      },
      width: "33%",
      align: "center",
    },
    {
      header: "User",
      render: ({ wallet }: IScore) => {
        const isUser = accountInfo?.username
          ? accountInfo?.username === wallet
          : false;

        return (
          <>
            {isUser && <div className="decor" />}

            <p
              className={classnames("table-content", {
                "c-font-color-3": isUser,
              })}
            >
              {wallet}
            </p>
          </>
        );
      },
      width: "33%",
      align: "center",
    },
    {
      header: "Points",
      render: ({ earnedPoints, wallet }: IScore) => {
        const number = earnedPoints.toFixed(2);
        const isUser = accountInfo?.username
          ? accountInfo?.username === wallet
          : false;

        return (
          <p
            className={classnames("table-content", {
              "c-font-color-3": isUser,
            })}
          >
            {HelperService.addNumberSeparator(number)}
          </p>
        );
      },
      width: "33%",
      align: "center",
    },
  ];

  return (
    <div style={{ position: "relative" }}>
      {!isScoresLoaded ? (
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
                maxHeight={400}
                stickyFirstPlace={true}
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
