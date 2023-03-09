import { useMemo } from "react";
import { Link } from "react-router-dom";
import classnames from "classnames";
import { Box } from "@mui/material";
import { t, Trans } from "@lingui/macro";
import { DateTime } from "luxon";

import { PRODUCTS_LINKS, ELinks, IMenuLink } from "@models";
import { Icon, SocialMedia, Subscription } from "@components";

import { Menu } from "./components/menu";

import st from "./footer.module.css";

export const Footer = () => {
  const KNOWLEDGE_BASE_LINKS: IMenuLink[] = [
    {
      id: 3,
      path: process.env.REACT_APP_BLOG_HOST || "/",
      title: t({ id: "Blog", message: "Blog" }),
      disabled: false,
      type: "reopen",
    },
    {
      id: 5,
      path: ELinks.youtube,
      title: t({ id: "Videos", message: "Videos" }),
      disabled: false,
      type: "redirect",
    },
    {
      id: 1,
      path: ELinks.alphaLabs,
      title: "AlphaLabs",
      disabled: false,
      type: "redirect",
    },
  ];

  const currentYear = useMemo(() => {
    return DateTime.now().year;
  }, []);

  return (
    <footer className={st["footer-wrapper"]}>
      <div className={classnames(st.footer, "c-wrap")}>
        <section className={classnames(st.section, st.bl1)}>
          <Link to="/" className={st.logo}>
            <Icon name="logo" height="24" width="140" />
          </Link>

          <p className={classnames(st["copyright-text"], "c-font-12-16")}>
            © {currentYear} AlphaGuilty.
          </p>

          <div className={classnames(st.nav, "c-font-12-16")}>
            <Link to="/terms-and-condition" className={st.link}>
              <Trans>Terms of Service</Trans>
            </Link>

            <p className={st.divider}></p>

            <Link
              to="/privacy-policy"
              className={classnames(st.link, "c-font-12-16")}
            >
              <Trans>Privacy Policy</Trans>
            </Link>
          </div>
          <Link
            to="/cookies-policy"
            className={classnames(st.link, "c-font-12-16")}
          >
            <Trans>Cookies Policy</Trans>
          </Link>
        </section>

        <section className={classnames(st.section, st.bl2)}>
          <h3 className={classnames(st.title, "c-font-16-22")}>
            <Trans>Product</Trans>
          </h3>

          <Menu links={PRODUCTS_LINKS} />
        </section>

        <section className={classnames(st.section, st.bl3)}>
          <h3 className={classnames(st.title, "c-font-16-22")}>
            <Trans>AlphaAcademy</Trans>
          </h3>

          <Menu links={KNOWLEDGE_BASE_LINKS} />
        </section>

        <section className={classnames(st.section, st.email)}>
          <h3 className={classnames(st.title, "c-font-16-22")}>
            <Trans>Subscribe to our newsletter</Trans>
          </h3>

          <Subscription />

          <Box mt={1.5}>
            <SocialMedia
              size="20"
              twitter={ELinks.twitter}
              telegram={ELinks.telegram}
              discord={ELinks.discord}
              tiktok={ELinks.tiktok}
              youtube={ELinks.youtube}
            />
          </Box>
        </section>
      </div>
    </footer>
  );
};
