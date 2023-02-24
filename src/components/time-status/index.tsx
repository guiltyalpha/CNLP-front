import { useState, useMemo } from "react";
import { DateTime } from "luxon";
import classnames from "classnames";

import { CountDown } from "@components";

import st from "./time-status.module.css";
import { Trans } from "@lingui/macro";

type Props = {
  style?: "primary" | "secondary";
  soonStatus: boolean;
  expiredStatus?: any;
  dateStart: string | number | null | undefined;
  dateEnd: string | number | null | undefined;
  done?: boolean;
  dateCompleted?: string | number | null;
  color?: string;
  colorfull: boolean;
  expiredDate?: boolean;
  format?: string;
  onComplete?: () => void;
};

export const TimeStatus = ({
  style,
  soonStatus,
  expiredStatus,
  dateCompleted,
  dateStart,
  dateEnd,
  done,
  color,
  colorfull,
  expiredDate,
  format,
  onComplete,
}: Props) => {
  const [changeStatus, setChangeStatus] = useState<boolean>(false);

  const status = useMemo(() => {
    if (soonStatus) {
      return "soon";
    }

    if (expiredStatus && expiredStatus.status) {
      return "expiredDate";
    }

    const now = DateTime.now().toMillis();
    const start = dateStart
      ? DateTime.fromISO(`${dateStart}`).toUTC().toMillis()
      : null;
    const end = dateEnd
      ? DateTime.fromISO(`${dateEnd}`).toUTC().toMillis()
      : null;
    const completed = dateCompleted
      ? DateTime.fromISO(`${dateCompleted}`).toUTC().toMillis()
      : null;

    if (start === null && end !== null) {
      if (end && end >= now) {
        return "count";
      }

      return "completed";
    }

    if (completed) {
      return "completed";
    }

    if (done) {
      return "done";
    }

    if (end && end < now) {
      return "expired";
    }

    if (start === null) {
      return "soon";
    }

    if (start !== null && start > now) {
      return "date";
    }

    if (start !== null && start <= now) {
      return "count";
    }
  }, [dateStart, changeStatus, done]);

  return (
    <section
      className={classnames({ [st["secondary"]]: style === "secondary" })}
    >
      {status === "expiredDate" && (
        <p
          className="c-font-12-15 c-uppercase c-fw-500"
          style={{ color: color }}
        >
          {DateTime.fromISO(`${expiredStatus.date}`)
            .toUTC()
            .toFormat(`${format}`)}
        </p>
      )}

      {status === "completed" && (
        <p
          className="c-font-12-15 c-uppercase c-fw-500"
          style={{ color: color }}
        >
          {DateTime.fromISO(`${dateCompleted}`).toUTC().toFormat(`${format}`)}
        </p>
      )}

      {status === "done" && (
        <p
          className="c-font-12-15 c-uppercase c-fw-500"
          style={{ color: color, filter: colorfull ? "" : "grayscale(1)" }}
        >
          <Trans>DONE</Trans>
        </p>
      )}

      {status === "expired" && (
        <p
          className="c-font-12-15 c-uppercase c-fw-500"
          style={{ color: color, filter: colorfull ? "" : "grayscale(1)" }}
        >
          {expiredDate && dateEnd ? (
            DateTime.fromISO(`${dateEnd}`).toUTC().toFormat(`${format}`)
          ) : (
            <Trans>EXPIRED</Trans>
          )}
        </p>
      )}

      {status === "soon" && (
        <p
          className="c-font-12-15 c-uppercase c-fw-500"
          style={{ color: color }}
        >
          <Trans>SOON</Trans>
        </p>
      )}

      {status === "date" && (
        <p
          className="c-font-12-15 c-uppercase c-fw-500"
          style={{ color: color }}
        >
          {DateTime.fromISO(`${dateStart}`).toUTC().toFormat("MMM dd, t")}
        </p>
      )}

      {status === "count" && (
        <CountDown
          date={dateEnd}
          color={color}
          onComplete={() => {
            if (onComplete) {
              onComplete();
            }

            setChangeStatus(!changeStatus);
          }}
        />
      )}
    </section>
  );
};

TimeStatus.defaultProps = {
  color: "var(--timer-color)",
  style: "primary",
  colorfull: false,
  expiredDate: false,
  format: "MMM dd",
} as Partial<Props>;
