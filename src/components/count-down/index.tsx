import Countdown from "react-countdown";

const renderer = ({ formatted }: any) => {
  return (
    <span>
      {formatted.days}d : {formatted.hours}h : {formatted.minutes}m :{" "}
      {formatted.seconds}s
    </span>
  );
};

type Props = {
  date: string | number | null | undefined;
  color?: string;
  onComplete: () => void;
};

export const CountDown = ({ date, color, onComplete }: Props) => {
  return (
    <p className="c-font-14-20 c-fw-500" style={{ color: color }}>
      <Countdown
        date={date}
        renderer={renderer}
        zeroPadTime={2}
        zeroPadDays={2}
        onComplete={() => {
          onComplete();
        }}
      />
    </p>
  );
};

CountDown.defaultProps = {
  color: "var(--timer-color)",
} as Partial<Props>;
