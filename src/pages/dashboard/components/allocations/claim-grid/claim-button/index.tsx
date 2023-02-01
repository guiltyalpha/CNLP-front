import { useEffect, useState } from "react";
import { Box } from "@mui/material";
import { Trans } from "@lingui/macro";

import { IButtonType, IAllocation, IButtonRenamingData } from "@models";
import { Button } from "@components";

type Props = {
  allocation: IAllocation;
  className?: string;
  buttonRenamingData: IButtonRenamingData;
  saleInProgress: string | null | undefined;
  onClick: (data: IAllocation) => void;
};

const SUBMIT_BUTTON_NAMES = {
  SUCCESS: "Success",
  REJECTED: "Rejected",
  FAILED: "Failed",
  CLAIM: "Claim",
  WAITING_FOR_DISTRIBUTION: "Waiting for Distribution",
};

const buttonStyle: { [key: string]: IButtonType } = {
  [SUBMIT_BUTTON_NAMES.SUCCESS]: "checked",
  [SUBMIT_BUTTON_NAMES.REJECTED]: "error",
  [SUBMIT_BUTTON_NAMES.FAILED]: "error",
  [SUBMIT_BUTTON_NAMES.WAITING_FOR_DISTRIBUTION]: "primary",
  [SUBMIT_BUTTON_NAMES.CLAIM]: "primary",
};

export const ClaimButton = ({
  allocation,
  className,
  buttonRenamingData,
  saleInProgress,
  onClick,
}: Props) => {
  const [buttonName, setButtonName] = useState<
    "Claim" | "Success" | "Rejected" | "Failed" | "Waiting for Distribution"
  >("Claim");
  const [isDisabled, setIsDisabled] = useState<boolean>(false);

  useEffect(() => {
    if (allocation.availableClaim === 0) {
      // @ts-ignore
      setButtonName(SUBMIT_BUTTON_NAMES.WAITING_FOR_DISTRIBUTION);
      setIsDisabled(true);

      return;
    }

    setIsDisabled(false);
  }, []);

  useEffect(() => {
    if (
      !buttonRenamingData.saleId ||
      buttonRenamingData.saleId === allocation.saleId
    ) {
      setButtonName(buttonRenamingData.name);
    }
  }, [buttonRenamingData]);

  return allocation.availableClaim > 0 ? (
    <Button
      style={buttonStyle[buttonName]}
      className={className}
      loading={allocation.saleId === saleInProgress}
      disabled={isDisabled}
      onClick={() => onClick(allocation)}
    >
      {`${buttonName} ${allocation?.availableClaim} ${allocation?.tokenSymbol}`}
    </Button>
  ) : (
    <Box
      className="c-text-center c-full-width c-font-16-22 c-font-color-2 c-fw-500"
      component="p"
      mt={1.75}
    >
      <Trans>No Available Tokens</Trans>
    </Box>
  );
};
