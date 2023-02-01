import { useContextSelector } from "use-context-selector";
import { TranslatorContext, ILanguage } from "@context";
import { Icon } from "@components/UI";

import st from "./languages-selector.module.css";
import { useCallback, useRef, useState } from "react";
import classNames from "classnames";
import useOnClickOutside from "@hooks/useClickOutside";

export const LanguagesSelector = () => {
  const [opened, setOpened] = useState(false);

  const languagesRef = useRef(null);

  const currentLanguage = useContextSelector(
    TranslatorContext,
    state => state.language,
  );
  const setCurrentLanguage = useContextSelector(
    TranslatorContext,
    state => state.loadLocale,
  );
  const languages = useContextSelector(
    TranslatorContext,
    state => state.languages,
  );

  useOnClickOutside(languagesRef, () => setOpened(false));

  const onLanguageClick = useCallback(
    (key: ILanguage) => {
      if (key === currentLanguage) {
        setOpened(prev => !prev);

        return;
      }

      if (!setCurrentLanguage) {
        return;
      }
      setCurrentLanguage(key);
    },
    [currentLanguage],
  );

  return (
    <div className={st.container}>
      <ul
        ref={languagesRef}
        className={classNames(st.list, { [st.opened]: opened })}
      >
        {(languages || []).map(item => {
          if (!opened && currentLanguage !== item.value) {
            return null;
          }

          return (
            <li className={st.item} key={item.value}>
              <button
                type="button"
                onClick={() => onLanguageClick(item.value)}
                className={st.button}
              >
                <Icon
                  className={st.flagIcon}
                  name={item.icon}
                  width={24}
                  height={16}
                />
                {item.name}
                {currentLanguage === item.value && (
                  <Icon
                    className={classNames({ [st.opened]: opened }, st.icon)}
                    name="menu-select"
                    size="20"
                  />
                )}
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
};
