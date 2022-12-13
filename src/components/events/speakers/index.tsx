import { useRef } from "react";
import { isMobile } from "react-device-detect";
import classnames from "classnames";
import { Splide, SplideSlide, SplideTrack } from "@splidejs/react-splide";

import { Icon } from "@components";
import { Speaker } from "@models";

import { SpeakerItem } from "./components/speaker-item";

import st from "./speakers.module.css";

type Props = {
  speakersData: Speaker[]
}

export const EventSpeakersSection = ({
  speakersData
}: Props) => {
  const slider = useRef(null);

  return (
    <section className={ st.speakers }>
      <div className={ st.wrapper }>
        <h2 className={ st["speakers-caption"] }>Our speakers</h2>

        { isMobile ? (
          <ul className={ st["speakers-list"] }>
            { speakersData.map((item: Speaker, index: number) => (
              <SpeakerItem key={ index } data={ { ...item } } />
            )) }
          </ul>
        ) : (
          <Splide
            ref={ slider }
            options={ {
              rewind: false,
              gap: 12,
              pagination: true,
              trimSpace: false,
              perPage: 3,
              perMove: 3,
              flickPower: 300,
            } }
            tag="section"
            hasTrack={ false }
          >
            <div className={ st.list }>
              <SplideTrack>
                { speakersData.map((data: any, id: number) => (
                  <SplideSlide key={ id }>
                    <SpeakerItem data={ { ...data } } />
                  </SplideSlide>
                ))}
              </SplideTrack>

              <div className={ classnames(st.nav, "splide__arrows") }>
                <button
                  className={ classnames(st.btn, "splide__arrow splide__arrow--prev") }
                  style={ { transform: "rotate(90deg)" } }
                >
                  <Icon
                    size="16"
                    name="menu-select"
                  />
                </button>

                <button
                  className={ classnames(st.btn, "splide__arrow splide__arrow--next") }
                  style={ { transform: "rotate(-90deg)" } }
                >
                  <Icon
                    size="24"
                    name="menu-select"
                  />
                </button>
              </div>
            </div>
          </Splide>
        ) }
      </div>
    </section>
  );
};
