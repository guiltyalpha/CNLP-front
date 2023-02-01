import { useMemo } from "react";
import { Splide, SplideTrack, SplideSlide } from "@splidejs/react-splide";
import classnames from "classnames";
import { useContextSelector } from "use-context-selector";

import { AppContext } from "@context";
import { Icon } from "@components";

import { LoginInfo } from "./components/login-info";
import { HowGetProfit } from "./components/how-get-proffit";
import { FriendsCompleteTasks } from "./components/friends-complete-tasks";

import st from "./info.module.css";

export const Info = () => {
  const accountInfo = useContextSelector(
    AppContext,
    state => state.accountInfo,
  );

  const referralTotal = useMemo(() => {
    if (
      accountInfo?.referralInfo?.monthlyReferralVolume.referralTotal &&
      accountInfo?.referralInfo?.monthlyReferralVolume.referralTotal > 0
    ) {
      return accountInfo.referralInfo.monthlyReferralVolume.referralTotal;
    }

    return 0;
  }, [accountInfo]);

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

      <section
        className={classnames(st.blocks, { [st.active]: referralTotal > 0 })}
      >
        <LoginInfo />

        {referralTotal > 0 && <div className={st.decor} />}

        <FriendsCompleteTasks />

        {referralTotal > 0 && <div className={st.decor} />}

        <HowGetProfit />
      </section>
    </>
  );
};
