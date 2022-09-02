import { useMemo } from "react";
import { DateTime } from "luxon";

import { CountDown } from "@components";

type Props = {
  dateStart: number | string
  dateEnd: number | string
}

export const TimeStatus = ({
  dateStart,
  dateEnd,
}: Props) => {
  const status = useMemo(() => {
    const now = DateTime.now().toMillis();

    if(dateEnd < now) {
      return "ended";
    }

    if(dateStart === "TBA") {
      return "soon";
    }

    if(dateStart > now) {
      return "date";
    }

    if(dateStart <= now) {
      return "count";
    }
  }, [dateStart]);

  return (
    <>
      { status === "ended" && (
        <p className="c-font-12-15 c-uppercase c-font-color-7 c-fw-500">ENDED</p>
      ) }

      { status === "soon" && (
        <p className="c-font-12-15 c-uppercase c-font-color-7 c-fw-500">SOON</p>
      ) }

      { status === "date" && (
        <p className="c-font-12-15 c-uppercase c-font-color-7 c-fw-500">{ DateTime.fromMillis(+dateStart).toFormat("MMM dd, t") }</p>
      ) }

      { status === "count" && (
        <CountDown date={ dateEnd } />
      ) }
    </>
  );
};
