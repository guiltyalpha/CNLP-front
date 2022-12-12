import { useEffect } from "react";
import classnames from "classnames";
import { Helmet } from "react-helmet";
import { useLocation } from "react-router-dom";
import { useContextSelector } from "use-context-selector";
import { Box } from "@mui/system";

import heroImage from "@assets/images/global-event/hero.png";

import {
  Icon,
  EventHeroSection,
  EventAccessSection,
  EventLinkSection,
  EventSpeakersSection,
  EventAgendaSection,
} from "@components";
import { onlineEventSpeakersData } from "@models";
import { AppContext } from "@context";

import { ApplySection } from "@pages/home/components/apply-section";

import st from "../online-event.module.css";

export const OnlineEvent = () => {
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
            maxCount={ 623 }
            startCountDate="2022-08-27"
            endCountDate="2022-09-07"
            heroImage={ heroImage }
            title="DeFi investment"
            subTitle="and Go-To-market strategies on a bear market"
            text="Online meetup of KOLs among launchpads"
            buttonName="Participate in online meetup"
            buttonLink="https://go.alphaguilty.io/defi_conf"
          />

          <div className={ st.wrapper }>
            <Box mb={ { md: 10 } }>
              <EventAccessSection
                text="All conference participants will be granted access to our upcoming token sale. All the details will be announced in our Social Media."
                buttonName="Private Discord group"
                buttonLink="https://discord.com/invite/WEpqA7DPDN"
              />
            </Box>

            <Box mb={ { md: 10 } }>
              <EventLinkSection
                title="Online Meetup Live Stream"
                buttonName="Watch Now"
                buttonLink="https://go.alphaguilty.io/online-meetup-youtube"
                activeDate="2022-09-07"
                disabledDate="2022-09-08"
              />
            </Box>

            <Box
              mx={ { md: 7.12 } }
              mb={ { xs: 8.5, md: 13.5 } }
            >
              <EventSpeakersSection
                speakersData={ onlineEventSpeakersData }
              />
            </Box>

            <EventAgendaSection
              showInfo={ true }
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
