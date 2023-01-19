import classnames from "classnames";
import { Trans } from "@lingui/macro";

import { Button } from "@components";

import { agendaData } from "@models";

import { AgendaItem } from "./agenda-item";

import agendaImage from "@assets/images/global-event/agendaImage.png";
import st from "./agenda.module.css";

type Props = {
  showInfo: boolean;
};

export const EventAgendaSection = ({ showInfo }: Props) => {
  return (
    <section className={st.agenda}>
      <img
        className={classnames(st["agenda-image"], "lazyload")}
        src={agendaImage}
        alt="agenda image"
      />

      <h2 className={st["agenda-caption"]}>
        <Trans>Agenda</Trans>
      </h2>

      <p className={st["agenda-text"]}>
        <Trans>
          Join our group and ask your question. Our speakers will form an agenda
          according to users questions in Discord.
        </Trans>
      </p>

      <Button
        className={st["agenda-button"]}
        style="primary"
        type="button"
        href="https://discord.com/invite/WEpqA7DPDN"
        target="_blank"
      >
        <Trans>Private Discord group</Trans>
      </Button>

      {showInfo && (
        <>
          <div className={st["agenda-date"]}>WEDNESDAY, SEPTEMBER.7</div>

          <ul className={st["agenda-list"]}>
            {agendaData.map((item: any, index: number) => (
              <AgendaItem key={index} data={{ ...item }} />
            ))}
          </ul>
        </>
      )}
    </section>
  );
};
