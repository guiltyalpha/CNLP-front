import { FC } from "react";
import { Box } from "@mui/material";
import { Trans } from "@lingui/macro";

import { RewardTable } from "@models";

import st from "./prize-pool.module.css";

type Props = {
  data: RewardTable[];
};

export const PrizePool: FC<Props> = ({ data }: Props) => {
  return (
    <>
      <Box
        className="c-font-16-22 c-fw-500 c-font-color c-text-center"
        component="p"
        mb={1}
      >
        <Trans>Project prize pool</Trans>
      </Box>

      {data &&
        data.length > 0 &&
        data.map((item: RewardTable) => (
          <Box className={st["info-item"]} mb={0.5} key={item.place}>
            <p className="c-font-16-20 c-font-color">{item.place}</p>

            <div className={st["info-decor"]} />

            <p className="c-font-16-20 c-font-color-3 c-nowrap c-text-right">
              {item.placeRewards}
            </p>
          </Box>
        ))}
    </>
  );
};
