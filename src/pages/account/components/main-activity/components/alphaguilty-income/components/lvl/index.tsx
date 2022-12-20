import { Image } from "@components";
import { HelperService } from "@services";

import st from "./lvl.module.css";

type Props = {
  image: string
  points: string
  names: string
}

export const Lvl = ({
  image,
  points,
  names,
}: Props) => {
  return (
    <section className={ st.content }>
      <div className={ st.image }>
        <Image src={ image } alt={ names } size="10"/>
      </div>

      <p className="c-font-10-14 c-font-color">{ names.split(" ")[0] }</p>
      <p className="c-font-10-14 c-font-color">{ HelperService.addNumberSeparator(points) }Al</p>
    </section>
  );
};
