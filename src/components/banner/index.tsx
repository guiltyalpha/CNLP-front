import classNames from "classnames";
import { Link } from "react-router-dom";
import { useContextSelector } from "use-context-selector";
import { Trans } from "@lingui/macro";

import { AppContext } from "@context";
import { bunnerData } from "@models";
import { Icon } from "@components";

import st from "./banner.module.css";

export const Banner = () => {
  const setIsBunnerClosed = useContextSelector(
    AppContext,
    state => state.setIsBunnerClosed,
  );

  return (
    <section className={st.wrapper}>
      <div className={st.content}>
        {bunnerData.image && (
          <div className={st.image}>
            <img
              className="lazyload"
              src={bunnerData.image}
              alt={bunnerData.title}
            />
          </div>
        )}

        <p className={classNames("c-font-16-22 c-fw-500")}>
          {bunnerData.title}
        </p>

        <Link
          className={classNames(st.link, "c-font-16-22 c-fw-500")}
          to={bunnerData.linkTo}
        >
          <Trans>Learn More</Trans>
        </Link>
      </div>

      <button
        className={st.close}
        type="button"
        onClick={() => {
          if (setIsBunnerClosed) {
            setIsBunnerClosed(true);
          }
        }}
      >
        <Icon name="menu-close" height="17" width="17" />
      </button>
    </section>
  );
};
