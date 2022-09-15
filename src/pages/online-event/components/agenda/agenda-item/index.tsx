import classnames from "classnames";

import { Agenda } from "@models";

import st from "./agenda-item.module.css";

type Props = {
  data: Agenda
}

export const AgendaItem = ({
  data: { time, title, speakers },
}: Props) => {
  return (
    <li className={ st.item }>
      <div className={ st["top-wrapper"] }>
        <p className={ st.time }>{ time }</p>

        <h3 className={ st.caption }>{ title }</h3>

        <div className={ st.divider }></div>
      </div>

      <ul className={ st["speakers-list"] }>
        { speakers.map((item: any, index: number) => (
          <li className={ st["speakers-item"] } key={ index }>
            <div className={ st["avatar-wrapper"] }>
              <img
                className={ classnames(st["speakers-avatar"], "lazyload") }
                src={ item.avatar }
                alt={ item.name }
              />
            </div>

            <div>
              <h3 className={ st["speakers-caption"] }>{ item.name }</h3>

              <p className={ st["speakers-position"] }>{ item.position }</p>
            </div>
          </li>
        ))}
      </ul>
    </li>
  );
};
