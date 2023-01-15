import classnames from "classnames";
import { Trans } from "@lingui/macro";

import { Button, Icon } from "@components";
import accessImage from "@assets/images/global-event/access.png";

import st from "./access.module.css";

type Props = {
  text: string;
  buttonName: string;
  buttonLink: string;
};

export const EventAccessSection = ({ text, buttonName, buttonLink }: Props) => {
  return (
    <section className={st.access}>
      <h2 className={st.caption}>Get access to the $ALPHAG token sale!</h2>

      <div className={st["image-wrapper"]}>
        <img
          className={classnames(st["access-image"], "lazyload")}
          src={accessImage}
          alt="access image"
        />

        <Icon
          className={st.ellipse}
          name="access-ellipse"
          width={1408}
          height={1291}
        />
      </div>

      <p className={st.text}>{text}</p>

      <Button
        style="primary"
        className={st["access-button"]}
        type="button"
        href={buttonLink}
        target="_blank"
      >
        {buttonName}
      </Button>
    </section>
  );
};
