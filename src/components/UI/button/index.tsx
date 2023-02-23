import { ReactElement } from "react";
import classnames from "classnames";
import { styled } from "@mui/material/styles";
import { useNavigate } from "react-router-dom";
import { CircularProgress } from "@mui/material";

import { IButtonType, BtnTypes, BtnSizes } from "@models";

type Props = {
  id?: string;
  className?: string;
  children: ReactElement | string;
  loading?: boolean;
  size?: "small" | "medium" | "task";
  type?: "button" | "submit";
  style: IButtonType;
  disabled?: boolean;
  href?: string;
  target?: "_blank" | "_self";
  onClick?: (any?: any) => void;
};

export const Button = styled(
  ({
    id,
    className,
    children,
    loading,
    size,
    type,
    style,
    href,
    disabled,
    target,
    onClick,
    ...otherProps
  }: Props) => {
    const navigate = useNavigate();

    return href ? (
      <button
        id={id}
        className={classnames(className, { disabled: disabled })}
        //@ts-ignore
        target={target}
        type={type}
        onClick={() => {
          if (disabled) {
            return;
          }

          if (target === "_self") {
            navigate(href);
          }

          if (target === "_blank") {
            window.open(`${href}`);
          }

          if (onClick) {
            onClick();
          }
        }}
        {...otherProps}
      >
        {loading ? (
          <p className="loadtrt">
            <CircularProgress size={16} color="inherit" />
          </p>
        ) : (
          children
        )}
      </button>
    ) : (
      <button
        id={id}
        className={classnames(className, { disabled: disabled })}
        //@ts-ignore
        target={target}
        type={type}
        onClick={() => {
          if (disabled) {
            return;
          }

          if (onClick) {
            onClick();
          }
        }}
        {...otherProps}
      >
        {loading ? (
          <p className="loadtrt">
            <CircularProgress size={16} color="inherit" />
          </p>
        ) : (
          children
        )}
      </button>
    );
  },
)(({ size, style }) => {
  return {
    //@ts-ignore
    ...BtnSizes[size],
    fontFamily: "var(--font-family-1)",
    fontSize: "16px",
    fontWeight: 500,
    lineHeight: "20px",
    borderRadius: "10px",
    border: "1px solid",
    borderColor: "transparent",
    outline: "none",
    cursor: "pointer",
    transition: "background-color .3s, border .3s, color .3s",

    ".loadtrt": {
      height: "20px",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
    },
    ...BtnTypes[style],
  };
});

Button.defaultProps = {
  size: "medium",
  type: "button",
} as Partial<Props>;
