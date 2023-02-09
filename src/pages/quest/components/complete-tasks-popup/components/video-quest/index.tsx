import { FC, useState } from "react";
import { Box } from "@mui/material";
import classnames from "classnames";
import YouTube from "react-youtube";
import { Trans } from "@lingui/macro";

import { Button } from "@components";

import st from "./video-quest.module.css";

const options = {
  playerVars: {
    autoplay: 0,
    enablejsapi: 1,
    origin: window.location.origin || "",
    showinfo: 0,
    rel: 0,
  },
};

export const VideoQuest: FC = () => {
  const [isDisabled, setIsDisabled] = useState<boolean>(true);

  return (
    <div className={st.container}>
      <Box
        className={classnames(
          st.title,
          "c-font-20-24 c-fw-500 c-text-center c-font-color",
        )}
        component="p"
        mb={3}
      >
        Watch the video and learn about our AlphaQuests. This will get you 30
        extra points!
      </Box>

      <YouTube
        videoId="iBj_4jWAcFM"
        // id=""
        className={st.iframe}
        // iframeClassName={string}
        // style={object}
        // title={string}
        // loading={string}
        opts={options}
        // onReady={func}
        // onPlay={() => console.log("start")}
        // onPause={func}
        onEnd={() => setIsDisabled(false)}
        // onError={func}
        // onStateChange={func}
        // onPlaybackRateChange={func}
        // onPlaybackQualityChange={func}
      />

      <Box mt={3}>
        <Button
          className={st.butt}
          style="colorfull"
          size="medium"
          type="button"
          loading={false}
          disabled={isDisabled}
          onClick={() => {
            console.log("Continue");
          }}
        >
          <Box className="c-font-16-20 c-fw-500">
            <Trans>Complete</Trans>
          </Box>
        </Button>
      </Box>
    </div>
  );
};
