import { Button, Icon } from "@components";
import accessImage from "@assets/images/global-event/access.png";

import st from "./access.module.css";

export const Access = () => {
  return (
    <section className={ st.access }>
      <h2 className={ st.caption }>Get access to the $ALPHAG token sale!</h2>

      <div className={ st["image-wrapper"] }>
        <img src={ accessImage } alt="access image" className={ st["access-image"] } />

        <Icon
          className={ st.ellipse }
          name="access-ellipse"
          width={ 1408 }
          height={ 1291 }
        />
      </div>

      <p className={ st.text }>
        All conference participants will be granted access to our upcoming token
        sale. All the details will be announced in our Social Media.
      </p>

      <Button
        style="primary"
        className={ st["access-button"] }
        type="button"
        size="large"
        href="https://discord.com/invite/WEpqA7DPDN"
        target="_blank"
      >
        Link to Discord group
      </Button>
    </section>
  );
};
