import { FC, ReactNode } from "react";
import st from "./quest-label-item.module.css";
import classnames from "classnames";
import { Box } from "@mui/material";

interface IProps {
  label: string;
  subLabel?: ReactNode;
}

export const QuestLabelItem: FC<IProps> = ({ label, subLabel }) => {
  return (
    <Box
      mr={1}
      className={classnames(
        st.item,
        "c-flex-center c-flex-items-center c-flex-column c-font-20-24 c-fw-500",
      )}
    >
      {label}
      {subLabel && (
        <div
          className={classnames(
            st.label,
            "c-flex-items-center c-flex-center c-font-12-16 c-fw-400 c-text-center",
          )}
        >
          {subLabel}
        </div>
      )}
    </Box>
  );
};
