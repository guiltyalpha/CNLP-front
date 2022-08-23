import { Agenda } from "@models";

import st from "./agenda-item.module.css";

type Props = {
  data: Agenda
}

export const AgendaItem = ({
  data: { time, title, speakers },
}: Props) => {
  return (
    <li className={ st.item}>
      <div className={ st.topWrapper }>
        <p className={ st.time }>{ time }</p>

        <h3 className={ st.caption }>{ title }</h3>

        <div className={ st.divider }></div>
      </div>

      <ul className={ st.speakersList }>
        { speakers.map((item, index) => (
          <li className={ st.speakersItem } key={ index }>
            <div className={ st.avatarWrapper }>
              <img
                className={ st.speakersAvatar }
                src={ item.avatar }
                alt={ item.name }
              />
            </div>

            <div>
              <h3 className={ st.speakersCaption }>{ item.name }</h3>

              <p className={ st.speakersPosition }>{ item.position }</p>
            </div>
          </li>
        ))}
      </ul>
    </li>
  );
};
