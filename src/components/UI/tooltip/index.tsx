import React from "react";
import { styled } from "@mui/material/styles";
import { default as CTooltip, TooltipProps, tooltipClasses } from "@mui/material/Tooltip";

const StyledTooltip = styled(({ className, ...props }: TooltipProps) => (
  <CTooltip { ...props } arrow={ props.arrow } classes={ { popper: className } } />
))(() => ({
  [`& .${tooltipClasses.arrow}`]: {
    position: "relative",
    color: "var(--tooltip-border-color)",

    "&:after": {
      position: "absolute",
      top: "0px",
      left: "1px",
      margin: "auto",
      content: "\"\"",
      border: "6px solid transparent",
      borderTop: "6px solid var(--tooltip-background-color)",
    },
  },

  [`& .${tooltipClasses.tooltip}`]: {
    border: "1px solid var(--tooltip-border-color)",
    backgroundColor: "var(--tooltip-background-color)",
    color: "var(--tooltip-text-color)",
    fontSize: "14px",
    lineHeight: "20px",
  },
}));

type Props = {
  value: string
  placement?:
    | "bottom-end"
    | "bottom-start"
    | "bottom"
    | "left-end"
    | "left-start"
    | "left"
    | "right-end"
    | "right-start"
    | "right"
    | "top-end"
    | "top-start"
    | "top";
  arrow?: boolean
  className?: string
  children: React.ReactElement<any, any>
  followCursor?: boolean
}

export const Tooltip = ({
  value,
  placement,
  arrow,
  className,
  children,
  followCursor
}: Props) => {
  return (
    <StyledTooltip
      className={ className }
      title={ value }
      arrow={ arrow }
      placement={ placement }
      followCursor={ followCursor }
    >
      { children }
    </StyledTooltip>
  );
};
