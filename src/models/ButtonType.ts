export type IButtonType =
  | "primary"
  | "colorfull"
  | "colorfull-error"
  | "secondary"
  | "outlined"
  | "ghost"
  | "link"
  | "w-primary"
  | "checked"
  | "checked-disabled"
  | "error"
  | "task"
  | "store"
  | "icon";

export const BtnSizes: any = {
  small: {
    padding: "9px 20px",
    minWidth: "auto",
    whiteSpace: "nowrap",
  },
  medium: {
    padding: "13px 24px",
    minWidth: "auto",
    whiteSpace: "nowrap",
  },
  task: {
    padding: "8px 12px",
    minWidth: "auto",
    whiteSpace: "nowrap",
  },
};

export const BtnTypes: any = {
  primary: {
    color: "var(--button-primary-text-color)",
    background: "var(--button-primary-background-color)",
    ":hover": {
      background: "var(--button-primary-hover-background-color)",
    },
    ":active": {
      background: "var(--button-primary-hover-background-color)",
    },
    ":visited": {
      background: "var(--button-primary-pressed-background-color)",
    },
    ":focus": {
      background: "var(--button-primary-focus-background-color)",
    },
    ":focus-visible": {
      outline: "2px solid var(--button-primary-hover-background-color)",
      outlineOffset: "2px",
    },
    "&:disabled": {
      background: "var(--button-primary-disabled-background-color)",
      cursor: "not-allowed",
    },
  },
  colorfull: {
    overflow: "hidden",
    position: "relative",
    zIndex: "2",
    color: "#87f696",
    border: "none",
    borderRadius: "10px",
    background:
      "linear-gradient(to right, #547EBE 0%, #51DC5E 100%) left 10px top / calc(100% - 20px) 1px no-repeat, linear-gradient(to right, #547EBE 0%, #51DC5E 100%) left 10px bottom / calc(100% - 20px) 1px no-repeat",
    "&::before, &::after": {
      content: "''",
      position: "absolute",
      height: "calc(100% - 2px)",
      width: "10px",
      top: "0",
    },
    "&::before": {
      left: "0",
      borderRadius: "10px 0 0px 10px",
      border: "1px solid #547EBE",
      borderRight: "none",
    },
    "&::after": {
      right: "0",
      borderRadius: "0 10px 10px 0",
      border: "1px solid #51DC5E",
      borderLeft: "none",
    },
    "& div": {
      overflow: "hidden",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      top: "0",
      right: "0",
      bottom: "0",
      left: "0",
      zIndex: "2",
    },
    "& div::before": {
      content: "''",
      position: "absolute",
      width: "100%",
      height: "100%",
      top: "0",
      left: "0",
      background:
        "linear-gradient(55.95deg, #547EBE 0%, #51DC5E 100%) 0 0 / auto 100% no-repeat",
      opacity: "0",
      transition: "opacity 0.3s ease 0s",
      zIndex: "-1",
    },
    "&:hover div::before": {
      opacity: ".5",
    },
    // ":hover": {
    //   background: "linear-gradient(122.62deg, rgb(84 126 190 / 14%) 14.13%, rgb(81 220 94 / 14%) 85.37%), rgb(0 0 0 / 15%)",
    // },
    // ":active": {
    //   background: "linear-gradient(122.62deg, rgb(84 126 190 / 14%) 14.13%, rgb(81 220 94 / 14%) 85.37%), rgb(0 0 0 / 15%)",
    // },
    // ":visited": {
    //   background: "linear-gradient(122.62deg, rgb(84 126 190 / 14%) 14.13%, rgb(81 220 94 / 14%) 85.37%), rgb(0 0 0 / 15%)",
    // },
    // ":focus": {
    //   background: "linear-gradient(122.62deg, rgb(84 126 190 / 14%) 14.13%, rgb(81 220 94 / 14%) 85.37%), rgb(0 0 0 / 15%)",
    // },
    ":focus-visible": {
      borderRadius: "10px",
      outline: "2px solid var(--button-primary-hover-background-color)",
      outlineOffset: "2px",
    },
    "&:disabled": {
      background: "#3F4646",
      color: "#101313",
      cursor: "not-allowed",

      "&::before": {
        border: "none",
      },
      "&::after": {
        border: "none",
      },
    },
  },
  "colorfull-error": {
    color: "#fc5b3f",
    background: "rgb(0 0 0 / 20%)",
    borderColor: "#fc5b3f",
    fontSize: "16px",
    lineHeight: "22px",
    ":hover": {
      background: "rgba(252, 91, 63, 0.05)",
    },
    ":active": {
      background: "rgba(252, 91, 63, 0.1)",
    },
    ":visited": {
      background: "rgba(252, 91, 63, 0.1)",
    },
    ":focus": {
      background: "rgba(252, 91, 63, 0.05)",
    },
    ":focus-visible": {
      outline: "2px solid #fc5b3f",
      background: "rgba(252, 91, 63, 0.05)",
      outlineOffset: "2px",
    },
    "&:disabled": {
      color: "rgba(255, 255, 255, 0.1)",
      background: "rgba(0, 0, 0, 0.25)",
      borderColor: "rgba(255, 255, 255, 0.1)",
      cursor: "not-allowed",
    },
  },
  secondary: {
    color: "var(--button-secondary-text-color)",
    background: "var(--button-secondary-background-color)",
    backdropFilter: "blur(10px)",
    ":hover": {
      background: "var(--button-secondary-hover-background-color)",
    },
    ":active": {
      background: "var(--button-secondary-hover-background-color)",
    },
    ":visited": {
      background: "var(--button-secondary-pressed-background-color)",
    },
    ":focus": {
      background: "var(--button-secondary-focus-background-color)",
    },
    ":focus-visible": {
      outline: "2px solid var(--button-primary-hover-background-color)",
      outlineOffset: "2px",
    },
    "&:disabled": {
      background: "var(--button-secondary-disabled-background-color)",
      cursor: "not-allowed",
    },
  },
  ghost: {
    color: "var(--button-ghost-text-color)",
    background: "var(--button-ghost-background-color)",
    ":hover": {
      background: "var(--button-ghost-hover-background-color)",
    },
    ":active": {
      background: "var(--button-ghost-hover-background-color)",
    },
    ":visited": {
      background: "var(--button-ghost-pressed-background-color)",
    },
    ":focus": {
      borderColor: "var(--button-ghost-focus-border-color)",
      background: "var(--button-ghost-focus-background-color)",
    },
    ":focus-visible": {
      outline: "2px solid var(--button-primary-hover-background-color)",
      outlineOffset: "2px",
    },
    "&:disabled": {
      background: "var(--button-ghost-disabled-background-color)",
      cursor: "not-allowed",
    },
  },
  outlined: {
    color: "var(--button-outlined-text-color)",
    background: "var(--button-outlined-background-color)",
    borderColor: "var(--button-outlined-border-color)",
    ":hover": {
      background: "var(--button-outlined-hover-background-color)",
    },
    ":active": {
      background: "var(--button-outlined-hover-background-color)",
    },
    ":visited": {
      background: "var(--button-outlined-pressed-background-color)",
    },
    ":focus": {
      background: "var(--button-outlined-focus-background-color)",
    },
    ":focus-visible": {
      outline: "2px solid var(--button-primary-hover-background-color)",
      outlineOffset: "2px",
    },
    "&:disabled": {
      background: "var(--button-outlined-disabled-background-color)",
      cursor: "not-allowed",
    },
  },
  "w-primary": {
    color: "var(--button-wprimary-text-color)",
    background: "var(--button-wprimary-background-color)",
    ":hover": {
      background: "var(--button-wprimary-hover-background-color)",
    },
    ":active": {
      background: "var(--button-wprimary-hover-background-color)",
    },
    ":visited": {
      background: "var(--button-wprimary-pressed-background-color)",
    },
    ":focus": {
      background: "var(--button-wprimary-focus-background-color)",
    },
    ":focus-visible": {
      outline: "2px solid var(--button-wprimary-border-color)",
      outlineOffset: "2px",
    },
    "&:disabled": {
      background: "var(--button-wprimary-disabled-background-color)",
      cursor: "not-allowed",
    },
  },
  checked: {
    color: "var(--button-checked-text-color)",
    background: "var(--button-checked-background-color)",
    ":hover": {
      background: "var(--button-checked-hover-background-color)",
    },
    ":active": {
      background: "var(--button-checked-hover-background-color)",
    },
    ":visited": {
      background: "var(--button-checked-pressed-background-color)",
    },
    ":focus": {
      background: "var(--button-checked-focus-background-color)",
    },
    ":focus-visible": {
      outline: "2px solid var(--button-checked-border-color)",
      outlineOffset: "2px",
    },
    "&:disabled": {
      color: "var(--button-checked-disabled-text-color)",
      background: "var(--button-checked-disabled-background-color)",
      cursor: "not-allowed",
    },
  },
  error: {
    color: "var(--button-error-text-color)",
    background: "var(--button-error-background-color)",
    ":hover": {
      background: "var(--button-error-hover-background-color)",
    },
    ":active": {
      background: "var(--button-error-hover-background-color)",
    },
    ":visited": {
      background: "var(--button-error-pressed-background-color)",
    },
    ":focus": {
      background: "var(--button-error-focus-background-color)",
    },
    ":focus-visible": {
      outline: "2px solid var(--button-error-border-color)",
      outlineOffset: "2px",
    },
    "&:disabled": {
      color: "var(--button-error-disabled-text-color)",
      background: "var(--button-error-disabled-background-color)",
      cursor: "not-allowed",
    },
  },
  link: {
    padding: "0 8px",
    color: "var(--button-link-text-color)",
    background: "transparent",
    ":hover": {
      textDecoration: "underline",
    },
    ":active": {
      textDecoration: "underline",
    },
    ":visited": {
      textDecoration: "underline",
    },
    ":focus": {
      textDecoration: "underline",
    },
    ":focus-visible": {
      textDecoration: "underline",
      outline: "2px solid var(--button-link-border-color)",
      outlineOffset: "2px",
    },
    "&:disabled": {
      color: "var(--button-link-disabled-text-color)",
      cursor: "not-allowed",
    },
  },
  task: {
    color: "var(--button-task-text-color)",
    background: "var(--button-task-background-color)",
    ":hover": {
      background: "var(--button-task-hover-background-color)",
    },
    ":active": {
      background: "var(--button-task-hover-background-color)",
    },
    ":visited": {
      background: "var(--button-task-pressed-background-color)",
    },
    ":focus": {
      background: "var(--button-task-focus-background-color)",
    },
    ":focus-visible": {
      outline: "2px solid var(--button-task-border-color)",
      outlineOffset: "2px",
    },
    "&:disabled": {
      color: "var(--button-task-disabled-text-color)",
      cursor: "not-allowed",
    },
  },
  store: {
    height: "40px",
    padding: 0,
    color: "transparent",
    background: "transparent",
    border: "none",
    ":focus-visible": {
      outline: "2px solid var(--button-primary-hover-background-color)",
      outlineOffset: "2px",
    },
  },
  icon: {
    padding: "0",
    background: "transparent",
    lineHeight: "1",
    border: "none",
    display: "flex",
    alignItems: "center",
    ":focus-visible": {
      outline: "2px solid var(--button-primary-hover-background-color)",
      outlineOffset: "2px",
    },
    "&:disabled": {
      color: "var(--button-task-disabled-text-color)",
      cursor: "not-allowed",
    },
  },
};

BtnTypes["checked-disabled"] = {
  ...BtnTypes.checked,
  "&:disabled": {
    background: "var(--button-checked-background-color)",
    cursor: "not-allowed",
  },
};
