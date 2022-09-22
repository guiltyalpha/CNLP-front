import classnames from "classnames";

import { ITableColumn, IScore } from "@models";
import { Table, Icon } from "@components";
import { HelperService } from "@services";

import st from "./scorebord.module.css";

export const Scoreboard = () => {
  const scores: IScore[] = [
    {
      id: 1,
      place: 1,
      wallet: "0x6b2C3488e4b0E8fc2Eec3126Ff9788Cf219f329E",
      points: 100,
      tasks: {
        goal: 10,
        score: 5,
      }
    }
  ];

  const columns: ITableColumn<IScore>[] = [
    {
      header: "Place",
      render: ({ place }: IScore) => (
        <div className={ st.place }>
          { place < 4 && (
            <Icon
              className={ classnames("table-content", st.decor) }
              name={ `place-${place}` }
              size="24"
            />
          ) }

          <p className="table-content">{ place }</p>
        </div>
      ),
      width: "23%",
      align: "center"
    },
    {
      header: "Wallet",
      render: ({ wallet }: IScore) => (
        <>
          <div className="decor"></div>

          <p className="table-content">{ HelperService.getShortAddress(wallet, 4) }</p>
        </>
      ),
      width: "23%",
      align: "center"
    },
    {
      header: "Points on Project",
      render: ({ points }: IScore) => (
        <p className="table-content">{ HelperService.addNumberSeparator(points) }</p>
      ),
      width: "31%",
      align: "center"
    },
    {
      header: "Tasks",
      render: ({ tasks }: IScore) => (
        <>
          <p className="table-content">{ tasks.score }</p>
          <p className="table-content">/</p>
          <p className="table-content">{ tasks.goal }</p>
        </>
      ),
      width: "23%",
      align: "center"
    },
  ];

  return (
    <>
      <Table
        mobile={ 0 }
        columns={ columns }
        items={ scores }
        loaded={ true }
        type="secondary"
        emptyTitle="You haven't participated in any projects"
      />
    </>
  );
};
