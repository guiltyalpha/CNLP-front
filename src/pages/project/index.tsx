import { useEffect, useMemo, useState, useRef } from "react";
import classnames from "classnames";
import { Box } from "@mui/material";
import { DateTime } from "luxon";
import { isDesktop, isMobile } from "react-device-detect";
import { useContextSelector } from "use-context-selector";
import { useParams, Navigate } from "react-router-dom";
import { providers as etherProvider, Contract } from "ethers";
import { useAccount, useNetwork, useSwitchNetwork } from "wagmi";

import { LoggerService } from "@services";
import { IWalletTokenData, IProjectData, IProject } from "@models";
import { WagmiContext, AppContext, ApiContext } from "@context";
import { Loader } from "@components";

import { StickyMenu } from "./components/sticky-menu";
import { Header } from "./components/header";
import { Footer } from "./components/footer";

import st from "./projects.module.css";

export const Project = () => {
  const componentMounted = useRef(true);
  const { id } = useParams();

  const getProjectData = useContextSelector(ApiContext, state => state.getProjectData);
  const getProjectAbiData = useContextSelector(ApiContext, state => state.getProjectAbiData);
  const getProjectCurrencyAbiData = useContextSelector(ApiContext, state => state.getProjectCurrencyAbiData);
  const postWhitelistingCheckCandidate = useContextSelector(ApiContext, state => state.postWhitelistingCheckCandidate);

  const { chain } = useNetwork();
  const { address, connector } = useAccount();
  const { isLoading: switchNetworkLoading, switchNetworkAsync } = useSwitchNetwork();

  const approveToken = useContextSelector(WagmiContext, state => state.approveToken);
  const checkAllowance = useContextSelector(WagmiContext, state => state.checkAllowance);

  const isWalletPopupOpen= useContextSelector(AppContext, state => state.isWalletPopupOpen);
  const isWalletConnected = useContextSelector(AppContext, state => state.isWalletConnected);
  const isWalletConnectLoading = useContextSelector(AppContext, state => state.isWalletConnectLoading);
  const connectWalletF = useContextSelector(AppContext, state => state.connectWallet);
  const setIsWalletPopupOpen = useContextSelector(AppContext, state => state.setIsWalletPopupOpen);

  const [isLoaded, setIsLoaded] = useState<boolean>(false);
  const [isError, setIsError] = useState<boolean>(false);

  const [projectData, setProjectData] = useState<IProjectData | null>(null);
  const [projectCurrencyAbi, setProjectCurrencyAbi] = useState<any>(null);
  const [isUserApplied, setIsUserApplied] = useState<boolean>(false);
  const [projectContract, setProjectContract] = useState<Contract | null>(null);
  const [allowanceContract, setAllowanceContract] = useState<Contract | null>(null);

  const [tokenInfo, setTokenInfo] = useState<IWalletTokenData>({
    status: "idle",
    balance: 0,
    isTokenApproved: false,
    decimals: null,
  });

  const [approveLoading, setApproveLoading] = useState<boolean>(false);

  const subscribeStartAtTimestamp = useMemo(() => {
    if(!projectData) {
      return null;
    }
    if(!projectData.project.subscribeStartAt) {
      return null;
    }

    const subscribeStartAt = `${ projectData.project.subscribeStartAt }`;

    return DateTime.fromISO(subscribeStartAt).toUnixInteger();
  }, [projectData]);

  const subscribeEndAtTimestamp = useMemo(() => {
    if(!projectData) {
      return null;
    }
    if(!projectData.project.subscribeEndAt) {
      return null;
    }

    const subscribeEndAt = `${ projectData.project.subscribeEndAt }`;

    return DateTime.fromISO(subscribeEndAt).toUnixInteger();
  }, [projectData]);

  const projectStartAtTimestamp = useMemo(() => {
    if(!projectData) {
      return null;
    }
    if(!projectData.project.projectStartAt) {
      return null;
    }

    const projectStartAt = `${ projectData.project.projectStartAt }`;

    return DateTime.fromISO(projectStartAt).toUnixInteger();
  }, [projectData]);

  const projectEndAtTimestamp = useMemo(() => {
    if(!projectData) {
      return null;
    }
    if(!projectData.project.projectEndAt) {
      return null;
    }

    const projectEndAt = `${ projectData.project.projectEndAt }`;

    return DateTime.fromISO(projectEndAt).toUnixInteger();
  }, [projectData]);

  const nowTimestamp = useMemo(() => {
    const now = DateTime.now().toUnixInteger();

    return now;
  }, []);

  const isPreWhitelist = useMemo(() => {
    return (subscribeStartAtTimestamp !== null
    && subscribeEndAtTimestamp !== null
    && nowTimestamp < subscribeStartAtTimestamp
    && nowTimestamp < subscribeEndAtTimestamp
    && projectStartAtTimestamp === null
    && projectEndAtTimestamp === null)
    || (
      subscribeStartAtTimestamp !== null
      && subscribeEndAtTimestamp !== null
      && nowTimestamp < subscribeStartAtTimestamp
      && nowTimestamp < subscribeEndAtTimestamp
      && projectStartAtTimestamp !== null
      && projectEndAtTimestamp !== null
      && nowTimestamp < projectStartAtTimestamp
      && nowTimestamp < projectEndAtTimestamp
    );
  }, [
    nowTimestamp,
    subscribeEndAtTimestamp,
    subscribeStartAtTimestamp,
    projectStartAtTimestamp,
    projectEndAtTimestamp,
  ]);

  const isWhitelist = useMemo(() => {
    return (subscribeStartAtTimestamp !== null
    && subscribeEndAtTimestamp !== null
    && nowTimestamp > subscribeStartAtTimestamp
    && nowTimestamp < subscribeEndAtTimestamp
    && projectStartAtTimestamp === null
    && projectEndAtTimestamp === null)
    || (subscribeStartAtTimestamp !== null
    && subscribeEndAtTimestamp !== null
    && nowTimestamp > subscribeStartAtTimestamp
    && nowTimestamp < subscribeEndAtTimestamp
    && projectStartAtTimestamp !== null
    && projectEndAtTimestamp !== null
    && nowTimestamp < projectStartAtTimestamp
    && nowTimestamp < projectEndAtTimestamp
    );
  }, [
    nowTimestamp,
    subscribeEndAtTimestamp,
    subscribeStartAtTimestamp,
    projectStartAtTimestamp,
    projectEndAtTimestamp,
  ]);

  const isPostWhitelist = useMemo(() => {
    return (subscribeStartAtTimestamp !== null
    && subscribeEndAtTimestamp !== null
    && nowTimestamp > subscribeStartAtTimestamp
    && nowTimestamp > subscribeEndAtTimestamp
    && projectStartAtTimestamp === null
    && projectEndAtTimestamp === null)
      || (subscribeStartAtTimestamp !== null
    && subscribeEndAtTimestamp !== null
    && nowTimestamp > subscribeStartAtTimestamp
    && nowTimestamp > subscribeEndAtTimestamp
    && projectStartAtTimestamp !== null
    && projectEndAtTimestamp !== null
    && nowTimestamp < projectStartAtTimestamp
    && nowTimestamp < projectEndAtTimestamp);
  }, [
    nowTimestamp,
    subscribeEndAtTimestamp,
    subscribeStartAtTimestamp,
    projectStartAtTimestamp,
    projectEndAtTimestamp,
  ]);

  const isSale = useMemo(() => {
    return (subscribeStartAtTimestamp !== null
    && subscribeEndAtTimestamp !== null
    && nowTimestamp > subscribeStartAtTimestamp
    && nowTimestamp > subscribeEndAtTimestamp
    && projectStartAtTimestamp !== null
    && projectEndAtTimestamp !== null
    && nowTimestamp > projectStartAtTimestamp
    && nowTimestamp < projectEndAtTimestamp)
    || (subscribeStartAtTimestamp === null
      && subscribeEndAtTimestamp === null
      && projectStartAtTimestamp !== null
      && projectEndAtTimestamp !== null
      && nowTimestamp > projectStartAtTimestamp
      && nowTimestamp < projectEndAtTimestamp);
  }, [
    nowTimestamp,
    subscribeEndAtTimestamp,
    subscribeStartAtTimestamp,
    projectStartAtTimestamp,
    projectEndAtTimestamp,
  ]);

  const isSaleEnded = useMemo(() => {
    return (subscribeStartAtTimestamp !== null
    && subscribeEndAtTimestamp !== null
    && nowTimestamp > subscribeStartAtTimestamp
    && nowTimestamp > subscribeEndAtTimestamp
    && projectStartAtTimestamp !== null
    && projectEndAtTimestamp !== null
    && nowTimestamp > projectStartAtTimestamp
    && nowTimestamp > projectEndAtTimestamp)
    || (subscribeStartAtTimestamp === null
      && subscribeEndAtTimestamp === null
      && projectStartAtTimestamp !== null
      && projectEndAtTimestamp !== null
      && nowTimestamp > projectStartAtTimestamp
      && nowTimestamp > projectEndAtTimestamp);
  }, [
    nowTimestamp,
    subscribeEndAtTimestamp,
    subscribeStartAtTimestamp,
    projectStartAtTimestamp,
    projectEndAtTimestamp,
  ]);

  const isSubscribeAbsent = useMemo(() => {
    return subscribeStartAtTimestamp === null || subscribeEndAtTimestamp === null;
  }, [
    subscribeEndAtTimestamp,
    subscribeStartAtTimestamp,
  ]);

  const saleData = useMemo(() => {
    if(!projectData || !projectData.project.projectStartAt || !projectData.project.projectEndAt) {
      return {
        isTheSameDate: null,
        startSale: null,
        endSale: null,
      };
    }

    const projectStartAt = `${ projectData.project.projectStartAt }`;
    const projectEndAt = `${ projectData.project.projectEndAt }`;

    const daysDiff = Math.ceil(DateTime.fromISO(projectStartAt).toUTC().diff(DateTime.fromISO(projectEndAt).toUTC(), "days").days);
    const startAtDate = DateTime.fromISO(projectStartAt).toUTC().toFormat("MMM dd, T");
    const endAtDate = daysDiff === 0 ? DateTime.fromISO(projectEndAt).toUTC().toFormat("T") : DateTime.fromISO(projectEndAt).toUTC().toFormat("MMM dd, T");
    // console.log("daysDiff:", daysDiff);
    // console.log("startAtDate:", startAtDate);
    // console.log("endAtDate:", endAtDate);

    return {
      isTheSameDate: daysDiff === 0,
      startSale: daysDiff === 0 ? startAtDate : `${ startAtDate } UTC`,
      endSale: `${ endAtDate } UTC`,
    };
  }, [projectData]);

  const isProject = useMemo(() => {
    if(!projectData || !projectData.project.sales) {
      return false;
    }

    return projectData.project?.showStickyMenu && projectData.project.sales.length === 1;
  }, [
    projectData,
    isDesktop,
  ]);

  const isProjects = useMemo(() => {
    if(!projectData || !projectData.project.sales) {
      return false;
    }

    return projectData.project.sales.length > 1 || projectData.project.sales.length === 0 || !projectData.project?.showStickyMenu;
  }, [
    projectData,
    isDesktop,
  ]);

  const isLoading = useMemo(() => {
    if(switchNetworkLoading) {
      return true;
    }

    if(isWalletPopupOpen?.status) {
      return true;
    }

    if(isWalletConnectLoading) {
      return true;
    }

    return false;
  }, [switchNetworkLoading, isWalletPopupOpen, isWalletConnectLoading]);

  const getAllowance = (project: IProject) => {
    const summFullfiled = project.sales.reduce((previous, current) => {
      return previous + (current.fulfilledAllocation);
    }, 0);

    // TODO check this logic. Allocation
    const summMaxAll = project.sales.reduce((previous, current) => {
      const multiplier = project.isNFT ? current.pricePerToken : 1;

      // return previous + (current.maxAllocation * 1);
      return previous + (current.maxAllocation * multiplier);
    }, 0);

    return summMaxAll - summFullfiled;
  };

  const handleApproveToken = async () => {
    try {
      setApproveLoading(true);

      const proxy = await connector?.getProvider();
      // console.log("proxe: ", proxy);

      const provider = new etherProvider.Web3Provider(proxy);

      if(provider && projectData && projectData.project.projectCurrencyAddress && projectCurrencyAbi && approveToken) {
        const transactionHash = await approveToken(provider, projectCurrencyAbi, projectData.project.projectCurrencyAddress, projectData.project.projectAddress, projectData.allowance);

        if(transactionHash) {
          const state = await provider.waitForTransaction(transactionHash);

          if (state.status === 1) {
            setTokenInfo({
              ...tokenInfo,
              isTokenApproved: !!transactionHash,
            });
          } else {
            setTokenInfo({
              ...tokenInfo,
              isTokenApproved: false,
            });
          }
        }
      }
    } catch (error) {
      setTokenInfo({
        ...tokenInfo,
        isTokenApproved: false,
      });

      LoggerService.error("Failed during handleApproveToken", error);
    } finally {
      setApproveLoading(false);
    }
  };

  const handleCheckAllowance = async () => {
    if(!allowanceContract || !projectData || !address || !checkAllowance) {
      return;
    }

    setTokenInfo({
      ...tokenInfo,
      status: "pending",
    });

    const allowanceData = await checkAllowance(allowanceContract, projectData.project.projectAddress, projectData.allowance, address);
    // console.log("allowanceData: ", allowanceData);

    if(allowanceData) {
      const { balance, decimals, isTokenApproved } = allowanceData;

      setTokenInfo({
        status: "fulfilled",
        balance,
        isTokenApproved,
        decimals,
      });
    } else {
      setTokenInfo({
        ...tokenInfo,
        status: "fulfilled",
      });
    }
  };

  const checkUserWhitelisted = async (projectId: number) => {
    if(!address || !postWhitelistingCheckCandidate) {
      return;
    }

    try {
      const { data } = await postWhitelistingCheckCandidate(projectId, address);
      // console.log("isWalletWhitelisted: ", isWalletWhitelisted);

      setIsUserApplied(data.isWalletWhitelisted);
    } catch (error) {
      LoggerService.error("Failed during checkUserWhitelisted", error);
    }
  };

  const setupProjectContract = async (projectChainId: number, projectAddress: string, isNFT: boolean) => {
    if(!getProjectAbiData) {
      return;
    }

    try {
      const proxy = await connector?.getProvider();
      // console.log("proxe: ", proxy);

      const provider = new etherProvider.Web3Provider(proxy, projectChainId);
      // console.log("project provider:", provider);

      const { data: abiData } = await getProjectAbiData(isNFT ? "erc721" : "erc20");
      // console.log("abiData:", abiData);

      const contract = new Contract(projectAddress, abiData, provider);
      // console.log("project contract:", contract);

      setProjectContract(contract);
    } catch (error) {
      LoggerService.error("Failed during setupProjectContract", error);
    }
  };

  const setupAllowanceContract = async (projectChainId: number, projectCurrencyAddress: string | null) => {
    if(!address) {
      return;
    }

    try {
      if(projectData && projectCurrencyAddress && projectCurrencyAbi && address) {
        const proxy = await connector?.getProvider();
        // console.log("proxe: ", proxy);

        const provider = new etherProvider.Web3Provider(proxy , projectChainId);
        // console.log("project networkProvider:", networkProvider);

        const signer = provider.getSigner(address);
        // console.log("signer:", signer);

        const contract = new Contract(projectCurrencyAddress, projectCurrencyAbi, signer);
        // console.log("allowance contract:", contract);

        setAllowanceContract(contract);
      }
    } catch (error) {
      LoggerService.error("Failed during setupAllowanceContract", error);
    }
  };

  const switchNetwork = async () => {
    if(!chain) {
      return;
    }

    try {
      if(projectData && switchNetworkAsync) {
        await switchNetworkAsync(projectData.project.chainId);
      }
    } catch (error) {
      LoggerService.error("Failed during switchNetwork", error);
    }
  };

  const getProject = async (id: string) => {
    if(!getProjectData || !getProjectCurrencyAbiData) {
      return;
    }

    try {
      const { data: projectData } = await getProjectData(id);
      // console.log("projectData:", projectData);

      const { data: projectCurrencyAbi } = await getProjectCurrencyAbiData();
      // console.log("projectCurrencyAbi:", projectCurrencyAbi);
      setProjectCurrencyAbi(projectCurrencyAbi);

      // console.log("projectData.withWhitelist: ", projectData.withWhitelist);
      if (projectData.withWhitelist) {
        await checkUserWhitelisted(projectData.id);
      }

      const allowance = getAllowance(projectData);
      // console.log("allowance:", allowance);

      if (componentMounted.current) {
        setProjectData({ project: projectData, allowance });
        setIsLoaded(true);
      }
    } catch (error: any) {
      if (error?.data?.success === false && componentMounted.current) {
        setIsError(true);
        setIsLoaded(true);
      }

      LoggerService.error("Failed during getRequestData", error);
    }
  };

  const setupContracts = async () => {
    if(!projectData) {
      return;
    }

    const { project } = projectData;
    // console.log("projectData: ", projectData);

    try {
      await setupProjectContract(project.chainId, project.projectAddress, project.isNFT);
      setupAllowanceContract(project.chainId, project.projectCurrencyAddress);
    } catch (error) {
      LoggerService.error("Failed during connectWallet", error);
    }
  };

  const connectWallet = () => {
    if(!connectWalletF || !projectData || !projectData.project.chainId) {
      return;
    }

    if(isMobile) {
      connectWalletF(projectData.project.chainId, "WalletConnect");

      return;
    }

    if(setIsWalletPopupOpen) {
      setIsWalletPopupOpen({ status: true, chainId: projectData.project.chainId });
    }
  };

  useEffect(() => {
    if(allowanceContract && projectData && chain && address && projectData.project.chainId === chain.id) {
      handleCheckAllowance();
    }
  }, [allowanceContract]);

  useEffect(() => {
    if(isWalletConnected && chain && projectData && isSale) {
      setupContracts();
    }
  }, [isWalletConnected, chain, projectData]);

  useEffect(() => {
    id ? getProject(id) : () => {
      setIsError(true);
      setIsLoaded(true);
    };

    return () => {
      componentMounted.current = false;
    };
  }, []);

  return (
    <>
      { !isLoaded ? (
        <Loader />
      ) : (
        <>
          { isError && <Navigate to="/404" /> }

          { isDesktop && projectData && (
            <>
              { isProject && !isError && (
                <Box
                  className={ classnames(st.container, "c-wrap") }
                  mt={ 5 }
                >
                  { projectData && (
                    <section className={ st["info-wrapper"] }>
                      <Header projectData={ projectData }/>

                      <Box mt={ { xs: 2, sm: 5 } }>
                        <Footer projectData={ projectData }/>
                      </Box>
                    </section>
                  ) }

                  { projectData.project.sales && saleData && (
                    <section className={ st.sticky }>
                      <div className={ st["sticky-content"]}>
                        <StickyMenu
                          isUserApplied={ isUserApplied }
                          isPreWhitelist={ isPreWhitelist }
                          isWhitelist={ isWhitelist }
                          isPostWhitelist={ isPostWhitelist }
                          isSale={ isSale }
                          isSaleEnded={ isSaleEnded }
                          isSubscribeAbsent={ isSubscribeAbsent }
                          saleData={ saleData }
                          isLoading={ isLoading }
                          projectLinkTitle={ id }
                          project={ projectData.project }
                          projectContract={ projectContract }
                          sale={ projectData.project.sales[0] }
                          image={ false }
                          sticky={ true }
                          tokenInfo={ tokenInfo }
                          approveLoading={ approveLoading }
                          approveToken={ handleApproveToken }
                          switchNetwork={ switchNetwork }
                          connectWallet={ connectWallet }
                        />
                      </div>
                    </section>
                  ) }
                </Box>
              ) }

              { isProjects && !isError && (
                <Box
                  className={ classnames(st.container) }
                  sx={ { flexDirection: "column" } }
                  mt={ 5 }
                >
                  <div className="c-wrap-2">
                    <Header projectData={ projectData }/>
                  </div>

                  { projectData.project?.sales.length > 0 && projectData.project?.showStickyMenu && (
                    <div className={ classnames( st.items, "c-wrap-3") }>
                      { projectData.project.sales.map((sale) => (
                        <StickyMenu
                          key={ sale.id }
                          isUserApplied={ isUserApplied }
                          isPreWhitelist={ isPreWhitelist }
                          isWhitelist={ isWhitelist }
                          isPostWhitelist={ isPostWhitelist }
                          isSale={ isSale }
                          isSaleEnded={ isSaleEnded }
                          isSubscribeAbsent={ isSubscribeAbsent }
                          saleData={ saleData }
                          isLoading={ isLoading }
                          projectLinkTitle={ id }
                          project={ projectData.project }
                          projectContract={ projectContract }
                          sale={ sale }
                          image={ true }
                          sticky={ false }
                          tokenInfo={ tokenInfo }
                          approveLoading={ approveLoading }
                          approveToken={ handleApproveToken }
                          switchNetwork={ switchNetwork }
                          connectWallet={ connectWallet }
                        />
                      )) }
                    </div>
                  ) }

                  <Box
                    className="c-wrap-2"
                    mt={ { xs: 2, sm: 5 } }
                  >
                    <Footer projectData={ projectData } />
                  </Box>
                </Box>
              ) }
            </>
          ) }

          { isMobile && projectData && (
            <Box
              className={ classnames(st.container) }
              sx={ { flexDirection: "column" } }
              mt={ 5 }
            >
              <div className="c-wrap-2">
                <Header projectData={ projectData }/>
              </div>

              { projectData.project?.sales.length > 0 && projectData.project?.showStickyMenu && (
                <div className={ classnames( st.items, "c-wrap-3") }>
                  { projectData.project.sales.map((sale) => (
                    <StickyMenu
                      key={ sale.id }
                      isUserApplied={ isUserApplied }
                      isPreWhitelist={ isPreWhitelist }
                      isWhitelist={ isWhitelist }
                      isPostWhitelist={ isPostWhitelist }
                      isSale={ isSale }
                      isSaleEnded={ isSaleEnded }
                      isSubscribeAbsent={ isSubscribeAbsent }
                      saleData={ saleData }
                      isLoading={ isLoading }
                      projectLinkTitle={ id }
                      project={ projectData.project }
                      projectContract={ projectContract }
                      sale={ sale }
                      image={ !isProject }
                      sticky={ isProject }
                      tokenInfo={ tokenInfo }
                      approveLoading={ approveLoading }
                      approveToken={ handleApproveToken }
                      switchNetwork={ switchNetwork }
                      connectWallet={ connectWallet }
                    />
                  )) }
                </div>
              ) }

              <Box
                className="c-wrap-2"
                mt={ { xs: 2, sm: 5 } }
              >
                <Footer projectData={ projectData }/>
              </Box>
            </Box>
          ) }
        </>
      ) }
    </>
  );
};
