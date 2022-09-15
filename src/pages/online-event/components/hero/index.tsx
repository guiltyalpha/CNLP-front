import { useMemo } from "react";
import { isMobile } from "react-device-detect";
import classnames from "classnames";
import { DateTime } from "luxon";

import { Button, Icon } from "@components";

import heroImage from "@assets/images/global-event/hero.png";

import st from "./hero.module.css";

const MAX_COUNT = 623;
const START_COUNT_DATE = "2022-08-27";
const END_COUNT_DATE = "2022-09-07";

export const Hero = () => {
  const eventCount = useMemo(() => {
    const startDateTimestamp = DateTime.fromISO(START_COUNT_DATE);
    const endDateTimestamp = DateTime.fromISO(END_COUNT_DATE);
    const today = DateTime.now();

    const parts = Math.ceil(endDateTimestamp.diff(startDateTimestamp, "days").days);
    // const partValue = Math.round(MAX_COUNT / parts) + Math.floor(Math.random() * (10 - 1 + 1) + 1);
    const partValue = Math.ceil(MAX_COUNT / parts);

    const dayDifference = Math.ceil(endDateTimestamp.diff(today, "days").days);

    // console.log("MAX_COUNT: ", MAX_COUNT);
    // console.log("parts: ", parts);
    // console.log("partValue: ", partValue);
    // console.log("dayDifference: ", dayDifference);

    if(dayDifference < 0) {
      return MAX_COUNT;
    }

    return (parts - dayDifference) * partValue;
  }, []);

  return (
    <div className={ st.hero }>
      <h1 className={ st["caption-header"] }>
        <span className={ st["caption-green"] }>DeFi investment </span>
        and Go-To-market strategies on a bear market
      </h1>

      <p className={ st["sub-caption"] }>Online meetup of KOLs among launchpads</p>

      <img
        className={ classnames(st["hero-image"], "lazyload") }
        src={ heroImage }
        alt="hero image"
      />

      <div className={ st.event }>
        <h2 className={ st["event-caption"] }>Event participants</h2>

        <p className={ st["event-count"] }>+{ eventCount }</p>

        <div className={ st["progress-bar"] }>
          <div
            className={ st.progress }
            style={ { width: `${(eventCount / MAX_COUNT) * 100}%` } }
          ></div>
        </div>

        <Button
          style="primary"
          className={ st["event-button"] }
          type="button"
          target="_blank"
          disabled={ true }
          href="https://go.alphaguilty.io/defi_conf"
        >
          Participate in online meetup
        </Button>
      </div>

      <Icon
        name={ isMobile ? "hero-ellipses" : "hero-ellipses-desktop" }
        width={ isMobile ? 1892 : 2510 }
        height={ isMobile ? 1643 : 1638 }
        className={ st["hero-ellipses"] }
      />
    </div>
  );
};
