import { Splide, SplideTrack, SplideSlide } from "@splidejs/react-splide";
import classnames from "classnames";

import { Icon } from "@components";

import { LoginInfo } from "./components/login-info";
import { HowGetProfit } from "./components/how-get-proffit";
import { FriendsCompleteTasks } from "./components/friends-complete-tasks";

import st from "./info.module.css";

export const Info = () => {
  return (
    <>
      <section className={st.slider}>
        <Splide
          options={{
            rewind: false,
            fixedWidth: "257px",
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
              <SplideSlide>
                <LoginInfo />
              </SplideSlide>

              <SplideSlide>
                <FriendsCompleteTasks />
              </SplideSlide>

              <SplideSlide>
                <HowGetProfit />
              </SplideSlide>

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
            </SplideTrack>
          </div>
        </Splide>
      </section>

      <section className={st.blocks}>
        <LoginInfo />

        <FriendsCompleteTasks />

        <HowGetProfit />
      </section>
    </>
  );
};
