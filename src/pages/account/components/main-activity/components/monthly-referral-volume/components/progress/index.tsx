import { Box } from "@mui/system";
import classnames from "classnames";
import { Trans } from "@lingui/macro";

import { Icon } from "@components";

import st from "./progress.module.css";

type Props = {
  users: number;
  score: number;
  progress: number;
  label: string;
};

export const Progress = ({ users, score, progress, label }: Props) => {
  return (
    <Box className={st.progress}>
      <div className={st["progress-footer"]}>
        <p className={classnames(st.users, "c-font-12-16 c-font-color")}>
          {label} - {users} <Trans>users</Trans>
        </p>

        <p className="c-font-12-16 c-font-color-3">{score}AL</p>
      </div>

      <div className={st.cont}>
        <div className={st["progress-wrapper"]}>
          <p
            className={st["progress-score"]}
            style={{ width: `${progress}%` }}
          ></p>
          <p
            className={st["progress-score-point"]}
            style={{ left: `calc(${progress}% - 4px)` }}
          ></p>
        </div>
      </div>
    </Box>
  );
};
