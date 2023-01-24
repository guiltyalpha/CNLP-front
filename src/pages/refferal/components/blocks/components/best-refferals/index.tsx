import { Box } from "@mui/material";
import { Trans } from "@lingui/macro";

import { Table } from "@components";
import { HelperService } from "@services";
import { ITableColumn } from "@models";

import img1 from "@assets/images/refferal/refferals/1.png";
import img2 from "@assets/images/refferal/refferals/2.png";
import img3 from "@assets/images/refferal/refferals/3.png";
import img4 from "@assets/images/refferal/refferals/4.png";
import img5 from "@assets/images/refferal/refferals/5.png";

import st from "./best-refferals.module.css";

interface Item {
  refferals: number;
  image: string;
  earn: number;
}

export const BestRefferals = () => {
  const values = [
    {
      refferals: 1593,
      image: img1,
      earn: 216.04,
    },
    {
      refferals: 1593,
      image: img2,
      earn: 216.04,
    },
    {
      refferals: 996,
      image: img3,
      earn: 137.86,
    },
    {
      refferals: 402,
      image: img4,
      earn: 97.58,
    },
    {
      refferals: 254,
      image: img5,
      earn: 34.29,
    },
  ];

  const columns: ITableColumn<Item>[] = [
    {
      header: "Refferals",
      render: ({ refferals, image }: Item) => (
        <div className={st.info}>
          <Box className={st.image} mr={1}>
            <img src={image} alt="" />
          </Box>

          <p className="table-content">
            {HelperService.addNumberSeparator(refferals)}
          </p>
        </div>
      ),
      width: "50%",
      align: "center",
    },
    {
      header: "Earn",
      render: ({ earn }: Item) => (
        <p className="table-content">
          {HelperService.addNumberSeparator(earn)}AQ
          <Box className="c-font-color-2" component="span" ml={0.5}>
            (${HelperService.addNumberSeparator(earn)})
          </Box>
        </p>
      ),
      width: "50%",
      align: "center",
    },
  ];

  return (
    <div className={st.wrapper}>
      <Box className="c-font-12-16 c-font-color">
        <Trans>Best Referrals</Trans>
      </Box>

      <div className={st.table}>
        <Table
          mobile={0}
          columns={columns}
          items={values}
          loaded={true}
          type="third"
        />
      </div>
    </div>
  );
};
