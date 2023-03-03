import { useMemo, useState } from "react";
import { Box } from "@mui/material";
import { useContextSelector } from "use-context-selector";
import classnames from "classnames";

import { Icon, Button } from "@components";
import { AppContext } from "@context";

import st from "./invite-ref-form.module.css";
import { Trans } from "@lingui/macro";

type Props = {
  className: string;
};

export const InviteRefForm = ({ className }: Props) => {
  const [isLinkCopied, setIsLinkCopied] = useState<boolean>(false);
  const [isCodeCopied, setIsCodeCopied] = useState<boolean>(false);

  const accountInfo = useContextSelector(
    AppContext,
    state => state.accountInfo,
  );

  const referralCode: string | null = useMemo(() => {
    if (accountInfo?.referralInfo?.code) {
      return accountInfo?.referralInfo?.code;
    }

    return null;
  }, [accountInfo]);

  const referralLink = useMemo(() => {
    return `${window.location.origin}/referral-invite?code=${referralCode}`;
  }, [referralCode]);

  const handleCopy = (type: "link" | "code") => {
    if (!referralCode) {
      return;
    }

    if (type === "link") {
      navigator.clipboard.writeText(referralLink);
      setIsLinkCopied(true);

      setTimeout(() => {
        setIsLinkCopied(false);
      }, 1500);

      return;
    }

    setIsCodeCopied(true);
    navigator.clipboard.writeText(referralCode);

    setTimeout(() => {
      setIsCodeCopied(false);
    }, 1500);
  };

  return (
    <section className={classnames(className, st.wrapper)}>
      <Box className={st["item-wrapper"]}>
        <p className="c-font-12-16 c-font-color-5">
          <Trans>Invite Link</Trans>
        </p>

        <div className={st["item-value"]}>
          <Box className="c-font-14-20 c-font-color" mr={1}>
            {referralLink}
          </Box>

          <Box ml="auto">
            <Button
              className="c-font-color"
              style="icon"
              type="button"
              onClick={() => {
                handleCopy("link");
              }}
            >
              <Icon
                style={{
                  color: !isLinkCopied ? "#fafafa" : "#87f696",
                }}
                name={!isLinkCopied ? "account-copy" : "check-mark"}
                size="24"
              />
            </Button>
          </Box>
        </div>
      </Box>

      <Box className={st["item-wrapper"]}>
        <p className="c-font-12-16 c-font-color-5">
          <Trans>Invite Code</Trans>
        </p>

        <div className={st["item-value"]}>
          <Box className="c-font-14-20 c-font-color" mr={1}>
            {referralCode}
          </Box>

          <Box ml="auto">
            <Button
              className="c-font-color"
              style="icon"
              type="button"
              onClick={() => {
                handleCopy("code");
              }}
            >
              <Icon
                style={{
                  color: !isCodeCopied ? "#fafafa" : "#87f696",
                }}
                name={!isCodeCopied ? "account-copy" : "check-mark"}
                size="24"
              />
            </Button>
          </Box>
        </div>
      </Box>
    </section>
  );
};

InviteRefForm.defaultProps = {
  className: "",
} as Partial<Props>;
