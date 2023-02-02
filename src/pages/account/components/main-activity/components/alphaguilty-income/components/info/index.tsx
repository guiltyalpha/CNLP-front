import { HelperService } from "@services";

import st from "./info.module.css";

type Props = {
  title: string;
  subtitle: string;
  points: number;
};

export const Info = ({ title, subtitle, points }: Props) => {
  return (
    <section className={st.content}>
      <p className="c-font-12-16 c-font-color">{title}</p>
      <p className="c-font-12-16 c-font-color-3">
        {subtitle} {HelperService.addNumberSeparator(points)} AQ
      </p>
    </section>
  );
};
