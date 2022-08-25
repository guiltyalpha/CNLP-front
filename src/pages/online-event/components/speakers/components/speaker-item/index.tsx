import { Icon } from "@components";

import { Speaker } from "@models";

import speakerIcon from "@assets/images/global-event/speakerIcon.png";

import st from "./speaker-item.module.css";

type Props = {
  data: Speaker
}

export const SpeakerItem = ({
  data: { image, name, position, project, socLinks },
}: Props) => {
  return (
    <div className={ st.item }>
      <div className={ st["image-wrapper"] }>
        <img src={ image } alt="speaker image" className={ st["item-image"] } />
      </div>

      <div className={ st.content }>
        <div className={ st["top-wrapper"] }>
          <h3 className={ st.name }>{ name }</h3>

          <p className={ st.position }>{ position }</p>

          <img src={ speakerIcon } alt="speaker icon" className={ st["item-icon"] } />
        </div>

        <div className={ st["bottom-wrapper"] }>
          <ul className={ st["soc-list"] }>
            <li className={ st["soc-item"] }>
              <a
                className={ st["soc-link"] }
                href={ socLinks.linkedin }
                target="_blank"
                rel="noreferrer"
              >
                <Icon name="linkedin" />
              </a>
            </li>

            <li className={ st["soc-item"] }>
              <a
                className={ st["soc-link"] }
                href={ socLinks.twitter }
                target="_blank"
                rel="noreferrer"
              >
                <Icon name="twitter" />
              </a>
            </li>
          </ul>

          <a
            className={ st["project-link"] }
            href={ project.link }
            target="_blank"
            rel="noreferrer"
          >
            { project.name }
          </a>
        </div>
      </div>
    </div>
  );
};
