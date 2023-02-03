import { Box } from "@mui/material";
import { Trans } from "@lingui/macro";

import { Table } from "@components";
import { HelperService } from "@services";
import { ITableColumn } from "@models";

import img1 from "@assets/images/referral/referrals/1.png";
import img2 from "@assets/images/referral/referrals/2.png";
import img3 from "@assets/images/referral/referrals/3.png";
import img4 from "@assets/images/referral/referrals/4.png";
import img5 from "@assets/images/referral/referrals/5.png";

import st from "./best-referrals.module.css";

interface Item {
  referrals: number;
  image: string;
  earn: number;
}

export const BestReferrals = () => {
  const values = [
    {
      referrals: 1593,
      image: img1,
      earn: 216.04,
    },
    {
      referrals: 1593,
      image: img2,
      earn: 216.04,
    },
    {
      referrals: 996,
      image: img3,
      earn: 137.86,
    },
    {
      referrals: 402,
      image: img4,
      earn: 97.58,
    },
    {
      referrals: 254,
      image: img5,
      earn: 34.29,
    },
  ];

  const columns: ITableColumn<Item>[] = [
    {
      header: "Referrals",
      render: ({ referrals, image }: Item) => (
        <div className={st.info}>
          <Box className={st.image} mr={1}>
            <img src={image} alt="" />
          </Box>

          <p className="table-content">
            {HelperService.addNumberSeparator(referrals)}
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
          {HelperService.addNumberSeparator(earn)} AQ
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
