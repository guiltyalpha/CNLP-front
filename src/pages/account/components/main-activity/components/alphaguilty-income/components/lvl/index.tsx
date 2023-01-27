import { Image } from "@components";
import { HelperService } from "@services";

import st from "./lvl.module.css";

type Props = {
  image: string;
  points: number;
  name: string;
};

export const Lvl = ({ image, points, name }: Props) => {
  return (
    <section className={st.content}>
      <div className={st.image}>
        <Image src={image} alt={name} size="10" />
      </div>

      <p className="c-font-10-14 c-font-color">{name.split(" ")[0]}</p>
      <p className="c-font-10-14 c-font-color">
        {points ? HelperService.addNumberSeparator(points) : 0}Al
      </p>
    </section>
  );
};
