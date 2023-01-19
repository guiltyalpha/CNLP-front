import classnames from "classnames";
import { Box } from "@mui/material";
import { Splide, SplideTrack, SplideSlide } from "@splidejs/react-splide";
import { Trans } from "@lingui/macro";

import { Icon } from "@components";
import { Ecosystem as EcosystemData, IEcosystemItem } from "@models";

import { Item } from "./components/item";

import st from "./ecosystem.module.css";

export const Ecosystem = () => {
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
