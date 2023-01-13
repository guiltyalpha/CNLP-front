import { useMemo } from "react";
import { Box } from "@mui/system";
import classnames from "classnames";
import { Link } from "react-router-dom";
import { useContextSelector } from "use-context-selector";

import { AppContext } from "@context";
import { ShowMore, Table, Gauge } from "@components";
import { HelperService } from "@services";
import { ITableColumn, ILevel } from "@models";

import { Info } from "./components/info";
import { Lvl } from "./components/lvl";

import st from "./alphaguilty-income.module.css";

export const AlphaguiltyIncome = () => {
  const accountInfo = useContextSelector(AppContext, state => state.accountInfo);

  const alphaLoyalty = useMemo(() => {
    if(accountInfo?.referralInfo?.alphaGultyIncome.alphaLoyalty) {
      return accountInfo.referralInfo.alphaGultyIncome.alphaLoyalty;
    }

    return 0;
  }, [accountInfo]);

  const referralIncome = useMemo(() => {
    if(accountInfo?.referralInfo?.alphaGultyIncome.referralIncome) {
      return accountInfo.referralInfo.alphaGultyIncome.referralIncome;
    }

    return 0;
  }, [accountInfo]);

  const totalTokens = useMemo(() => {
    if(accountInfo?.referralInfo?.alphaGultyIncome.totalTokens) {
      return accountInfo.referralInfo.alphaGultyIncome.totalTokens;
    }

    return 0;
  }, [accountInfo]);

  const namedLevels = useMemo(() => {
    if(accountInfo?.referralInfo?.alphaGultyIncome.namedLevels) {
      return accountInfo.referralInfo.alphaGultyIncome.namedLevels;
    }

    return [];
  }, [accountInfo]);

  const currentLevel: ILevel | null = useMemo(() => {
    if(accountInfo?.referralInfo?.alphaGultyIncome.currentLevel) {
      return accountInfo.referralInfo.alphaGultyIncome.currentLevel;
    }

    return null;
  }, [accountInfo]);

  const nextLevel = useMemo(() => {
    const levelIndex = namedLevels.findIndex((level: ILevel) => level.name === currentLevel?.name);

    if(levelIndex !== -1 && namedLevels[levelIndex + 1]) {
      return namedLevels[levelIndex + 1];
    }

    return null;
  }, [namedLevels]);

  const levels: ILevel[] = useMemo(() => {
    if(accountInfo?.referralInfo?.alphaGultyIncome.levels) {
      return accountInfo.referralInfo.alphaGultyIncome.levels;
    }

    return [];
  }, [accountInfo]);

  const columns: ITableColumn<ILevel>[] = [
    {
      header: "Place",
      render: ({ tokensFrom }: ILevel) => (
        <p className="table-content">{ HelperService.addNumberSeparator(tokensFrom) }Al</p>
      ),
      width: "33%",
      align: "center"
    },
    {
      header: "Profit",
      render: ({ name }: ILevel) => (
        <p className="table-content">{ name }</p>
      ),
      width: "33%",
      align: "center"
    },
    {
      header: "Places",
      render: ({ number }: ILevel) => (
        <p className="table-content">{ number }</p>
      ),
      width: "33%",
      align: "center"
    },
  ];

  return (
    <section className={ st.content }>
      <Box
        component="header"
        className={ st.header }
      >
        <p className="c-font-14-20 c-font-color">AlphaGuilty Income</p>

        <Link
          to="/quest"
          className={ classnames(st.link, "c-font-14-20") }
        >FAQ</Link>
      </Box>

      <Box mb={ 2 }>
        <Gauge
          totalTokens={ totalTokens }
          currentLevel={ currentLevel }
          levels={ levels }
          nextLevel={ nextLevel }
        />
      </Box>

      <Box
        className={ st.info }
        mb={ 2 }
      >
        <Info
          title="Referral Income"
          subtitle="Claimed"
          points={ referralIncome }
        />

        <Info
          title="AlphaLoyalty"
          subtitle=""
          points={ alphaLoyalty }
        />
      </Box>

      <Box
        className={ st.footer }
        mb={ 1.5 }
      >
        { namedLevels.length > 0 && namedLevels.map((level: ILevel) => (
          <Lvl
            key={ level.name }
            image=""
            points={ level.tokensFrom }
            name={ level.name }
          />
        ))}
      </Box>

      <ShowMore>
        <Box>
          <Box
            component="p"
            className="c-font-14-20 c-font-color"
            mt={ 1 }
            mb={ 1 }
          >
            AlphaLoyalty Levels
          </Box>

          <Table
            mobile={ 0 }
            columns={ columns }
            items={ namedLevels }
            loaded={ true }
            type="third"
          />
        </Box>
      </ShowMore>
    </section>
  );
};
