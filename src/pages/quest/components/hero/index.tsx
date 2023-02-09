import classnames from "classnames";
import { Box } from "@mui/material";
import { Button } from "@components";
import { Trans } from "@lingui/macro";

import { Items } from "./components/Items";

import st from "./hero.module.css";
import { useState } from "react";
import CompleteTasksPopup from "@pages/quest/components/complete-tasks-popup";

export const Hero = () => {
  const [isPopupOpened, setIsPopupOpened] = useState<boolean>(false);

  return (
    <Box
      className={classnames(st.container)}
      mt={{ sm: 2.5 }}
      mb={{ md: 6.25 }}
    >
      <div className={classnames(st.cont)}>
        <div className={st.content}>
          <Box
            className={classnames(
              st.title,
              "c-font-32-38 c-sm-font-48-56 c-fw-500 c-font-color",
            )}
            component="h1"
            mb={{ xs: 0, sm: 7.5 }}
          >
            <Trans>Earn crypto with</Trans>{" "}
            <span className="c-font-color-3">AlphaQuest</span>{" "}
            <Trans>$0 investment, instant rewards!</Trans>
          </Box>

          <div className={st.decor} />

          <Box
            className={classnames(
              st.text,
              "c-font-20-24 c-fw-500 c-font-color",
            )}
            component="p"
            mb={{ xs: 3, md: 6.25 }}
          >
            <Trans>
              AlphaQuest allows anyone to start their journey in crypto from
              scratch and continue it with Alpha confidence.
            </Trans>
          </Box>

          <Box mb={{ xs: 2, sm: 5 }}>
            <Items />
          </Box>

          <Box className={st.footer}>
            <Button
              className={st.button}
              type="button"
              style="primary"
              onClick={() => setIsPopupOpened(true)}
            >
              <Trans>Complete first task and get reward</Trans>
            </Button>

            <div className={st.deco} />
          </Box>
        </div>
      </div>

      <CompleteTasksPopup
        isPopupOpened={isPopupOpened}
        setIsPopupOpened={setIsPopupOpened}
      />
    </Box>
  );
};
