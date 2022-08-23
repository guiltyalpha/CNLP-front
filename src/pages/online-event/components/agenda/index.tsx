import { Button, Icon } from "@components";

import { agendaData } from "@models";

import { AgendaItem } from "./agenda-item";

import agendaImage from "@assets/images/global-event/agendaImage.png";
import st from "./agenda.module.css";

export const Agenda = () => {
  return (
    <section className={ st.agenda }>
      <img className={ st.agendaImage } src={ agendaImage } alt="agenda image" />

      <h2 className={ st.agendaCaption }>Agenda</h2>

      <p className={ st.agendaText }>
        Join our group and ask your question. Our speakers will form an agenda
        according to users' questions in Discord.
      </p>

      <Button
        className={ st.agendaButton }
        style="primary"
        type="button"
        size="large"
        href="https://discord.com/invite/WEpqA7DPDN"
        target="_blank"
      >
        Link to Discord group
      </Button>

      <div className={ st.agendaDate }>WEDNESDAY, AUGUST.24</div>

      <ul className={ st.agendaList }>
        { agendaData.map((item, index) => (
          <AgendaItem key={ index } data={ { ...item } } />
        )) }
      </ul>

      <Icon
        className={ st.ellipse }
        name="agenda-ellipse"
        width={ 2170 }
        height={ 1973 }
      />
    </section>
  );
};
