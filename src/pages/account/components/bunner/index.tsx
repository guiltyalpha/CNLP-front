import classNames from "classnames";
import { useContextSelector } from "use-context-selector";
import { Trans } from "@lingui/macro";

import { Icon, Button } from "@components";
import { AppContext } from "@context";

import st from "./banner.module.css";

type Props = {
  setIsBunnerClosed: React.Dispatch<React.SetStateAction<boolean>>;
};

export const Banner = ({ setIsBunnerClosed }: Props) => {
  const setAccountPageActiveTab = useContextSelector(
    AppContext,
    state => state.setAccountPageActiveTab,
  );

  return (
    <section className={st.wrapper}>
      <div className={st.content}>
        <p className={classNames("c-font-16-22 c-fw-500")}>
          <Trans>Please complete the account setup in the</Trans>
        </p>

        <Button
          className={st.link}
          style="link"
          type="button"
          onClick={() => {
            if (setAccountPageActiveTab) {
              setAccountPageActiveTab("Settings");
            }
          }}
        >
          <Trans>setting section</Trans>
        </Button>
      </div>

      <button
        className={st.close}
        type="button"
        onClick={() => {
          if (setIsBunnerClosed) {
            localStorage.setItem("settingBunner", "true");
            setIsBunnerClosed(true);
          }
        }}
      >
        <Icon name="menu-close" height="17" width="17" />
      </button>
    </section>
  );
};
