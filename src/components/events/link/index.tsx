import { useMemo } from "react";
import classnames from "classnames";
import { DateTime } from "luxon";

import { Button } from "@components";
import speakerImage from "@assets/images/global-event/speaker.png";

import st from "./link.module.css";

type Props = {
  title: string;
  buttonName: string;
  buttonLink: string;
  activeDate: string;
  disabledDate: string;
};

export const EventLinkSection = ({
  title,
  buttonName,
  buttonLink,
  activeDate,
  disabledDate,
}: Props) => {
  const isDisabled = useMemo(() => {
    const today = DateTime.now().toUTC();
    const activeDateTimestamp = DateTime.fromISO(activeDate).toUTC();
    const disablesDateTimestamp = DateTime.fromISO(disabledDate).toUTC();

    const activeDifference = Math.ceil(
      activeDateTimestamp.diff(today, "minutes").minutes,
    );
    const disaledDifference = Math.ceil(
      disablesDateTimestamp.diff(today, "minutes").minutes,
    );

    if (activeDifference <= 0 && disaledDifference > 0) {
      return false;
    }

    return true;
  }, [activeDate]);

  return (
    <section className={st.link}>
      <div className={st.wrapper}>
        <img
          className={classnames(st.image, "lazyload")}
          src={speakerImage}
          alt="speaker image"
        />

        <h2 className={st.caption}>{title}</h2>

        <Button
          className={st.btn}
          style="primary"
          type="button"
          href={buttonLink}
          disabled={isDisabled}
          target="_blank"
        >
          {buttonName}
        </Button>
      </div>
    </section>
  );
};
