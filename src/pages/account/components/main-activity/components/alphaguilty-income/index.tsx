import { useMemo } from "react";
import { Box } from "@mui/system";
// import { Link } from "react-router-dom";
import { useContextSelector } from "use-context-selector";
import { Trans } from "@lingui/macro";

import { AppContext } from "@context";
import { ShowMore, Table, Gauge } from "@components";
import { HelperService } from "@services";
import { ITableColumn, ILevel } from "@models";

import { Info } from "./components/info";
import { Lvl } from "./components/lvl";

import st from "./alphaguilty-income.module.css";

export const AlphaguiltyIncome = () => {
  const accountInfo = useContextSelector(
    AppContext,
    state => state.accountInfo,
  );

  const alphaLoyalty = useMemo(() => {
    if (accountInfo?.referralInfo?.alphaGultyIncome.alphaLoyalty) {
      return accountInfo.referralInfo.alphaGultyIncome.alphaLoyalty;
    }

    return 0;
  }, [accountInfo]);

  const referralIncome = useMemo(() => {
    if (accountInfo?.referralInfo?.alphaGultyIncome.referralIncome) {
      return accountInfo.referralInfo.alphaGultyIncome.referralIncome;
    }

    return 0;
  }, [accountInfo]);

  const totalTokens = useMemo(() => {
    if (accountInfo?.referralInfo?.alphaGultyIncome.totalTokens) {
      return accountInfo.referralInfo.alphaGultyIncome.totalTokens;
    }

    return 0;
  }, [accountInfo]);

  const namedLevels = useMemo(() => {
    if (accountInfo?.referralInfo?.alphaGultyIncome.namedLevels) {
      return accountInfo.referralInfo.alphaGultyIncome.namedLevels;
    }

    return [];
  }, [accountInfo]);

  const levels: ILevel[] = useMemo(() => {
    if (accountInfo?.referralInfo?.alphaGultyIncome.levels) {
      return accountInfo.referralInfo.alphaGultyIncome.levels;
    }

    return [];
  }, [accountInfo]);

  const currentLevel: ILevel | null = useMemo(() => {
    if (accountInfo?.referralInfo?.alphaGultyIncome.currentLevel) {
      return accountInfo.referralInfo.alphaGultyIncome.currentLevel;
    }

    return null;
  }, [accountInfo]);

  const nextLevel = useMemo(() => {
    const levelIndex = namedLevels.findIndex(
      (level: ILevel) => level.name === currentLevel?.name,
    );

    if (levelIndex !== -1 && namedLevels[levelIndex + 1]) {
      return namedLevels[levelIndex + 1];
    }

    if (levelIndex !== -1 && !namedLevels[levelIndex + 1]) {
      const filteredLevels = levels.filter(
        (level: ILevel) => level.name === currentLevel?.name,
      );

      const levelIndex = filteredLevels.findIndex(
        (level: ILevel) => level.tokensFrom > totalTokens,
      );

      if (levelIndex !== -1) {
        return filteredLevels[levelIndex];
      }
    }

    return null;
  }, [namedLevels, totalTokens]);

  const columns: ITableColumn<ILevel>[] = [
    {
      header: "User points",
      render: ({ tokensFrom }: ILevel) => {
        const tokens = tokensFrom || 0;

        return (
          <p className="table-content">
            {HelperService.addNumberSeparator(tokens)}AQ
          </p>
        );
      },
      width: "33%",
      align: "center",
    },
    {
      header: "Names",
      render: ({ name }: ILevel) => <p className="table-content">{name}</p>,
      width: "33%",
      align: "center",
    },
    {
      header: "Levels",
      render: ({ place }: ILevel) => <p className="table-content">{place}</p>,
      width: "33%",
      align: "center",
    },
  ];

  return (
    <section className={st.content}>
      <Box component="header" className={st.header}>
        <p className="c-font-14-20 c-font-color">AlphaGuilty Income</p>

        {/* <Link to="/quest" className={classnames(st.link, "c-font-14-20")}>
          FAQ
        </Link> */}
      </Box>

      {currentLevel !== null && totalTokens >= 0 && levels.length > 0 && (
        <Box mb={2}>
          <Gauge
            totalTokens={totalTokens}
            currentLevel={currentLevel}
            levels={levels}
            nextLevel={nextLevel}
          />
        </Box>
      )}

      <Box
        className={st.info}
        mb={2}
        mt={{ xs: currentLevel && nextLevel && totalTokens && levels ? 0 : 2 }}
      >
        <Info
          title="Referral Income"
          subtitle="Claimed"
          points={referralIncome}
        />

        <Info title="AlphaQuest" subtitle="" points={alphaLoyalty} />
      </Box>

      <Box className={st.footer} mb={1.5}>
        {namedLevels.length > 0 &&
          namedLevels.map((level: ILevel) => (
            <Lvl
              key={level.name}
              image={`${process.env.REACT_APP_S3_BUCKET}/${level.avatar}`}
              points={level.tokensFrom}
              name={level.name}
              highlited={currentLevel?.name === level.name}
            />
          ))}
      </Box>

      <ShowMore>
        <Box>
          <Box
            component="p"
            className="c-font-14-20 c-font-color"
            mt={1}
            mb={1}
          >
            <Trans>AlphaGuilty Levels</Trans>
          </Box>

          <Table
            mobile={0}
            columns={columns}
            items={namedLevels}
            loaded={true}
            type="third"
          />
        </Box>
      </ShowMore>
    </section>
  );
};
