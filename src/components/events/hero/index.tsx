import { useMemo } from "react";
import { isMobile } from "react-device-detect";
import classnames from "classnames";
import { DateTime } from "luxon";

import { Button, Icon } from "@components";

import st from "./hero.module.css";

type Props = {
  maxCount: number
  startCountDate: string
  endCountDate: string
  heroImage: string
  title: string
  subTitle: string
  text: string
  buttonName: string
  buttonLink: string
};

export const EventHeroSection = ({
  maxCount,
  startCountDate,
  endCountDate,
  heroImage,
  title,
  subTitle,
  text,
  buttonName,
  buttonLink,
}: Props) => {
  const isEventEnd = useMemo(() => {
    const today = DateTime.now();
    const endDateTimestamp = DateTime.fromISO(endCountDate);

    const dayDifference = Math.ceil(endDateTimestamp.diff(today, "days").days);

    return dayDifference < 0;
  }, [endCountDate]);

  const eventCount = useMemo(() => {
    const startDateTimestamp = DateTime.fromISO(startCountDate);
    const endDateTimestamp = DateTime.fromISO(endCountDate);
    const today = DateTime.now();

    const parts = Math.ceil(endDateTimestamp.diff(startDateTimestamp, "days").days);
    const partValue = Math.ceil(maxCount / parts);

    console.log("parts: ", parts);
    console.log("partValue: ", partValue);

    const dayDifference = Math.ceil(endDateTimestamp.diff(today, "days").days);

    if(dayDifference < 0) {
      return maxCount;
    }

    return (parts - dayDifference) * partValue;
  }, []);

  return (
    <div className={ st.hero }>
      <h1 className={ st["caption-header"] }>
        <span className={ st["caption-green"] }>{ title }</span> { subTitle }
      </h1>

      <p className={ st["sub-caption"] }>{ text }</p>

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
            style={ { width: `${(eventCount / maxCount) * 100}%` } }
          ></div>
        </div>

        <Button
          style="primary"
          className={ st["event-button"] }
          type="button"
          target="_blank"
          disabled={ isEventEnd }
          href={ buttonLink }
        >
          { buttonName }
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
