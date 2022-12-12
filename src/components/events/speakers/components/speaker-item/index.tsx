import classnames from "classnames";

import { Icon } from "@components";

import { Speaker } from "@models";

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
        <img
          className={ classnames(st["item-image"], "lazyload") }
          src={ image }
          alt="speaker image"
        />
      </div>

      <div className={ st.content }>
        <div className={ st["top-wrapper"] }>
          <div className={ st.title }>
            <h3 className={ st.name }>{ name }</h3>

            { project && project.link && project.logo && (
              <a
                className={ st.logo }
                href={ project.link }
                target="_blank"
                rel="noreferrer"
              >
                <img
                  className={ classnames(st["item-icon"], "lazyload") }
                  src={ project.logo }
                  alt="speaker icon"
                />
              </a>
            ) }
          </div>

          <p className={ st.position }>{ position }</p>
        </div>

        <div className={ st["bottom-wrapper"] }>
          <ul className={ st["soc-list"] }>
            { socLinks.linkedin && (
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
            ) }

            { socLinks.twitter && (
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
            ) }
          </ul>

          { project && project.link && project.name && (
            <a
              className={ st["project-link"] }
              href={ project.link }
              target="_blank"
              rel="noreferrer"
            >
              { project.name }
            </a>
          ) }
        </div>
      </div>
    </div>
  );
};
