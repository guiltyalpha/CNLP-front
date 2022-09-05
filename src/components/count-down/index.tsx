import Countdown from "react-countdown";

const renderer = ({ formatted }: any) => {
  return <span>{ formatted.days }d : { formatted.hours }h : { formatted.minutes }m : { formatted.seconds }s</span>;
};

type Props = {
  date: number | string
  color?: string
}

export const CountDown = ({
  date,
  color,
}: Props) => {
  return (
    <p className="c-font-12-15 c-fw-500" style={ { color: color } }>
      <Countdown
        date={ date }
        renderer={ renderer }
        zeroPadTime={ 2 }
        zeroPadDays={ 2 }
      />
    </p>
  );
};

CountDown.defaultProps = {
  color: "var(--timer-color)",
};
