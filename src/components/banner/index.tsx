import classNames from "classnames";
import { Link } from "react-router-dom";
import { useDispatch } from "react-redux";

import { Icon } from "@components";
import { updateIsBunnerClosed } from "@store/reducers";

import { bunnerData } from "@models";

import st from "./banner.module.css";

export const Banner = () => {
  const dispatch = useDispatch();

  return (
    <section className={ st.wrapper }>
      <div className={ classNames(st.content, "c-user-select-none") }>
        { bunnerData.image && (
          <div className={ st.image }>
            <img src={ bunnerData.image } alt={ bunnerData.title  } />
          </div>
        ) }

        <p className={ classNames("c-font-16-22 c-fw-500") }>{ bunnerData.title }</p>

        <Link
          className={ classNames(st.link, "c-font-16-22 c-fw-500") }
          to={ bunnerData.linkTo }
        >
          Learn More
        </Link>
      </div>

      <button
        className={ st.close }
        type="button"
        onClick={ () => dispatch(updateIsBunnerClosed(true)) }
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
