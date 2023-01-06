import classNames from "classnames";

import { Icon, Button } from "@components";

import st from "./banner.module.css";

type Props = {
  setIsBunnerClosed: React.Dispatch<React.SetStateAction<boolean>>
  setActiveState: React.Dispatch<React.SetStateAction<"Main Activity" | "Settings">>
}

export const Banner = ({
  setIsBunnerClosed,
  setActiveState,
}: Props) => {
  return (
    <section className={ st.wrapper }>
      <div className={ st.content }>
        <p className={ classNames("c-font-16-22 c-fw-500") }>Please complete the account setup in the</p>

        <Button
          className={ st.link }
          style="link"
          type="button"
          onClick={ () => setActiveState("Settings") }
        >setting section</Button>
      </div>

      <button
        className={ st.close }
        type="button"
        onClick={ () => {
          if(setIsBunnerClosed) {
            setIsBunnerClosed(true);
          }
        } }
      >
        <Icon
          name="menu-close"
          height="17"
          width="17"
        />
      </button>
    </section>
  );
};
