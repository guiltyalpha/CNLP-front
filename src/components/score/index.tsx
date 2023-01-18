type Props = {
  label: string;
  score?: number;
  goal: number;
};

export const Score = ({ label, score, goal }: Props) => {
  return (
    <>
      {score !== undefined ? (
        <p className="c-font-12-15 c-font-color-3 c-fw-500 c-uppercase">
          {`${label} ${score}`} <span className="c-font-color-7">/ {goal}</span>
        </p>
      ) : (
        <p className="c-font-12-15 c-font-color-3 c-fw-500 c-uppercase">{`${label} ${goal}`}</p>
      )}
    </>
  );
};
