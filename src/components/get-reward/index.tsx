import { FC, useState } from "react";
import { Box } from "@mui/material";
import classnames from "classnames";
import { t, Trans } from "@lingui/macro";
import { LoggerService } from "@services";

import { Icon, Button } from "@components";
import { loyaltyService } from "@api";

import st from "./get-reward.module.css";

interface GetRewardProps {
  className?: string;
  preHead?: string;
  points: number;
  taskId: number;
  preTitle?: string;
  preTitleDesc?: string;
  title?: string;
  description?: string | null;
  isDecor?: boolean;
  buttonText?: string | null;
  outLoaded?: boolean;
  cb?: () => void;
  completeFunction?: () => void;
}

export const GetReward: FC<GetRewardProps> = ({
  className,
  preHead,
  points,
  taskId,
  preTitle = "",
  preTitleDesc = "",
  title = "",
  description = "",
  isDecor = false,
  buttonText,
  outLoaded = true,
  cb,
  completeFunction,
}) => {
  const [isLoaded, setIsLoaded] = useState<boolean>(true);

  const confirmFlow = async () => {
    try {
      setIsLoaded(false);
      const { data: socialData } =
        await loyaltyService.postLoyaltyTaskCompleted(taskId, {});

      if (socialData.success.status && cb) {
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
      {isDecor && <div className={st.wd} />}

      {preTitle && (
        <Box
          className={classnames(st.cont, "c-font-20-24 c-fw-500 c-font-color")}
          component="p"
          mb={1}
        >
          {preTitle}
          <br />
          {preTitleDesc && (
            <span className="c-font-16-22 c-font-color">{preTitleDesc}</span>
          )}
        </Box>
      )}

      <Box className={classnames(st.soc, className)} mb={3}>
        <Icon className={st.icon} name="reward-decor" size="127" />

        <div>
          <Box className="c-font-13-17 c-font-color-3" component="p">
            {preHead || <Trans>EARNED</Trans>}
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

      {title && (
        <Box
          className={classnames(st.cont, "c-font-20-24 c-fw-500 c-font-color")}
          component="p"
          mb={1}
        >
          {title}
        </Box>
      )}

      {description && (
        <Box
          className={classnames(st.cont, "c-font-16-22 c-font-color")}
          component="p"
          mb={3}
        >
          {description}
        </Box>
      )}

      <footer className={st.footer}>
        <Button
          className={st.butt}
          style="colorfull"
          size="medium"
          type="button"
          loading={!isLoaded || !outLoaded}
          onClick={() => {
            if (!completeFunction) {
              confirmFlow();

              return;
            }

            completeFunction();
          }}
        >
          <Box className="c-font-16-20 c-fw-500">
            {buttonText ? buttonText : "Complete"}
          </Box>
        </Button>
      </footer>
    </>
  );
};
