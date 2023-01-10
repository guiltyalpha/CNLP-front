import { Box } from "@mui/system";
import classnames from "classnames";
import { Link } from "react-router-dom";

import { ITableColumn, IRankScore, ranksItems, IInvestorStatistic } from "@models";
import {
  ShowMore,
  Table,
  TimeStatus,
  InviteReferralButton,
} from "@components";

import { Profit } from "./components/profit";

import st from "./current-referral-rank.module.css";

type Props = {
  investorStatistic: IInvestorStatistic | null
}

export const CurrentReferralRank = ({
  investorStatistic,
}: Props) => {
  const level = "H";

  const columns: ITableColumn<IRankScore>[] = [
    {
      header: "Level",
      render: ({ level }: IRankScore) => (
        <p className="table-content">{ level }</p>
      ),
      width: "20%",
      align: "center"
    },
    {
      header: "Group Income",
      render: ({ income }: IRankScore) => (
        <p className="table-content">{ income }AL</p>
      ),
      width: "60%",
      align: "center"
    },
    {
      header: "Your Max. Percent",
      render: ({ percent }: IRankScore) => (
        <p className="table-content">{ percent }%</p>
      ),
      width: "20%",
      align: "center"
    },
  ];

  return (
    <section className={ st.content }>
      <Box
        component="header"
        className={ st.header }
      >
        <p className="c-font-14-20 c-font-color">Current Referral Rank</p>

        <Link
          to="/loyalty"
          className={ classnames(st.link, "c-font-14-20") }
        >FAQ</Link>
      </Box>

      <Box
        className={ st["pre-head"] }
        mb={ 2 }
      >
        <Box
          component="p"
          className="c-font-14-15 c-font-color"
          mr={ 1 }
        >Will reset</Box>

        <TimeStatus
          // dateStart={ data.startAt }
          // dateEnd={ data.endAt }
          color="var(--text-color-2)"
          colorfull={ true }
          expiredDate={ true }
          format="MMMM dd"
        />
      </Box>

      <Box mb={ 2 }>
        <Profit
          level={ level }
        />
      </Box>

      <Box className={ st.cont }>
        <Box
          className={ st.info }
          mb={ 1.5 }
        >
          <Box className={ st["info-item"] }>
            <p className={ classnames(st["info-item-title"], "c-font-12-16 c-font-color") }>Monthly vol. for referral rank transfer</p>

            <div className={ st["info-decor"] } />

            <p className="c-font-12-16 c-font-color c-nowrap c-text-right">1487.03AL</p>
          </Box>
        </Box>

        <Box className={ st.progress }>
          <div className={ st["progress-wrapper"] }>
            <p className={ st["progress-score"] } style={ { width: `${ 35 }%` } }></p>
            <p className={ st["progress-score-point"] } style={ { left: `calc(${ 35 }% - 4px)` } }></p>
          </div>

          <div className={ st["progress-footer"] }>
            <p className="c-font-12-16 c-font-color-2">1000AL - Rank A</p>

            <p className="c-font-12-16 c-font-color-2">3000AL - Rank B</p>
          </div>
        </Box>

        <InviteReferralButton>
          <Box
            className="c-font-12-16 c-font-color"
            component="p"
          >
            You need 1,2634,97AL to get the next referral level
          </Box>
        </InviteReferralButton>

        <ShowMore>
          <Box>
            <Box
              component="p"
              className="c-font-14-20 c-font-color"
              mt={ 1 }
              mb={ 1 }
            >
              AlphaReferrals rules
            </Box>

            <Table
              mobile={ 0 }
              columns={ columns }
              items={ ranksItems }
              loaded={ true }
              type="third"
            />
          </Box>
        </ShowMore>
      </Box>
    </section>
  );
};
