import classnames from "classnames";
import { NavLink } from "react-router-dom";
import { useContextSelector } from "use-context-selector";

import { Icon } from "@components";
import { AppContext } from "@context";
import { IMenuItem } from "@models";

import { Box } from "@mui/system";
import { Trans } from "@lingui/macro";

type Props = {
  link: IMenuItem;
  status: "active" | "new" | "soon";
};

export const SLink = ({ link, status }: Props) => {
  const setIsMenuOpen = useContextSelector(
    AppContext,
    state => state.setIsMenuOpen,
  );

  return (
    <>
      {(status === "active" || status === "new") && (
        <>
          {link.type === "self" && (
            <NavLink
              // @ts-ignore
              to={link.path}
              className={linkData =>
                classnames(
                  { active: linkData.isActive },
                  "c-button-main c-font-14-24",
                )
              }
              onClick={() => {
                if (link.closeMenu && setIsMenuOpen) {
                  setIsMenuOpen(false);
                }
              }}
            >
              {link.icon && <Icon size="24" name={link.icon} />}

              <span>{link.title}</span>

              {status === "new" && (
                <Box
                  component="span"
                  className="c-button-disabled-new c-font-12-15"
                  mr={0.01}
                >
                  <Trans>NEW</Trans>
                </Box>
              )}
            </NavLink>
          )}

          {(link.type === "redirect" || link.type === "reopen") && (
            <a
              className="c-button-main c-font-14-24"
              href={link.path}
              target={link.type === "redirect" ? "_blank" : "_self"}
              rel="noreferrer"
              onClick={() => {
                if (link.closeMenu && setIsMenuOpen) {
                  setIsMenuOpen(false);
                }
              }}
            >
              {link.icon && <Icon size="24" name={link.icon} />}

              <span>{link.title}</span>
            </a>
          )}
        </>
      )}

      {status === "soon" && (
        <p className="c-button-main c-button-disabled c-font-14-24">
          {link.icon && <Icon size="24" name={link.icon} />}

          {link.title}

          <Box
            component="span"
            className="c-button-disabled-soon c-font-12-15"
            mr={0.01}
          >
            <Trans>SOON</Trans>
          </Box>
        </p>
      )}
    </>
  );
};
