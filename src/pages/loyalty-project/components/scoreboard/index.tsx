import { Box } from "@mui/material";

import { ITableColumn, IScore } from "@models";
import { Table } from "@components";
import { HelperService } from "@services";


type Props = {
  scores: IScore[]
}

export const Scoreboard = ({
  scores,
}: Props) => {
  const columns: ITableColumn<IScore>[] = [
    {
      header: "Place",
      render: ({ place }: IScore) => (
        <p>{ place }</p>
      ),
      width: "27%",
    },
    {
      header: "Wallet",
      render: ({ wallet }: IScore) => (
        <p>{ HelperService.getShortAddress(wallet) }</p>
      ),
      width: "10%",
      align: "center"
    },
    {
      header: "Points on Project",
      render: ({ points }: IScore) => (
        <p>{ points }</p>
      ),
      width: "28%",
    },
    {
      header: "Tasks",
      render: ({ tasks }: IScore) => (
        <>
          <p>{ tasks.score }</p>
          /
          <p>{ tasks.goal }</p>
        </>
      ),
      width: "23%",
    },
  ];

  return (
    <>
      <Box
        component="p"
        className="c-font-color c-font-16-22 c-sm-font-24-30 c-md-font-32-38 c-fw-500 c-user-select-none"
        mb={ 1.375 }
      >Your applications</Box>

      <Table
        mobile={ 1085 }
        columns={ columns }
        items={ scores }
        loaded={ true }
        emptyTitle="You haven't participated in any projects"
      />
    </>
  );
};
