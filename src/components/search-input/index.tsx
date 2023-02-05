import {ChangeEvent, FC, KeyboardEvent, useCallback, useEffect, useState} from "react";
import st from './search-input.module.css'
import classnames from "classnames";
import {Icon} from "@components";
import { CSSTransition } from 'react-transition-group';
import {useDebounce} from "@hooks/useDebounce";


interface IProps {
    onSearch: (v?: string) => void
    isSuccess?: boolean | null
    isLoaded?: boolean | null
    items: string[]
}

export const SearchInput: FC<IProps> = ({isLoaded, isSuccess, onSearch, items}) => {

    //States
    const [value, setValue] = useState<string>('');
    const debounceValue = useDebounce(value, 300);
    const [showItems, setShowItems] = useState<boolean>(false);

    //Methods
    const handleClick = useCallback(() => {
        onSearch(value);
    }, [value]);

    const handleChange = useCallback((e: ChangeEvent<HTMLInputElement>) => {
        setValue(e.target.value);
        setShowItems(!!e.target.value)
    }, [])

    const handleKeyDown = useCallback((e: KeyboardEvent<HTMLInputElement>) => {
        if (e.code === "Enter") {
            onSearch(value);
        }
    }, [value]);

    const handleSelectItem = useCallback((item: string) => {
        return () => onSearch(item)
    },[]);

    const handleClickBackdrop = useCallback(() => {
        return setShowItems(false)
    }, [])

    //Effects

    useEffect(() => {
        onSearch(debounceValue);
    }, [debounceValue])


    return <div className={st['container']}>
        <div className={st['input-wrapper']}>
            <input className={'c-input'} type="text" onKeyDown={handleKeyDown}
                   onChange={handleChange} placeholder={'Search'}
            />
            <button
                className={classnames(
                    {[st.loading]: isLoaded === false, [st.success]: isSuccess},
                    'c-button-icon',
                )}
                onClick={handleClick}
                disabled={isLoaded === false}
            >
                {
                    isLoaded === null && <Icon name="quest-search" size="20"/>
                }

                {isLoaded && isSuccess === false && <Icon name="check-mark" size="20"/>}

                {isLoaded === false && (
                    <Icon className={classnames("rotating")} name="loading" size="20"/>
                )}
            </button>
        </div>
        <CSSTransition
            in={showItems}
            timeout={200}
            classNames={{
                enter: st['dropdown-enter'],
                enterActive: st['dropdown-enter-active'],
                exit: st['dropdown-exit'],
                exitActive: st['dropdown-exit-active'],
            }}
            unmountOnExit
        >
            {
                <ul className={st['dropdown']}>
                    {
                        items.map((item, i) =>
                            <li onClick={handleSelectItem(item)}
                                key={i} className={classnames('c-font-16-22 c-fw-400 c-font-color-8', st['item'])}>
                                {item}
                            </li>)
                    }
                </ul>
            }
        </CSSTransition>
        {
            showItems && <div className={st['backdrop']} onClick={handleClickBackdrop}/>
        }
    </div>
}
SearchInput.defaultProps = {
    isLoaded: null,
    isSuccess: null,
    items: []
}