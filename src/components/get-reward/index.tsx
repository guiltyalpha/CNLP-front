import { FC } from "react";
import { Box } from "@mui/material";
import classnames from "classnames";
import { Trans } from "@lingui/macro";

import { Icon, Button } from "@components";

import st from "./get-reward.module.css";

interface GetRewardProps {
  className?: string;
}

export const GetReward: FC<GetRewardProps> = ({ className }) => {
  return (
    <>
      <Box className={classnames(st.soc)} mb={3}>
        <Icon className={st.icon} name="reward-decor" size="127" />

        <div>
          <Box className="c-font-13-17 c-font-color-3" component="p">
            <Trans>EARNED</Trans>
          </Box>

          <Box className="c-font-44-56 c-font-color-3" component="p">
            20
          </Box>

          <Box className="c-font-13-17 c-font-color-3" component="p">
            <Trans>POINTS</Trans>
          </Box>
        </div>

        <div className={st.decor} />
      </Box>

      <Box className="c-font-20-24 c-font-color" component="p" mb={3}>
        <Trans>Congrats!</Trans> 🎉{" "}
        <Trans>
          You've completed your first task and got points! Continue to get
          reward!
        </Trans>
      </Box>

      <footer className={st.footer}>
        <Button
          className={st.butt}
          style="colorfull"
          size="medium"
          type="button"
          onClick={() => {
            console.log("Continue");
          }}
        >
          <Box className="c-font-16-20 c-fw-500 c-font-color">
            <Trans>Continue</Trans>
          </Box>
        </Button>
      </footer>
    </>
  );
};
