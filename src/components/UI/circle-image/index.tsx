import {Box} from "@mui/material";
import {FC} from "react";
import st from "./circle-image.module.css";
import classNames from "classnames";

interface IProps {
    src: string
    alt: string
    approved?: boolean
}

export const CircleImage: FC<IProps> = ({src, alt, approved}) => {
    return <div className={classNames({
        ['circle-image-approved']: approved
    }, st['circle-image'])}>
        <Box component={'img'} src={src} alt={alt}
             width={44} height={44}/>
    </div>
}