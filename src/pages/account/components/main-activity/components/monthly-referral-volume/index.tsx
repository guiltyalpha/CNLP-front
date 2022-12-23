import { Box } from "@mui/system";
import classnames from "classnames";

import { ITableColumn } from "@models";
import { ShowMore, Table, TimeStatus, Icon } from "@components";

import st from "./monthly-referral-volume.module.css";

interface IScore {
  id: string
  level: string
  income: string
  percent: string
}

export const MonthlyReferralVolume = () => {
  const scores: IScore[] = [
    {
      id: "1",
      level: "A",
      income: "1000",
      percent: "5",
    },
    {
      id: "2",
      level: "B",
      income: "3000",
      percent: "7",
    },
    {
      id: "3",
      level: "C",
      income: "5000",
      percent: "9",
    },
    {
      id: "4",
      level: "D",
      income: "10000",
      percent: "11",
    },
    {
      id: "5",
      level: "E",
      income: "25000",
      percent: "13",
    },
    {
      id: "6",
      level: "F",
      income: "50000",
      percent: "15",
    },
    {
      id: "7",
      level: "G",
      income: "75000",
      percent: "17",
    },
    {
      id: "8",
      level: "H",
      income: "125000",
      percent: "19",
    },
    {
      id: "9",
      level: "I",
      income: "150000",
      percent: "21",
    },
    {
      id: "10",
      level: "J",
      income: "300000",
      percent: "23",
    },
    {
      id: "11",
      level: "K",
      income: "500000",
      percent: "25",
    },
  ];

  const columns: ITableColumn<IScore>[] = [
    {
      header: "Level",
      render: ({ level }: IScore) => (
        <p className="table-content">{ level }</p>
      ),
      width: "20%",
      align: "center"
    },
    {
      header: "Group Income",
      render: ({ income }: IScore) => (
        <p className="table-content">{ income }AL</p>
      ),
      width: "60%",
      align: "center"
    },
    {
      header: "Your Max. Percent",
      render: ({ percent }: IScore) => (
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
        <p className="c-font-14-20 c-font-color">Monthly Referral Volume</p>
      </Box>

      <Box className={ st["pre-head"] }>
        <Box
          component="p"
          className="c-font-14-15 c-font-color"
          mr={ 1 }
        >Referal % will reset</Box>

        <TimeStatus
          // dateStart={ data.startAt }
          // dateEnd={ data.endAt }
          color="var(--text-color-2)"
          colorfull={ true }
          expiredDate={ true }
          format="MMMM dd"
        />
      </Box>
      <Box
        component="p"
        className={ classnames(st.title, "c-font-grad c-font-32-36 c-inline-block") }
        mt={ 1.5 }
      >273.45AL</Box>
      <Box
        component="p"
        className="c-font-14-20 c-font-color"
        mb={ 2 }
      >Your maximum referral profit: <span className="c-font-color-3">5%</span> from group volume </Box>

      <Box className={ st.cont }>
        <button className={ st.butt }>
          <div className={ st.image }></div>

          <Box mr="auto">
            <p className="c-font-12-16 c-font-color">Invite more referrals</p>
            <p className="c-font-12-16 c-font-color">and increase your Referral income</p>
          </Box>

          <div className={ st.icon }>
            <Icon
              style={ { transform: "rotate(-90deg)" } }
              name="menu-select"
              size="16"
            />
          </div>
        </button>

        <Box
          className={ st.info }
          mb={ 1.5 }
        >
          <Box className={ st["info-item"] }>
            <p className={ classnames(st["info-item-title"], "c-font-12-16 c-font-color") }>Monthly Group Volume</p>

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
            <p className="c-font-12-16 c-font-color-2">1000AL</p>

            <p className="c-font-12-16 c-font-color-2">3000AL</p>
          </div>
        </Box>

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
              items={ scores }
              loaded={ true }
              type="third"
            />
          </Box>
        </ShowMore>
      </Box>
    </section>
  );
};
