import Countdown from "react-countdown";

const renderer = ({ formatted }: any) => {
  return <p className="c-font-12-15 c-font-color-7 c-fw-500">{ formatted.days }d : { formatted.hours }h : { formatted.minutes }m : { formatted.seconds }s</p>;
};

type Props = {
  date: number | string
}

export const CountDown = ({
  date,
}: Props) => {
  return (
    <>
      <Countdown
        date={ date }
        renderer={ renderer }
        zeroPadTime={ 2 }
        zeroPadDays={ 2 }
      />
    </>
  );
};