import classnames from "classnames";

import AlfaGuiltyImg from "@assets/images/AlfaGuilty.png";
import AlfaGuiltyImg2 from "@assets/images/AlfaGuilty2.png";

import st from "./top-section.module.css";

export const TopSection = () => {
  return (
    <section className={ classnames(st.wrapper, "c-user-select-none") }>
      <div className="c-wrap">
        <div className={ st.content }>
          <h1 className="c-font-24-31 c-sm-font-36-42 c-md-font-60-60 c-fw-500 c-font-color-5">
            <span className="c-font-color-3">P4A</span> multichain launcher. Get your proof of allocation
          </h1>
        </div>

        <div className={ st.image }>
          <img
            className="lazyload"
            srcSet={ `${ AlfaGuiltyImg2 } 2x`}
            src={ AlfaGuiltyImg }
            alt="AlfaGuilty"
          />
        </div>
      </div>
    </section>
  );
};
