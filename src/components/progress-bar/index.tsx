import { useMemo } from "react";

import st from "./progress-bar.module.css";

type Props = {
  goal: number;
  score: number;
  height: number;
  backgroundColor?: string;
};

export const ProgressBar = ({
  goal,
  score,
  height,
  backgroundColor,
}: Props) => {
  const progress = useMemo(() => {
    if (score === 0) {
      return 0;
    }

    const progress = +((score * 100) / goal).toFixed(2);

    if (progress >= 100) {
      return 100;
    }

    return progress;
  }, [score]);

  return (
    <div className={st.wrapper} style={{ height: `${height}px` }}>
      <p
        className={st.score}
        style={{
          height: `${height}px`,
          width: `${progress}%`,
          backgroundColor: backgroundColor,
        }}
      ></p>
    </div>
  );
};

ProgressBar.defaultProps = {
  backgroundColor: "var(--progress-bar-background-color-fill)",
} as Partial<Props>;
