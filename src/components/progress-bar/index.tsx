import { useMemo } from "react";

import st from "./progress-bar.module.css";

type Props = {
  goal: number
  score: number
  height: number
}

export const ProgressBar = ({
  goal,
  score,
  height,
}: Props) => {
  const progress = useMemo(() => {
    if(score === 0) {
      return 0;
    }

    const progress = +(score * 100 / goal).toFixed(2);

    if(progress >= 100) {
      return 100;
    }

    return progress;
  }, [score]);

  return (
    <div className={ st.wrapper } style={ { height: `${ height }px` } }>
      <p className={ st.score } style={ { height: `${ height }px`, width: `${ progress }%` } }></p>
    </div>
  );
};
