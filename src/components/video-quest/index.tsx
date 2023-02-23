import { FC, useState, useMemo } from "react";
import { Box } from "@mui/material";
import classnames from "classnames";
import YouTube from "react-youtube";
import { Trans } from "@lingui/macro";

import { LoggerService } from "@services";
import { Button, Tooltip } from "@components";
import { ILoyaltyTask } from "@models";
import { loyaltyService } from "@api";

import st from "./video-quest.module.css";

interface VideoQuestProps {
  data: ILoyaltyTask | null;
  title?: string;
  description?: string;
  outLoaded?: boolean;
  cb?: () => void;
  completeFunction?: () => void;
}

const options = {
  playerVars: {
    autoplay: 0,
    enablejsapi: 1,
    origin: window.location.origin || "",
    showinfo: 0,
    rel: 0,
  },
};

export const VideoQuest: FC<VideoQuestProps> = ({
  data,
  title = "",
  description = "",
  outLoaded = true,
  cb,
  completeFunction,
}) => {
  const [isDisabled, setIsDisabled] = useState<boolean>(true);
  const [isLoaded, setIsLoaded] = useState<boolean>(true);

  const disabled = useMemo(() => {
    if (isDisabled) {
      return true;
    }

    if (!isLoaded) {
      return true;
    }

    return false;
  }, [isDisabled]);

  const tooltipStatus = useMemo(() => {
    if (isDisabled) {
      return "To continue - watch the video first";
    }

    return "";
  }, [isDisabled]);

  const confirmFlow = async () => {
    if (!data?.id) {
      return;
    }

    try {
      setIsLoaded(false);
      const { data: socialData } =
        await loyaltyService.postLoyaltyTaskCompleted(data.id, {});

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
    <div className={st.container}>
      {title && (
        <Box
          className={classnames(
            st.title,
            "c-font-20-24 c-fw-500 c-text-center c-font-color",
          )}
          component="p"
          mb={{ xs: !description ? 3 : 1 }}
        >
          {title}
        </Box>
      )}

      {description && (
        <Box
          className={classnames(
            st.title,
            "c-font-16-22 c-text-center c-font-color",
          )}
          component="p"
          mb={3}
        >
          {description}
        </Box>
      )}

      {data && data.body.videoId && (
        <YouTube
          videoId={data.body.videoId}
          className={st.iframe}
          opts={options}
          onEnd={() => setIsDisabled(false)}
        />
      )}

      <Box mt={3}>
        <Tooltip value={tooltipStatus} placement="top" followCursor>
          <section>
            <Button
              className={st.butt}
              style="colorfull"
              size="medium"
              type="button"
              loading={!isLoaded || !outLoaded}
              disabled={disabled}
              onClick={() => {
                if (!completeFunction) {
                  confirmFlow();

                  return;
                }

                completeFunction();
              }}
            >
              <Box className="c-font-16-20 c-fw-500">
                <Trans>Complete</Trans>
              </Box>
            </Button>
          </section>
        </Tooltip>
      </Box>
    </div>
  );
};
