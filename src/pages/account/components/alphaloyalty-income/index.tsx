import { Box } from "@mui/system";
import classnames from "classnames";
import { Link } from "react-router-dom";

import { ShowMore, Table } from "@components";
import { ITableColumn } from "@models";

import st from "./alphaloyalty-income.module.css";

interface IScore {
  id: string
  place: string
  profit: string
  places: string
  reward: string
  token: string
}

export const AlphaLoyaltyIncome = () => {
  const scores: IScore[] = [
    {
      id: "1",
      place: "1",
      profit: "10%",
      places: "1",
      reward: "10.00%",
      token: "200",
    },
    {
      id: "2",
      place: "2",
      profit: "8%",
      places: "1",
      reward: "8.00%",
      token: "160",
    },
    {
      id: "3",
      place: "3",
      profit: "5%",
      places: "1",
      reward: "5.00%",
      token: "100",
    },
    {
      id: "4",
      place: "4-10",
      profit: "25%",
      places: "7",
      reward: "3.57%",
      token: "71",
    },
    {
      id: "5",
      place: "11-20",
      profit: "20%",
      places: "10",
      reward: "2.00%",
      token: "40",
    },
    {
      id: "6",
      place: "21-50",
      profit: "20%",
      places: "30",
      reward: "0.67%",
      token: "13",
    },
    {
      id: "7",
      place: "51-100",
      profit: "12%",
      places: "50",
      reward: "0.24%",
      token: "5",
    },
  ];

  const columns: ITableColumn<IScore>[] = [
    {
      header: "Place",
      render: ({ place }: IScore) => (
        <p className="table-content">{ place }</p>
      ),
      width: "18%",
      align: "center"
    },
    {
      header: "Profit",
      render: ({ profit }: IScore) => (
        <p className="table-content">{ profit }</p>
      ),
      width: "18%",
      align: "center"
    },
    {
      header: "Places",
      render: ({ places }: IScore) => (
        <p className="table-content">{ places }</p>
      ),
      width: "18%",
      align: "center"
    },
    {
      header: "Reward per place",
      render: ({ reward }: IScore) => (
        <p className="table-content">{ reward }</p>
      ),
      width: "26%",
      align: "center"
    },
    {
      header: "Token",
      render: ({ token }: IScore) => (
        <p className="table-content">{ token }</p>
      ),
      width: "18%",
      align: "center"
    },
  ];

  return (
    <section className={ st.content }>
      <Box
        component="header"
        className={ st.header }
        mb={ 1.5 }
      >
        <p className="c-font-14-20 c-font-color">AlphaLoyalty Income</p>

        <Link
          to="/loyalty"
          className={ classnames(st.link, "c-font-14-20") }
        >All projects</Link>
      </Box>

      <Box className={ st.cont }>
        <p className="c-font-grad c-font-32-36 c-inline-block">74.53AL</p>

        <p className="c-font-14-20 c-font-color">You did 96 Tasks in 40 Projects</p>

        <Box
          component="p"
          className="c-font-14-20 c-font-color-3"
          mt={ 2 }
          mb={ 1 }
        >
          Top 3 projects
        </Box>

        <Box
          className={ st.info }
          mb={ 1.5 }
        >
          <Box className={ st["info-item"] }>
            <p className={ classnames(st["info-item-title"], "c-font-12-16 c-font-color") }>OrbiterOne & AMLSafe spec</p>

            <div className={ st["info-decor"] } />

            <p className="c-font-12-16 c-font-color c-nowrap c-text-right">40.16AL</p>
          </Box>

          <Box className={ st["info-item"] }>
            <p className={ classnames(st["info-item-title"], "c-font-12-16 c-font-color") }>Creature Hunters</p>

            <div className={ st["info-decor"] } />

            <p className="c-font-12-16 c-font-color c-nowrap c-text-right">18.79AL</p>
          </Box>
        </Box>

        <ShowMore>
          <Box>
            <Box
              component="p"
              className="c-font-14-20 c-font-color"
              mt={ 1 }
              mb={ 1 }
            >
              Profit net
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
