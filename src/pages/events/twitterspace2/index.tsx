import { useEffect } from "react";
import classnames from "classnames";
import { Helmet } from "react-helmet";
import { useLocation } from "react-router-dom";
import { useContextSelector } from "use-context-selector";
import { Box } from "@mui/system";

import heroImage from "@assets/images/global-event/bear-2.png";

import {
  Icon,
  EventHeroSection,
  EventAccessSection,
  EventLinkSection,
  EventSpeakersSection,
  EventAgendaSection,
} from "@components";
import { twitter2EventSpeakersData } from "@models";
import { AppContext } from "@context";

import { ApplySection } from "@pages/home/components/apply-section";

import st from "../online-event.module.css";

export const TwitterSpace2Event = () => {
  const location = useLocation();
  const prevLocation = useContextSelector(AppContext, state => state.prevLocation);

  useEffect(() => {
    return () => {
      if(prevLocation) {
        prevLocation.current = location.pathname;
      }
    };
  }, []);

  return (
    <>
      <Helmet>
        <title>Online event</title>
      </Helmet>

      <div className={ st.wrapp }>
        <Icon
          className={ st["ellipse-1"] }
          name="speakers-ellipse"
          width={ 1972 }
          height={ 1708 }
        />

        <div className={ classnames(st.home, "c-wrap") }>
          <EventHeroSection
            maxCount={ 130 }
            startCountDate="2022-12-18"
            endCountDate="2022-12-23"
            heroImage={ heroImage }
            title="Crypto trends"
            subTitle="to follow in 2023"
            text="AlphaGuilty twitter space with KOL's"
            buttonName="Participate in Twitter Space"
            buttonLink="https://go.alphaguilty.io/dec-conf-form"
          />

          <div className={ st.wrapper }>
            <Box mb={ { md: 10 } }>
              <EventAccessSection
                text="All twitter space participants can earn AlphaLoyalty tokens for social activity. All details in the link below."
                buttonName="AlphaLoyalty"
                buttonLink="https://alphaguilty.io/loyalty/alphaguilty"
              />
            </Box>

            <Box mb={ { md: 10 } }>
              <EventLinkSection
                title="Twitter space online meetup"
                buttonName="Listen now"
                buttonLink="https://twitter.com/i/spaces/1PlJQpoWqgYGE"
                activeDate="2022-12-23T16:00"
                disabledDate="2022-12-23T17:30"
              />
            </Box>

            <Box
              mx={ { md: 7.12 } }
              mb={ { xs: 8.5, md: 13.5 } }
            >
              <EventSpeakersSection
                speakersData={ twitter2EventSpeakersData }
              />
            </Box>

            <EventAgendaSection
              showInfo={ false }
            />
          </div>

          <ApplySection />
        </div>

        <Icon
          className={ st["ellipse-2"] }
          name="agenda-ellipse"
          width={ 2170 }
          height={ 1973 }
        />
      </div>
    </>
  );
};
