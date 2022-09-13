import { useMemo } from "react";
import { DateTime } from "luxon";

import { CountDown } from "@components";

type Props = {
  dateStart: number | string
  dateEnd: number | string
  done?: boolean
  color?: string
  cb?: () => void
}

export const TimeStatus = ({
  dateStart,
  dateEnd,
  done,
  color,
  cb,
}: Props) => {
  const status = useMemo(() => {
    const now = DateTime.now().toMillis();
    const start = dateStart ? DateTime.fromISO(`${dateStart}`).toMillis() : null;
    const end = dateEnd ? DateTime.fromISO(`${dateEnd}`).toMillis() : null;

    if(done) {
      return "done";
    }

    if(end && end < now) {
      return "ended";
    }

    if(start === null) {
      return "soon";
    }

    if(start !== null && start > now) {
      return "date";
    }

    if(start !== null && start <= now) {
      return "count";
    }
  }, [dateStart]);

  return (
    <>
      { status === "done" && (
        <p className="c-font-12-15 c-uppercase c-fw-500" style={ { color: color } }>DONE</p>
      ) }

      { status === "ended" && (
        <p className="c-font-12-15 c-uppercase c-fw-500" style={ { color: color } }>ENDED</p>
      ) }

      { status === "soon" && (
        <p className="c-font-12-15 c-uppercase c-fw-500" style={ { color: color } }>SOON</p>
      ) }

      { status === "date" && (
        <p className="c-font-12-15 c-uppercase c-fw-500" style={ { color: color } }>{ DateTime.fromMillis(+dateStart).toFormat("MMM dd, t") }</p>
      ) }

      { status === "count" && (
        <CountDown date={ dateEnd } color={ color } cb={ cb }/>
      ) }
    </>
  );
};

TimeStatus.defaultProps = {
  color: "var(--timer-color)",
};
