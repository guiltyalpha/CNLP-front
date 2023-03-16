import { FC } from "react";
import { useContextSelector } from "use-context-selector";
import { Box } from "@mui/material";
import classnames from "classnames";
import { t, Trans } from "@lingui/macro";

import { HelperService } from "@services";
import { Table, Icon, Loader, ShowMore } from "@components";
import { ITableColumn, LoyaltyProjectsScoreboard } from "@models";
import { AppContext } from "@context";

import scoreboard from "@assets/images/scoreboard/scoreboard.png";

import st from "./scorebord.module.css";

type ScoreboardProps = {
  className?: string;
  scores: LoyaltyProjectsScoreboard[];
  isScoresLoaded: boolean;
  isShowDetails: boolean;
  setIsShowDetails: React.Dispatch<React.SetStateAction<boolean>>;
  handleNext: () => any;
};

export const Scoreboard: FC<ScoreboardProps> = ({
  className,
  scores,
  isScoresLoaded,
  isShowDetails,
  setIsShowDetails,
  handleNext,
}) => {
  const accountInfo = useContextSelector(
    AppContext,
    state => state.accountInfo,
  );

  const columns: ITableColumn<LoyaltyProjectsScoreboard>[] = [
    {
      header: t({ id: "Place", message: "Place" }),
      render: ({ place, wallet }: LoyaltyProjectsScoreboard) => {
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
                "c-font-color-12": place < 4,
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
      header: t({ id: "User", message: "User" }),
      render: ({ wallet }: LoyaltyProjectsScoreboard) => {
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
      header: t({ id: "Points", message: "Points" }),
      render: ({ earnedPoints, wallet }: LoyaltyProjectsScoreboard) => {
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
    <div className={className} style={{ position: "relative" }}>
      {!isScoresLoaded ? (
        <Box p={2}>
          <Loader />
        </Box>
      ) : (
        <>
          {scores && scores.length > 0 ? (
            <section>
              <div className={st.mobile}>
                <ShowMore
                  isOpened={isShowDetails}
                  setIsOpened={setIsShowDetails}
                >
                  <Table
                    mobile={0}
                    columns={columns}
                    items={scores}
                    loaded={true}
                    type="secondary"
                    emptyTitle="You haven't participated in any projects"
                    maxHeight={400}
                    handleNext={handleNext}
                    stickyFirstPlace={true}
                  />
                </ShowMore>
              </div>

              <div className={st.desctop}>
                <Table
                  mobile={0}
                  columns={columns}
                  items={scores}
                  loaded={true}
                  type="secondary"
                  emptyTitle="You haven't participated in any projects"
                  maxHeight={400}
                  stickyFirstPlace={true}
                  handleNext={handleNext}
                />
              </div>
            </section>
          ) : (
            <section className={st["table-decor"]}>
              <div className={st.image}>
                <img className="lazyload" src={scoreboard} title="scoreboard" />
              </div>

              <div className={st.content}>
                <Box className={st.position} mb={2}>
                  <Icon name="place-1" size="40" />

                  <p
                    className={classnames(
                      st.point,
                      "c-font-16-22 c-font-color-12 c-text-center",
                    )}
                  >
                    1
                  </p>
                </Box>

                <p
                  className={classnames(
                    st.text,
                    "c-font-16-22 c-font-color c-text-center",
                  )}
                >
                  <Trans>
                    No one has started the tasks, be the first and get the first
                    place
                  </Trans>
                </p>
              </div>
            </section>
          )}
        </>
      )}
    </div>
  );
};
