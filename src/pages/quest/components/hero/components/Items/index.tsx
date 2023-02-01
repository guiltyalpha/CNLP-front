import classnames from "classnames";
import { Splide, SplideTrack, SplideSlide } from "@splidejs/react-splide";

import { Icon } from "@components";
import { Item } from "../Item";

import { loyaltyHeroItems, ILoyaltyHeroItem } from "@models";

import st from "./items.module.css";

export const Items = () => {
  return (
    <>
      <div className={st.items}>
        {loyaltyHeroItems.map((item: ILoyaltyHeroItem) => (
          <Item
            key={item.id}
            text={item.text}
            icon={item.icon}
            hideArrow={item.hideArrow}
          />
        ))}
      </div>

      <div className={st.slider}>
        {loyaltyHeroItems.length > 0 && (
          <Splide
            options={{
              rewind: false,
              autoWidth: true,
              gap: 40,
              pagination: false,
              trimSpace: false,
              mediaQuery: "min",
              perPage: 1,
              perMove: 1,
              flickPower: 300,
            }}
            tag="section"
            hasTrack={false}
          >
            <SplideTrack>
              {loyaltyHeroItems.map((item: ILoyaltyHeroItem) => (
                <SplideSlide key={item.id}>
                  <Item
                    text={item.text}
                    icon={item.icon}
                    hideArrow={item.hideArrow}
                    width={item.width}
                  />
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
          </Splide>
        )}
      </div>
    </>
  );
};
