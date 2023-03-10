import { useEffect, useState } from "react";
import { Box } from "@mui/material";
import classnames from "classnames";
import { useLocation } from "react-router-dom";
import { useContextSelector } from "use-context-selector";
import { t, Trans } from "@lingui/macro";

import { Scroll, Decor, Account, LanguagesSelector } from "@components";
import { AppContext } from "@context";
import { PATHS, IMenuItem, ELinks, EPATH_IDS } from "@models";

import { Sublinks } from "./components/sublinks";
import { SLink } from "./components/link";

import st from "./sidebar.module.css";

export const Sidebar = () => {
  const MENU: IMenuItem[] = [
    {
      id: EPATH_IDS.HOME,
      path: "/",
      icon: "menu-home",
      title: t({ id: "Home", message: "Home" }),
      type: "self",
      status: "active",
      closeMenu: true,
    },
    {
      id: EPATH_IDS.LOYALTY,
      path: "/quest",
      icon: "menu-loyalty",
      title: "AlphaQuest",
      type: "self",
      status: "new",
      closeMenu: true,
    },
    {
      id: EPATH_IDS.REFERRAL,
      path: "/referral",
      icon: "menu-referral",
      title: t({ id: "Referral sidebar", message: "Referral" }),
      type: "self",
      status: "new",
      closeMenu: true,
    },
    {
      id: EPATH_IDS.COMMUNITY,
      icon: "menu-community",
      title: t({ id: "Community", message: "Community" }),
      status: "active",
      sublist: [
        {
          id: 1,
          path: ELinks.twitter,
          title: "Twitter",
          type: "redirect",
          status: "active",
          closeMenu: true,
        },
        {
          id: 2,
          path: ELinks.telegram,
          title: "Telegram",
          type: "redirect",
          status: "active",
          closeMenu: true,
        },
        {
          id: 3,
          path: ELinks.discord,
          title: "Discord",
          type: "redirect",
          status: "active",
          closeMenu: true,
        },
        {
          id: 5,
          path: ELinks.tiktok,
          title: "TikTok",
          type: "redirect",
          status: "active",
          closeMenu: true,
        },
        {
          id: 6,
          path: ELinks.youtube,
          title: "Youtube",
          type: "redirect",
          status: "active",
          closeMenu: true,
        },
      ],
    },
    {
      id: EPATH_IDS.KNOWLEDGE,
      icon: "menu-knowledge",
      title: t({ id: "AlphaAcademy", message: "AlphaAcademy" }),
      status: "active",
      sublist: [
        {
          id: 2,
          path: process.env.REACT_APP_BLOG_HOST || "/",
          title: t({ id: "Blog", message: "Blog" }),
          type: "reopen",
          status: "active",
          closeMenu: true,
        },
        {
          id: 3,
          path: ELinks.youtube,
          title: t({ id: "Videos", message: "Videos" }),
          type: "redirect",
          status: "active",
          closeMenu: true,
        },
      ],
    },
    {
      id: EPATH_IDS.EVENTS,
      icon: "menu-events",
      title: t({ id: "Events", message: "Events" }),
      status: "active",
      sublist: [
        {
          id: 1,
          path: "/events/twitterspace2",
          title: t({ id: "Twitter space 2", message: "Twitter space 2" }),
          type: "self",
          status: "active",
          closeMenu: true,
        },
        {
          id: 2,
          path: "/events/online-meetup",
          title: t({ id: "Online meetup", message: "Online meetup" }),
          type: "self",
          status: "active",
          closeMenu: true,
        },
      ],
    },
    {
      id: EPATH_IDS.MORE,
      icon: "menu-more",
      title: t({ id: "More", message: "More" }),
      status: "active",
      sublist: [
        {
          id: 1,
          path: "/terms-and-condition",
          title: t({
            id: "Terms and Conditions",
            message: "Terms and Conditions",
          }),
          type: "self",
          status: "active",
          closeMenu: true,
        },
        {
          id: 2,
          path: "/privacy-policy",
          title: t({ id: "Privacy Policy", message: "Privacy Policy" }),
          type: "self",
          status: "active",
          closeMenu: true,
        },
        {
          id: 3,
          path: "/cookies-policy",
          title: t({ id: "Cookies Policy", message: "Cookies Policy" }),
          type: "self",
          status: "active",
          closeMenu: true,
        },
      ],
    },
  ];

  const location = useLocation();
  const [openedMenu, setOpenedMenu] = useState<number | null>(null);
  const [menu] = useState<IMenuItem[]>(MENU);

  const accountInfo = useContextSelector(
    AppContext,
    state => state.accountInfo,
  );
  const isMenuOpen = useContextSelector(AppContext, state => state.isMenuOpen);

  const defineOpenedMenu = (path: string) => {
    if ((PATHS as any)[path]) {
      setOpenedMenu((PATHS as any)[path]);
    } else {
      setOpenedMenu(null);
    }
  };

  const handleOpenMenu = (id: number) => {
    if (id !== openedMenu) {
      setOpenedMenu(id);
    } else {
      defineOpenedMenu(location.pathname);
    }
  };

  useEffect(() => {
    defineOpenedMenu(location.pathname);
  }, [location.pathname]);

  return (
    <section className={classnames(st.wrapper, { [st.opend]: isMenuOpen })}>
      <nav className={st["nav-wrapper"]}>
        <Scroll>
          <ul className={st.nav}>
            {menu.map(link => {
              return (
                (link.path || link.sublist) && (
                  <li key={link.id}>
                    {link.sublist && link.sublist.length && (
                      <Sublinks
                        openedMenu={openedMenu}
                        link={link}
                        handleOpenMenu={handleOpenMenu}
                        status={link.status}
                      />
                    )}

                    {link.path && !link.sublist && (
                      <SLink link={link} status={link.status} />
                    )}
                  </li>
                )
              );
            })}
          </ul>

          <Box className={st.languageSelector}>
            <LanguagesSelector />
          </Box>
        </Scroll>
      </nav>

      <footer className={st.footer}>
        {!accountInfo?.connected && (
          <Box className={st.account} mx={2} mb={2}>
            <Account redirectUrl="/account" />
          </Box>
        )}

        <div className={st["footer-bord"]}>
          <div className={st["footer-content"]}>
            <Box
              component="p"
              className={classnames(st["footer-title"], "c-font-16-20")}
              sx={{ mb: 1.5, fontWeight: 600 }}
            >
              <Trans id="Want to Boost community of your Project? s">
                Want to Boost community of your Project?
              </Trans>
            </Box>

            <Box
              component="a"
              className="c-font-16-22 c-text-link"
              sx={{ fontWeight: 500, zIndex: 1 }}
              href={ELinks.getInTouch}
              target="_blank"
              rel="noreferrer"
            >
              <Trans>Get in Touch</Trans>
            </Box>
          </div>

          <Decor />
        </div>
      </footer>
    </section>
  );
};
