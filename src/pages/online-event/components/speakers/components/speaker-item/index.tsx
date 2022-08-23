import { Icon } from "@components";

import { Speaker } from "@models";

import speakerIcon from "@assets/images/global-event/speakerIcon.png";

import st from "./speaker-item.module.css";

export const SpeakerItem = ({
  data: { image, name, position, project, socLinks },
}: {
  data: Speaker;
}) => {
  return (
    <div className={ st.item }>
      <div className={ st.imageWrapper }>
        <img src={ image } alt="speaker image" className={ st.itemImage } />
      </div>

      <div className={ st.content }>
        <div className={ st.topWrapper }>
          <h3 className={ st.name }>{ name }</h3>

          <p className={ st.position }>{ position }</p>

          <img src={ speakerIcon } alt="speaker icon" className={ st.itemIcon } />
        </div>

        <div className={ st.bottomWrapper }>
          <ul className={ st.socList }>
            <li className={ st.socItem }>
              <a
                className={ st.socLink }
                href={ socLinks.linkedin }
                target="_blank"
                rel="noreferrer"
              >
                <Icon name="linkedin" />
              </a>
            </li>

            <li className={ st.socItem }>
              <a
                className={ st.socLink }
                href={ socLinks.twitter }
                target="_blank"
                rel="noreferrer"
              >
                <Icon name="twitter" />
              </a>
            </li>
          </ul>

          <a
            className={ st.projectLink }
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
