import { useEffect, useState, useMemo, useRef } from "react";
import { useContextSelector } from "use-context-selector";
import classnames from "classnames";
import { Box } from "@mui/material";
import { isDesktop, isMobile } from "react-device-detect";
import { useParams, Navigate } from "react-router-dom";

import { LoggerService } from "@services";
import { IProjectData, TTabs } from "@models";
import { Loader, QuestTask, Tabs } from "@components";
import { AppContext } from "@context";

import { Header } from "./components/header";
import { Footer } from "./components/footer";
import { ConnectWallet } from "./components/connect-wallet";

import st from "./loyalty.module.css";

export const LoyaltyProject = () => {
  const componentMounted = useRef(true);
  const { id } = useParams();

  const isWalletConnected = useContextSelector(AppContext, state => state.isWalletConnected);

  const [activeTab, setActiveTab] = useState<TTabs | string>("Tasks");

  const tabs = useMemo(() => {
    return [
      {
        id: 1,
        tab: "Tasks",
        title: "Tasks (0)"
      },
      {
        id: 2,
        tab: "Scoreboard",
        title: "Scoreboard"
      }
    ];
  }, []);

  const [isLoaded, setIsLoaded] = useState<boolean>(false);
  const [isError, setIsError] = useState<boolean>(false);
  const [projectData, setProjectData] = useState<IProjectData | null>(null);

  // eslint-disable-next-line @typescript-eslint/require-await
  const getProjectData = async () => {
    if(!id) {
      return;
    }

    try {
      // const projectData = await ProjectService.getProject(id);
      // setProjectData(projectData);
    } catch (error: any) {
      setIsError(true);
      LoggerService.error("Failed during getRequestData", error);
    } finally {
      setIsLoaded(true);
    }
  };

  useEffect(() => {
    getProjectData();

    return () => {
      componentMounted.current = false;
    };
  }, []);

  // return (
  //   <>
  //     { !isLoaded ? (
  //       <Loader />
  //     ) : (
  //       <>
  //         { isError && <Navigate to="/404" /> }

  //         { isDesktop && projectData && (
  //           <>
  //             <Box
  //               className={ classnames(st.container, "c-wrap") }
  //               mt={ 5 }
  //             >
  //               { projectData && (
  //                 <section className={ st["info-wrapper"] }>
  //                   <Header projectData={ projectData }/>

  //                   <Box mt={ { xs: 2, sm: 5 } }>
  //                     <Footer projectData={ projectData }/>
  //                   </Box>
  //                 </section>
  //               ) }

  //               { projectData && (
  //                 <section className={ st.sticky }>
  //                   <div className={ st["sticky-content"]}>
  //                     <p>Loyalty menu</p>
  //                   </div>
  //                 </section>
  //               ) }
  //             </Box>
  //           </>
  //         ) }

  //         { isMobile && projectData && (
  //           <Box
  //             className={ classnames(st.container) }
  //             sx={ { flexDirection: "column" } }
  //             mt={ 5 }
  //           >
  //             <div className="c-wrap-2">
  //               <Header projectData={ projectData }/>
  //             </div>

  //             { projectData && (
  //               <div className={ classnames( st.items, "c-wrap-3") }>
  //                 <p>Loyalty menu</p>
  //               </div>
  //             ) }

  //             <Box
  //               className="c-wrap-2"
  //               mt={ { xs: 2, sm: 5 } }
  //             >
  //               <Footer projectData={ projectData }/>
  //             </Box>
  //           </Box>
  //         ) }
  //       </>
  //     ) }
  //   </>
  // );

  return (
    <>
      <Box
        className={ classnames(st.container, "c-wrap") }
        mt={ 5 }
      >
        <section className={ st["info-wrapper"] }>
          {/* <Header projectData={ projectData }/> */}

          <Box component="section">
            <Tabs
              activeTab={ activeTab }
              tabs={ tabs }
              changeFn={ (tab) => setActiveTab(tab) }
            />

            { !isWalletConnected && (
              <ConnectWallet />
            ) }

            <section className={ st.tasks }>
              <QuestTask data={ { s: "2" } } />
            </section>
          </Box>

          {/* <Box mt={ { xs: 2, sm: 5 } }>
            <Footer projectData={ projectData }/>
          </Box> */}
        </section>

        { projectData && (
          <section className={ st.sticky }>
            <div className={ st["sticky-content"]}>
              <p>Loyalty menu</p>
            </div>
          </section>
        ) }
      </Box>
    </>
  );
};
