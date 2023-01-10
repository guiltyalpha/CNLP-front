import { useState } from "react";
import { Box } from "@mui/system";
import classnames from "classnames";
import { Link } from "react-router-dom";

import { ShowMore, Table, Gauge } from "@components";
import { HelperService } from "@services";
import { ITableColumn, IInvestorStatistic } from "@models";

import { Info } from "./components/info";
import { Lvl } from "./components/lvl";

import st from "./alphaguilty-income.module.css";

type Props = {
  investorStatistic: IInvestorStatistic | null
}

interface IScore {
  id: string
  points: string
  names: string
  levels: string
}

export const AlphaguiltyIncome = ({
  investorStatistic,
}: Props) => {
  const scores: IScore[] = [
    {
      id: "1",
      points: "1000",
      names: "Shiller",
      levels: "1-3",
    },
    {
      id: "2",
      points: "3000",
      names: "Ape",
      levels: "4-6",
    },
    {
      id: "3",
      points: "5000",
      names: "Great Ape",
      levels: "7-10",
    },
    {
      id: "4",
      points: "8000",
      names: "Degen",
      levels: "11-15",
    },
    {
      id: "5",
      points: "10000",
      names: "Guilty",
      levels: "16-20",
    },
    {
      id: "6",
      points: "15000",
      names: "Alpha",
      levels: "21-25",
    },
  ];

  const columns: ITableColumn<IScore>[] = [
    {
      header: "Place",
      render: ({ points }: IScore) => (
        <p className="table-content">{ HelperService.addNumberSeparator(points) }Al</p>
      ),
      width: "33%",
      align: "center"
    },
    {
      header: "Profit",
      render: ({ names }: IScore) => (
        <p className="table-content">{ names }</p>
      ),
      width: "33%",
      align: "center"
    },
    {
      header: "Places",
      render: ({ levels }: IScore) => (
        <p className="table-content">{ levels }</p>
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
          to="/loyalty"
          className={ classnames(st.link, "c-font-14-20") }
        >FAQ</Link>
      </Box>

      <Box mb={ 2 }>
        <Gauge
          value={ 85 }
          min={ 0 }
          max={ 100 }
          label="label"
          units="$"
        />
      </Box>

      <Box
        className={ st.info }
        mb={ 2 }
      >
        <Info
          title="Referral Income"
          subtitle="Claimed"
          points="346.9"
        />

        <Info
          title="AlphaLoyalty"
          subtitle=""
          points="74.5"
        />
      </Box>

      <Box
        className={ st.footer }
        mb={ 1.5 }
      >
        { scores.length > 0 && scores.map((score: IScore) => (
          <Lvl
            key={ score.id }
            image=""
            points={ score.points }
            names={ score.names }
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
            items={ scores }
            loaded={ true }
            type="third"
          />
        </Box>
      </ShowMore>
    </section>
  );
};
