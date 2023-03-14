import classnames from "classnames";
import { Box } from "@mui/material";
import { Trans } from "@lingui/macro";

import { Button } from "@components";

import st from "./error-boundary-block.module.css";

interface ErrorBoundaryBlockProps {
  className?: string;
  errorText?: string;
}

export const ErrorBoundaryBlock = ({
  className,
  errorText,
}: ErrorBoundaryBlockProps) => {
  const reloadPage = () => {
    location.reload();
  };

  return (
    <div className={classnames(st.wrapper, "background-other", className)}>
      <Box component="p" className="c-font-color" mb={2}>
        <Trans>An unexpected error has occurred.</Trans>
      </Box>

      <Button
        className={st.button}
        type="button"
        style="colorfull"
        onClick={reloadPage}
      >
        <div>
          <Trans>Reload the page</Trans>
        </div>
      </Button>

      <Box
        component="p"
        className="c-font-color"
        mt={4}
        sx={{ fontSize: "12px" }}
      >
        Details: {errorText}
      </Box>
    </div>
  );
};
