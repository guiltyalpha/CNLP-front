import classnames from "classnames";

import { Button } from "@components";
import speakerImage from "@assets/images/global-event/speaker.png";

import st from "./link.module.css";

export const Link = () => {

  return (
    <section className={ st.link }>
      <div className={ st.wrapper }>
        <img
          className={ classnames(st.image, "lazyload") }
          src={ speakerImage }
          alt="speaker image"
        />

        <h2 className={ st.caption }>Online Meetup Live Stream</h2>

        <Button
          className={ st.btn }
          style="primary"
          type="button"
          href="https://go.alphaguilty.io/online-meetup-youtube"
          target="_blank"
        >
          Watch Now
        </Button>
      </div>
    </section>
  );
};
