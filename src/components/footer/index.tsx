import { Link } from "react-router-dom";
import classnames from "classnames";
import { Box } from "@mui/material";
import { Trans } from "@lingui/macro";

import { PRODUCTS_LINKS, KNOWLEDGE_BASE_LINKS } from "@models";
import { Icon, SocialMedia, Subscription } from "@components";

import { Menu } from "./components/menu";

const SOCIAL_MEDIA_LINKS = {
  telegram: "https://go.alphaguilty.io/telegram",
  discord: "https://go.alphaguilty.io/discord",
  twitter: "https://go.alphaguilty.io/twitter",
  medium: "https://go.alphaguilty.io/medium",
  tiktok: "https://go.alphaguilty.io/tiktok",
  youtube: "https://go.alphaguilty.io/youtube",
};

import st from "./footer.module.css";

export const Footer = () => {
  return (
    <footer className={st["footer-wrapper"]}>
      <div className={classnames(st.footer, "c-wrap")}>
        <section className={classnames(st.section, st.bl1)}>
          <Link to="/" className={st.logo}>
            <Icon name="logo" height="24" width="140" />
          </Link>

          <p className={classnames(st["copyright-text"], "c-font-12-16")}>
            <Trans>© 2022 AlphaGuilty.</Trans>
          </p>

          <div className={classnames(st.nav, "c-font-12-16")}>
            <Link to="/terms-and-condition" className={st.link}>
              <Trans>Terms of Service</Trans>
            </Link>

            <p className={st.divider}>|</p>

            <Link
              to="/privacy-policy"
              className={classnames(st.link, "c-font-12-16")}
            >
              <Trans>Privacy Policy</Trans>
            </Link>
          </div>
        </section>

        <section className={classnames(st.section, st.bl2)}>
          <h3 className={classnames(st.title, "c-font-16-22")}>Product</h3>

          <Menu links={PRODUCTS_LINKS} />
        </section>

        <section className={classnames(st.section, st.bl3)}>
          <h3 className={classnames(st.title, "c-font-16-22")}>AlphaAcademy</h3>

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
              twitter={SOCIAL_MEDIA_LINKS.twitter}
              telegram={SOCIAL_MEDIA_LINKS.telegram}
              discord={SOCIAL_MEDIA_LINKS.discord}
              medium={SOCIAL_MEDIA_LINKS.medium}
              tiktok={SOCIAL_MEDIA_LINKS.tiktok}
              youtube={SOCIAL_MEDIA_LINKS.youtube}
            />
          </Box>
        </section>
      </div>
    </footer>
  );
};
