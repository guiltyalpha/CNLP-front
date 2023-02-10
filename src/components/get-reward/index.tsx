import { FC, useState } from "react";
import { Box } from "@mui/material";
import classnames from "classnames";
import { Trans } from "@lingui/macro";
import { LoggerService } from "@services";

import { Icon, Button } from "@components";
import { loyaltyService } from "@api";

import st from "./get-reward.module.css";

interface GetRewardProps {
  className?: string;
  points: number;
  taskId: number;
  cb: () => void;
}

export const GetReward: FC<GetRewardProps> = ({
  className,
  points,
  taskId,
  cb,
}) => {
  const [isLoaded, setIsLoaded] = useState<boolean>(true);

  const confirmFlow = async () => {
    try {
      setIsLoaded(false);
      const { data: socialData } =
        await loyaltyService.postLoyaltyTaskCompleted(taskId, {});

      if (socialData.success.status) {
        cb();
      }
    } catch (error: any) {
      LoggerService.error("Error during response", error);
    } finally {
      setIsLoaded(true);
    }
  };

  return (
    <>
      <Box className={classnames(st.soc)} mb={3}>
        <Icon className={st.icon} name="reward-decor" size="127" />

        <div>
          <Box className="c-font-13-17 c-font-color-3" component="p">
            <Trans>EARNED</Trans>
          </Box>

          <Box className="c-font-44-56 c-font-color-3" component="p">
            {points}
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
          loading={!isLoaded}
          onClick={confirmFlow}
        >
          <Box className="c-font-16-20 c-fw-500 c-font-color">
            <Trans>Continue</Trans>
          </Box>
        </Button>
      </footer>
    </>
  );
};
