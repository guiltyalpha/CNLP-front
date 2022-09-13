import { useMemo } from "react";
import { DateTime } from "luxon";
import classnames from "classnames";

import { CountDown } from "@components";

import st from "./time-status.module.css";

type Props = {
  style?: "primary" | "secondary"
  dateStart: number | string
  dateEnd: number | string
  done?: boolean
  color?: string
  cb?: () => void
}

export const TimeStatus = ({
  style,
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
      return "expired";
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
    <section className={ classnames({ [st["secondary"]]: style === "secondary" }) }>
      { status === "done" && (
        <p className="c-font-12-15 c-uppercase c-fw-500" style={ { color: style === "primary" ? "#353a3a" : "#fafafa" } }>DONE</p>
      ) }

      { status === "expired" && (
        <p className="c-font-12-15 c-uppercase c-fw-500" style={ { color: style === "primary" ? "#353a3a" : "#fafafa"  } }>EXPIRED</p>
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
    </section>
  );
};

TimeStatus.defaultProps = {
  color: "var(--timer-color)",
  style: "primary"
} as Partial<Props>;
