import classnames from "classnames";
import { Box } from "@mui/material";
import { Splide, SplideTrack, SplideSlide } from "@splidejs/react-splide";
import { Trans } from "@lingui/macro";

import { Icon } from "@components";
import { IPartner } from "@models";

import st from "./partners.module.css";

type Props = {
  partners: IPartner[];
};

export const Partners = ({ partners }: Props) => {
  return (
    <Box
      className="c-wrap"
      mt={{ xs: 3, sm: 4.5 }}
      mb={{ xs: 6, sm: 4.5 }}
      pr={{ xs: 0, sm: 3, xl: 6.87 }}
    >
      <Box
        className="c-font-20-24 c-sm-font-32-38 c-fw-500 c-font-color"
        component="h3"
        mb={1.5}
      >
        <Trans>Our Partners</Trans>
      </Box>

      {partners.length > 0 && (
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
              910: {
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
              {partners.map(
                ({ id, image, title, description, link }: IPartner) => (
                  <SplideSlide key={id}>
                    <a
                      className={classnames(st.partner, "c-text-no-decoration")}
                      rel="noreferrer"
                      target="_blank"
                      href={link}
                    >
                      <div className={classnames(st["partner-logo-wrap"])}>
                        <div
                          className={classnames(st["partner-logo"])}
                          style={{ backgroundImage: `url(${image})` }}
                        />
                      </div>

                      <Box
                        className={classnames(
                          st.title,
                          "c-font-16-22 c-font-bold c-text-center",
                        )}
                        mt={2.5}
                      >
                        {title}
                      </Box>

                      <div
                        className={classnames(
                          st.subtitle,
                          "c-font-14-19 c-text-center",
                        )}
                      >
                        {description}
                      </div>
                    </a>
                  </SplideSlide>
                ),
              )}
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
    </Box>
  );
};
