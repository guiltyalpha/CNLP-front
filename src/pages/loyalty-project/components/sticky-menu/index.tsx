import { useEffect, useRef } from "react";
import classnames from "classnames";
import { Box } from "@mui/material";

import {
  HelperService,
} from "@services";

import st from "./sticky-menu.module.css";

type Props = {
  status: string
}

export const StickyMenu = ({
  status,
}: Props) => {
  const componentMounted = useRef(true);

  useEffect(() => {
    console.log("lol");

    return () => {
      componentMounted.current = false;
    };
  }, []);

  return (
    <p>lol</p>
    // <div className={ classnames({ [st.sticky]: sticky }, st.wrapper) }>
    //   <div className={ classnames({ [st.sticky]: sticky }, st.content ) }>
    //     <p className={ classnames(st.goal, balanceFontSizeClass, "c-fw-500") }>{ 6750 }</p>

  //     <Box
  //       className={ st.info }
  //       mt={ 2 }
  //     >
  //       <>
  //         <Box
  //           className={ st["info-item"] }
  //           mb={ .5 }
  //         >
  //           <p className="c-font-14-19 c-font-color-2">Min/Max allocation:</p>

  //           <div className={ st["info-decor"] } />

  //           <p className="c-font-14-19 c-font-color c-nowrap c-text-right">{ `${ HelperService.addNumberSeparator(sale.minAllocation) } / ${ HelperService.addNumberSeparator(sale.maxAllocation) }` } { project.isNFT ? "NFT" : project.projectCurrency }</p>
  //         </Box>

  //         <Box
  //           className={ st["info-item"] }
  //           mb={ .5 }
  //         >
  //           <p className="c-font-14-19 c-font-color-2">Available allocation:</p>

  //           <div className={ st["info-decor"] } />

  //           <p className="c-font-14-19 c-font-color c-nowrap c-text-right">{ HelperService.addNumberSeparator(Math.round(availableAllocation)) } { project.isNFT ? "NFT" : project.projectCurrency }</p>
  //         </Box>
  //       </>

  //       <Box className={ st["info-item"] } mt={ 1.5 }>
  //         <p className="c-font-14-20">
  //           {/* <span className="c-font-color-3">
  //             { 39 === 100
  //               ? HelperService.addNumberSeparator(sale.hardCap)
  //               : HelperService.addNumberSeparator(Math.floor(totalAllocation * 1000) / 1000)}
  //           </span> */}

  //           {/* <Box
  //             component="span"
  //             className="c-font-color-2"
  //             ml={.5}
  //           >/ { hardcap } { project.isNFT ? "NFT" : project.projectCurrency}</Box> */}
  //         </p>

  //         {/* <p className="c-font-14-20 c-font-color-3">{ progress.toFixed(2) }%</p> */}
  //       </Box>

  //       <Box
  //         className={ st["progress-bar"] }
  //         mt={ 0.5 }
  //         mb={ 2 }
  //       >
  //         <div className={ st.progress } style={ { width: `${ 39 }%` } }/>
  //       </Box>
  //     </Box>
  //   </div>
  // </div>
  );
};
