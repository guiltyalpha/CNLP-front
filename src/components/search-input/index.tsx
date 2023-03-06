import {
  FC,
  KeyboardEvent,
  useMemo,
  useState,
  useRef,
  ChangeEvent,
} from "react";
import ReactHtmlParser from "html-react-parser";
import { usePopper } from "react-popper";

import classnames from "classnames";
import { Button, Icon, Input } from "@components";
import { useOnClickOutside } from "@hooks";

import st from "./search-input.module.css";
import { t } from "@lingui/macro";

interface SearchInputProps {
  items: string[];
  inputValue: string;
  setInputValue: React.Dispatch<React.SetStateAction<string>>;
  onSearch: (v?: string) => void;
}

export const SearchInput: FC<SearchInputProps> = ({
  items = [],
  inputValue,
  setInputValue,
  onSearch,
}) => {
  const [isDisplayed, setIsDislayed] = useState<boolean>(false);

  const search = useRef(null);
  const [referenceElement, setReferenceElement] =
    useState<HTMLElement | null>();
  const [popperElement, setPopperElement] = useState<HTMLElement | null>();

  const { styles, attributes } = usePopper(referenceElement, popperElement, {
    modifiers: [
      {
        name: "offset",
        options: {
          offset: [0, 4],
        },
      },
    ],
    placement: "bottom-end",
    strategy: "absolute",
  });

  const boldString = (str: string, substr: string) => {
    const regexp = RegExp(substr, "gi");

    return str.replace(regexp, "<span>$&</span>");
  };

  useOnClickOutside(search, e => {
    const el = (e.target as HTMLElement).closest(".customselector");

    if (!el) {
      setIsDislayed(false);
    }
  });

  const filteredList = useMemo(() => {
    if (inputValue) {
      return items.filter(item =>
        item.toLowerCase().includes(inputValue.toLowerCase()),
      );
    }

    return items;
  }, [inputValue, items]);

  return (
    <div className={st["container"]} ref={search}>
      <form
        onSubmit={e => {
          e.preventDefault();

          onSearch(inputValue);
        }}
        className={st["input-wrapper"]}
        ref={setReferenceElement}
      >
        <Input
          type="text"
          value={inputValue}
          placeholder={t({ id: "Search", message: "Search" })}
          clearBtn={false}
          onChange={(e: ChangeEvent<HTMLInputElement>) => {
            const { value } = e.target;
            setInputValue(value.toLowerCase());
          }}
          onKeyDown={(e: KeyboardEvent<HTMLInputElement>) => {
            if (e.key === "Enter") {
              onSearch(inputValue);
            }
          }}
          onFocus={() => setIsDislayed(true)}
        />

        <Button
          className={st.button}
          style="icon"
          type="button"
          onClick={() => onSearch(inputValue)}
        >
          <Icon name="quest-search" size="20" />
        </Button>
      </form>

      {isDisplayed && (
        <div
          className={st["dropdown"]}
          ref={setPopperElement}
          style={{ ...styles.popper }}
          {...attributes.popper}
        >
          {filteredList.map(item => (
            <button
              key={item}
              className={classnames(
                "c-font-16-22 c-fw-400 c-font-color-8",
                st["item"],
              )}
              onClick={() => {
                const value = item.toLowerCase();

                setInputValue(value);
                setIsDislayed(false);
                onSearch(value);
              }}
            >
              <p>{ReactHtmlParser(boldString(item, inputValue))}</p>
            </button>
          ))}
        </div>
      )}
    </div>
  );
};
