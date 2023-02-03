import {ChangeEvent, FC, KeyboardEvent, useCallback} from "react";
import st from './search-input.module.css'
import classnames from "classnames";
import {Icon} from "@components";

interface IProps {
    onSearch: () => void
    isSuccess?: boolean
    isLoaded?: boolean | null
}

export const SearchInput: FC<IProps> = ({isLoaded, isSuccess, onSearch}) => {
    const handleClick = useCallback(() => {
        onSearch()
    }, [onSearch])

    const handleChange = useCallback((e: ChangeEvent<HTMLInputElement>) => {
        console.log(
            e.target.value
        )
    }, [onSearch])

    const handleKeyDown = useCallback((e: KeyboardEvent<HTMLInputElement>) => {
        if (e.code === "Enter") {
            onSearch();
        }
    }, [onSearch])

    return <div className={st['search-input']}>
        <input className={'c-input'} type="text" onKeyDown={handleKeyDown}
               onChange={handleChange} placeholder={'Search'}
        />
        <button
            className={classnames(
                { [st.loading]: isLoaded === false, [st.success]: isSuccess },
                'c-button-icon',
            )}
            onClick={handleClick}
            disabled={isLoaded === false}
        >
            {
                isLoaded === null && <Icon name="quest-search" size="20" />
            }

            {isLoaded && isSuccess === false && <Icon name="check-mark" size="20" />}

            {isLoaded === false && (
                <Icon className={classnames("rotating")} name="loading" size="20" />
            )}
        </button>
    </div>
}
SearchInput.defaultProps = {
    isLoaded: null
}