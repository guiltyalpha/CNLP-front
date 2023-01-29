import { Button, Icon } from "@components";
import { Box } from "@mui/material";
import { useState } from "react";

type Props = {
  className?: string;
  text?: string;
  isSocialLoaded?: boolean;
  iconSize?: string;
  clickInitFn?: any;
};

export const EmailLogin = ({
  isSocialLoaded,
  className,
  iconSize,
  text,
  clickInitFn,
}: Props) => {
  const [isLoaded, setIsLoaded] = useState<boolean>(true);

  const onClick = () => {
    if (clickInitFn) {
      clickInitFn();
    }

    setIsLoaded(false);
  };

  return (
    <Button
      style="task"
      size="task"
      type="button"
      className={className}
      loading={!isLoaded || !isSocialLoaded}
      disabled={!isLoaded || !isSocialLoaded}
      onClick={onClick}
    >
      <>
        <Icon style={{ fill: "#D5F222" }} name="email-signup" size={iconSize} />

        <Box component="span" ml={1}>
          {text}
        </Box>
      </>
    </Button>
  );
};
