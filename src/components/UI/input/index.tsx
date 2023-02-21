import * as React from "react";
import InputUnstyled, { InputUnstyledProps } from "@mui/base/InputUnstyled";
import { Box } from "@mui/material";
import { styled } from "@mui/system";

import { Icon } from "@components";

import { IInputType, InputTypes } from "@models";

// @ts-ignore
const StyledInputElement = styled("input")(({ ownerState }) => {
  return {
    ...InputTypes[ownerState.styles],
  };
});

const CustomInput = React.forwardRef(
  (props: Props, ref: React.ForwardedRef<HTMLDivElement>) => {
    return (
      <div className={props.className}>
        {props["aria-label"] && (
          <Box
            className="c-font-14-20 c-letter-spacing-3 c-font-color-2"
            component="p"
            mb={0.5}
          >
            {props["aria-label"]}
          </Box>
        )}

        <div
          style={{
            position: "relative",
          }}
        >
          <>
            <InputUnstyled
              components={{ Input: StyledInputElement }}
              ref={ref}
              {...props}
            />

            {props.value && props.clearBtn && (
              <div
                style={{
                  position: "absolute",
                  top: "0",
                  right: "8px",
                  height: props.styles === "primary" ? "48px" : "40px",
                  display: "flex",
                  alignItems: "center",
                  color: "var(--input-primary-text-color)",
                  cursor: "pointer",
                }}
              >
                <Icon
                  name="menu-close"
                  size={props.styles === "primary" ? "24" : "18"}
                  onClick={() => {
                    if (props.onChange) {
                      props.onChange({
                        target: { value: "", name: props.name },
                      } as any);
                    }
                  }}
                />
              </div>
            )}
          </>
        </div>

        {props.error && props.errortext && (
          <Box className="c-font-14-19 c-font-color-4" component="p" mt={0.5}>
            {props.errortext}
          </Box>
        )}
      </div>
    );
  },
);

interface Props extends InputUnstyledProps {
  label?: string;
  errortext?: string;
  name?: string;
  styles?: IInputType;
  type?: "text" | "number" | "password";
  clearBtn?: boolean;
}

export const Input = ({
  className,
  label,
  name,
  styles,
  placeholder,
  value,
  error,
  errortext,
  type,
  clearBtn,
  onChange,
  onFocus,
  onBlur,
  onKeyDown,
  onClick,
}: Props) => {
  return (
    <CustomInput
      className={className}
      name={name}
      styles={styles}
      aria-label={label}
      placeholder={placeholder}
      value={value}
      error={error}
      type={type}
      errortext={errortext}
      onChange={onChange}
      onFocus={onFocus}
      onBlur={onBlur}
      onKeyDown={onKeyDown}
      onClick={onClick}
    />
  );
};

Input.defaultProps = {
  styles: "primary",
  type: "text",
  clearBtn: true,
} as Partial<Props>;
