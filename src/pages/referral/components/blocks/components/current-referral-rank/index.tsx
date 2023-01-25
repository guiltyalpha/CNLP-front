import { useMemo } from "react";
import { Box } from "@mui/system";
import classnames from "classnames";
import { Link } from "react-router-dom";
import { useContextSelector } from "use-context-selector";
import { Trans } from "@lingui/macro";

import { AppContext } from "@context";
import { ReferralRanksRule } from "@models";
import { CountDown, InviteReferralButton } from "@components";

import { Profit } from "./components/profit";

import st from "./current-referral-rank.module.css";

export const CurrentReferralRank = () => {
  const accountInfo = useContextSelector(
    AppContext,
    state => state.accountInfo,
  );

  const lastDay = useMemo(() => {
    const date = new Date();

    return new Date(date.getFullYear(), date.getMonth() + 1, 1);
  }, []);

  const currentRank: ReferralRanksRule = useMemo(() => {
    if (
      accountInfo?.referralInfo?.currentReferralRank.currentRank &&
      accountInfo?.referralInfo?.currentReferralRank.currentRank.name
    ) {
      return accountInfo.referralInfo.currentReferralRank.currentRank;
    }

    return {
      profit: 0,
      tokensFrom: 0,
      name: "N",
    };
  }, [accountInfo]);

  const nextRank: ReferralRanksRule | null = useMemo(() => {
    if (accountInfo?.referralInfo?.currentReferralRank.nextRanks) {
      return accountInfo.referralInfo.currentReferralRank.nextRanks[0] || null;
    }

    return null;
  }, [accountInfo]);

  const nextRanks: ReferralRanksRule[] = useMemo(() => {
    if (accountInfo?.referralInfo?.currentReferralRank.nextRanks) {
      return accountInfo.referralInfo.currentReferralRank.nextRanks;
    }

    return [];
  }, [accountInfo]);

  const referralRankReachedVolume = useMemo(() => {
    if (
      accountInfo?.referralInfo?.currentReferralRank.referralRankReachedVolume
    ) {
      return accountInfo.referralInfo.currentReferralRank
        .referralRankReachedVolume;
    }

    return 0;
  }, [accountInfo]);

  const referralRankProgress = useMemo(() => {
    if (referralRankReachedVolume && nextRank?.tokensFrom) {
      return (referralRankReachedVolume * 100) / nextRank?.tokensFrom;
    }

    return 0;
  }, [referralRankReachedVolume, nextRank]);

  // const columns: ITableColumn<ReferralRanksRule>[] = [
  //   {
  //     header: "Level",
  //     render: ({ name }: ReferralRanksRule) => (
  //       <p className="table-content">{name}</p>
  //     ),
  //     width: "20%",
  //     align: "center",
  //   },
  //   {
  //     header: "Group Income",
  //     render: ({ tokensFrom }: ReferralRanksRule) => (
  //       <p className="table-content">{tokensFrom}AQ</p>
  //     ),
  //     width: "60%",
  //     align: "center",
  //   },
  //   {
  //     header: "Your Max. Percent",
  //     render: ({ profit }: ReferralRanksRule) => (
  //       <p className="table-content">{profit}%</p>
  //     ),
  //     width: "20%",
  //     align: "center",
  //   },
  // ];

  return (
    <section className={st.content}>
      <Box component="header" className={st.header}>
        <p className="c-font-14-20 c-font-color">Current Referral Rank</p>

        {/* <Link to="/quest" className={classnames(st.link, "c-font-14-20")}>
          FAQ
        </Link> */}
      </Box>

      <Box className={st["pre-head"]} mb={2}>
        <Box component="p" className="c-font-14-15 c-font-color" mr={1}>
          <Trans>Will reset</Trans>
        </Box>

        <CountDown date={`${lastDay}`} color="#87f696" />
      </Box>

      <Box mb={2}>
        <Profit currentRank={currentRank} nextRanks={nextRanks} />
      </Box>

      <Box className={st.cont}>
        <Box className={st.info} mb={1.5}>
          <Box className={st["info-item"]}>
            <p
              className={classnames(
                st["info-item-title"],
                "c-font-12-16 c-font-color",
              )}
            >
              <Trans>Monthly vol. for referral rank transfer</Trans>
            </p>

            <div className={st["info-decor"]} />

            <p className="c-font-12-16 c-font-color c-nowrap c-text-right">
              {referralRankReachedVolume}AQ
            </p>
          </Box>
        </Box>

        <Box className={st.progress}>
          <div className={st["progress-wrapper"]}>
            <p
              className={st["progress-score"]}
              style={{ width: `${referralRankProgress}%` }}
            ></p>
            <p
              className={st["progress-score-point"]}
              style={{ left: `calc(${referralRankProgress}% - 4px)` }}
            ></p>
          </div>

          <div className={st["progress-footer"]}>
            {currentRank && currentRank.name && (
              <p className="c-font-12-16 c-font-color-2">
                {currentRank.tokensFrom}AQ - <Trans>Rank</Trans>{" "}
                {currentRank.name}
              </p>
            )}

            {nextRank && nextRank.name && (
              <Box
                component="p"
                className="c-font-12-16 c-font-color-2"
                ml="auto"
              >
                {nextRank.tokensFrom}AQ - <Trans>Rank</Trans> {nextRank.name}
              </Box>
            )}
          </div>
        </Box>
      </Box>

      <Box>
        <InviteReferralButton>
          <Box className="c-font-12-16 c-font-color" component="p">
            <Trans>
              You need {nextRank?.tokensFrom}AQ to get the next referral level
            </Trans>
          </Box>
        </InviteReferralButton>
      </Box>

      {/* <ShowMore>
        <Box>
          <Box
            component="p"
            className="c-font-14-20 c-font-color"
            mt={1}
            mb={1}
          >
            <Trans>AlphaReferrals rules</Trans>
          </Box>

          <Table
            mobile={0}
            columns={columns}
            items={nextRanks}
            loaded={true}
            type="third"
          />
        </Box>
      </ShowMore> */}
    </section>
  );
};
