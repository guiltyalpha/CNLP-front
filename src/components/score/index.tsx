import classNames from "classnames";

type Props = {
  label: string;
  score?: number;
  goal: number;
  letterSpacing?: boolean;
};

export const Score = ({ label, score, goal, letterSpacing }: Props) => {
  return (
    <>
      {score !== undefined ? (
        <p
          className={classNames(
            {
              "c-letter-spacing-15em": letterSpacing,
            },
            "c-font-12-15 c-font-color-3 c-fw-500 c-uppercase",
          )}
        >
          {`${label} ${score}`} <span className="c-font-color-7">/ {goal}</span>
        </p>
      ) : (
        <p className="c-font-12-15 c-font-color-3 c-fw-500 c-uppercase">{`${label} ${goal}`}</p>
      )}
    </>
  );
};
