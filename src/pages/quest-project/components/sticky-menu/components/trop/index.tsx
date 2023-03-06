import { FC } from "react";
import { Box } from "@mui/material";
import classnames from "classnames";
import { Trans } from "@lingui/macro";

import { Icon } from "@components";
import { HelperService } from "@services";

import st from "./trop.module.css";

type Props = {
  place: number | null;
  localPoints: number;
};

export const Trop: FC<Props> = ({ place, localPoints }) => {
  return (
    <Box className={st.wrapper}>
      <Box className={st.trop} mb={1}>
        <Box
          className={classnames(st.text, "c-font-26-26 c-font-color-3")}
          mt={1.5}
          mb={0.625}
        >
          {place === 0 ? "-" : place}
        </Box>

        <div className={st.icon}>
          <Icon name="trop" width="104" height="107" />
        </div>

        <Trans>
          <p className={classnames(st.text, "c-font-10-10 c-font-color-3")}>
            Scoreboard
          </p>
          <p className={classnames(st.text, "c-font-10-10 c-font-color-3")}>
            place
          </p>
        </Trans>

        <div className={st.decor} />
      </Box>

      <Box
        className={classnames(st.goal, "c-font-20-20 c-fw-500 c-font-color-3")}
      >
        {HelperService.addNumberSeparator(localPoints)} <Trans>points</Trans>
      </Box>
    </Box>
  );
};
