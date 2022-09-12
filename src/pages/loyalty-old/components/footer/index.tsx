import { IEvent } from "@models";
import { Markdown } from "@components";
import { HelperService } from "@services";

type Props = {
  eventData: IEvent
};

export const Footer = ({
  eventData,
}: Props) => {
  return (
    <footer className="c-font-color">
      { eventData.description && eventData.bucket && (
        <Markdown bucket={ eventData.bucket }>{ HelperService.parseMd(eventData.description) }</Markdown>
      ) }
    </footer>
  );
};
