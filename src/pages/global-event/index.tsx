import { Hero } from "./components/hero";
import { Access } from "./components/access";
import { Agenda } from "./components/agenda";
import { Speakers } from "./components/speakers";

import { ApplySection } from "../../pages/home/components/apply-section";

import st from "./global-event.module.css";

export const GlobalEvent = () => {
  return (
    <div className={ st.home }>
      <Hero />

      <div className={ st.wrapper }>
        <Access />
        <Speakers />
        <Agenda />
      </div>

      {/* <Contact /> */}

      <ApplySection />
    </div>
  );
};
