import { Hero } from "./components/hero";
import { Access } from "./components/access";
import { Agenda } from "./components/agenda";
import { Speakers } from "./components/speakers";

import { ApplySection } from "../home/components/apply-section";

import st from "./online-event.module.css";

export const OnlineEvent = () => {
  return (
    <div className={ st.home }>
      <Hero />

      <div className={ st.wrapper }>
        <Access />
        <Speakers />
        <Agenda />
      </div>

      <ApplySection />
    </div>
  );
};
