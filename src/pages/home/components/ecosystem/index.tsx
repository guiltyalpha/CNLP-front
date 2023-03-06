import classnames from "classnames";
import { Box } from "@mui/material";
import { Splide, SplideTrack, SplideSlide } from "@splidejs/react-splide";
import { t, Trans } from "@lingui/macro";

import { Icon } from "@components";
import { ELinks, IEcosystemItem } from "@models";

import { Item } from "./components/item";

import st from "./ecosystem.module.css";

export const Ecosystem = () => {
  const EcosystemData: IEcosystemItem[] = [
    {
      id: 1,
      title: "AlphaLauncher",
      description: t({
        id: "Multichain NFT / token sales with guaranteed allocations for real users",
        message:
          "Multichain NFT / token sales with guaranteed allocations for real users",
      }),
      status: "active",
      statusText: "",
      path: "/alpha-launcher",
      type: "self",
      icon: "ecosystem-launcher",
    },
    {
      id: 2,
      title: "AlphaQuest",
      description: t({
        id: "Earn crypto, allocations, and gifts with $0 investment",
        message: "Earn crypto, allocations, and gifts with $0 investment",
      }),
      status: "active",
      statusText: "",
      path: "/quest",
      type: "self",
      icon: "ecosystem-loyalty",
    },
    {
      id: 3,
      title: "AlphaLabs",
      description: t({
        id: "White-label services to create blockchain startup or presale from scratch",
        message:
          "White-label services to create blockchain startup or presale from scratch",
      }),
      status: "active",
      statusText: "",
      path: ELinks.getInTouch,
      type: "redirect",
      icon: "ecosystem-accelerator",
    },
    {
      id: 4,
      title: "AlphaBox",
      description: t({
        id: "Multi-packages of presales - get 3+ high-valued assets in one sale, boosting your portfolio",
        message:
          "Multi-packages of presales - get 3+ high-valued assets in one sale, boosting your portfolio",
      }),
      status: "soon",
      statusText: t({ id: "SOON", message: "SOON" }),
      path: "/",
      type: "self",
      icon: "ecosystem-alphabox",
    },
    {
      id: 5,
      title: "AlphaReferrals",
      description: t({
        id: "Increase your crypto earnings by inviting your friends to join our referral program. Let your referral network make money for you!",
        message:
          "Increase your crypto earnings by inviting your friends to join our referral program. Let your referral network make money for you!",
      }),
      status: "soon",
      statusText: t({ id: "SOON", message: "SOON" }),
      path: "/",
      type: "self",
      icon: "ecosystem-referrals",
    },
    {
      id: 6,
      title: "AlphaReminder",
      description: t({
        id: "Never miss upcoming presales, events, meetups, and webinars, which happen all over the space almost every day",
        message:
          "Never miss upcoming presales, events, meetups, and webinars, which happen all over the space almost every day",
      }),
      status: "soon",
      statusText: t({ id: "SOON", message: "SOON" }),
      path: "/",
      type: "self",
      icon: "ecosystem-alphareminder",
    },
  ];

  return (
    <Box
      className={classnames(st.wrapper, "c-wrap")}
      mb={{ xs: 6, sm: 12.5 }}
      pr={{ xs: 0, sm: 3, xl: 6.87 }}
    >
      <Box
        className="c-font-20-24 c-sm-font-32-38 c-fw-500 c-font-color"
        component="h3"
        mb={{ xs: 1.5, sm: 2.5 }}
      >
        <Trans>AlphaGuilty offers a crypto-gaining ecosystem</Trans>
      </Box>

      <section className={st.slider}>
        {EcosystemData.length > 0 && (
          <Splide
            className={st["slider-wrapper"]}
            options={{
              rewind: false,
              fixedWidth: "266px",
              gap: 12,
              pagination: false,
              trimSpace: false,
              mediaQuery: "min",
              perPage: 1,
              perMove: 1,
              flickPower: 300,
              breakpoints: {
                768: {
                  fixedWidth: "",
                  perPage: 3,
                  perMove: 3,
                },
                1125: {
                  perPage: 4,
                  perMove: 4,
                },
              },
            }}
            tag="section"
            hasTrack={false}
          >
            <div className={st.list}>
              <SplideTrack>
                {EcosystemData.map((data: IEcosystemItem) => (
                  <SplideSlide key={data.id}>
                    <Item data={data} classname={st[`item-${data.id}`]} />
                  </SplideSlide>
                ))}
              </SplideTrack>

              <div className={classnames(st.nav, "splide__arrows")}>
                <button
                  className={classnames(
                    st.btn,
                    "splide__arrow splide__arrow--prev",
                  )}
                >
                  <Icon
                    size="24"
                    name="arrow-straight"
                    style={{ transform: "rotate(-90deg)" }}
                  />
                </button>

                <button
                  className={classnames(
                    st.btn,
                    "splide__arrow splide__arrow--next",
                  )}
                >
                  <Icon
                    size="24"
                    name="arrow-straight"
                    style={{ transform: "rotate(90deg)" }}
                  />
                </button>
              </div>
            </div>
          </Splide>
        )}
      </section>

      <section className={st.items}>
        {EcosystemData.map((data: IEcosystemItem) => (
          <Item key={data.id} data={data} classname={st[`item-${data.id}`]} />
        ))}
      </section>
    </Box>
  );
};
