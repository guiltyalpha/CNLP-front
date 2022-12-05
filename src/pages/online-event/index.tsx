import { useEffect } from "react";
import classnames from "classnames";
import { Helmet } from "react-helmet";
import { useLocation } from "react-router-dom";
import { useContextSelector } from "use-context-selector";

import { Icon } from "@components";
import { AppContext } from "@context";

import { Hero } from "./components/hero";
import { Link } from "./components/link";
import { Access } from "./components/access";
import { Agenda } from "./components/agenda";
import { Speakers } from "./components/speakers";

import { ApplySection } from "../home/components/apply-section";

import st from "./online-event.module.css";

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
          <Hero />

          <div className={ st.wrapper }>
            <Access />
            <Link />
            <Speakers />
            <Agenda />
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
