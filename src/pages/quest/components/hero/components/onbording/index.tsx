import { FC } from "react";
import { Trans } from "@lingui/macro";
import { useContextSelector } from "use-context-selector";

import { Button } from "@components";
import { AppContext } from "@context";

import st from "./onbording.module.css";

interface OnbordingTaskProps {
  anchorId: string;
}

export const OnbordingTask: FC<OnbordingTaskProps> = ({ anchorId }) => {
  const isObrodringPopupDataLoaded = useContextSelector(
    AppContext,
    state => state.isObrodringPopupDataLoaded,
  );

  const isObrodringTaskDone = useContextSelector(
    AppContext,
    state => state.isObrodringTaskDone,
  );

  const setIsObrodringPopupOpen = useContextSelector(
    AppContext,
    state => state.setIsOnbordingPopupOpen,
  );

  const setOnbordingPopupFlow = useContextSelector(
    AppContext,
    state => state.setOnbordingPopupFlow,
  );

  return (
    <>
      {isObrodringTaskDone ? (
        <a className={st.anchor} href={`#${anchorId}`}>
          <Trans>Explore more quests</Trans>
        </a>
      ) : (
        <Button
          className={st.button}
          type="button"
          style="primary"
          loading={!isObrodringPopupDataLoaded}
          onClick={() => {
            if (
              setIsObrodringPopupOpen !== undefined &&
              setOnbordingPopupFlow !== undefined
            ) {
              setOnbordingPopupFlow("task");
              setIsObrodringPopupOpen(true);
            }
          }}
        >
          <p>
            <Trans>Complete</Trans>{" "}
            <span className={st["mobile-hide"]}>
              <Trans>first</Trans>
            </span>{" "}
            <Trans>task and get reward</Trans>
          </p>
        </Button>
      )}
    </>
  );
};
