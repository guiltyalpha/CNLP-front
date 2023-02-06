import { useEffect, useRef, useState, useMemo } from "react";
import { useContextSelector } from "use-context-selector";
import { isMobile } from "react-device-detect";
import classnames from "classnames";
import { Box } from "@mui/material";
import { useLocation } from "react-router-dom";
import { useAccount, useNetwork, useSwitchNetwork } from "wagmi";
import { Helmet } from "react-helmet";
import { Trans } from "@lingui/macro";

import {
  IDropListItem,
  INetwork,
  IAllocationsData,
  IStatusAllocation,
  IProject,
} from "@models";
import { LoggerService, pageName } from "@services";
import { WagmiContext, AppContext, AnalyticsContext } from "@context";
import { InfoCard } from "@components";
import { dashboardService, projectService } from "@api";

import { Applications } from "./components/applications";
import { Allocations } from "./components/allocations";

import st from "./dashboard.module.css";
import { amplitude } from "@analytics";

const chainFilterStatuses: IStatusAllocation[] = [
  {
    value: 0,
    name: "Active",
    type: "active",
  },
  {
    value: 1,
    name: "Completed",
    type: "finished",
  },
];

const Dashboard = () => {
  const componentMounted = useRef(true);
  const networkSelect = useRef(null);
  const location = useLocation();

  const { address, connector } = useAccount();

  const { chain } = useNetwork();
  const {
    chains,
    isLoading: switchNetworkLoading,
    switchNetworkAsync,
  } = useSwitchNetwork();

  const [applicationsDataLoaded, setApplicationsDataLoaded] =
    useState<boolean>(true);
  const [applicationsList, setApplicationsList] = useState<IProject[]>([]);

  const [dataLoaded, setDataLoaded] = useState<boolean>(true);
  const networks = useContextSelector(WagmiContext, state => state.networks);

  const userData = useContextSelector(
    AnalyticsContext,
    state => state.userData,
  );
  const isWalletConnected = useContextSelector(
    AppContext,
    state => state.isWalletConnected,
  );
  const isWalletConnectLoading = useContextSelector(
    AppContext,
    state => state.isWalletConnectLoading,
  );
  const isWalletPopupOpen = useContextSelector(
    AppContext,
    state => state.isWalletPopupOpen,
  );
  const prevLocation = useContextSelector(
    AppContext,
    state => state.prevLocation,
  );
  const accountInfo = useContextSelector(
    AppContext,
    state => state.accountInfo,
  );

  const connectWalletF = useContextSelector(
    AppContext,
    state => state.connectWallet,
  );
  const setIsWalletPopupOpen = useContextSelector(
    AppContext,
    state => state.setIsWalletPopupOpen,
  );
  const sendAnalyticsData = useContextSelector(
    AnalyticsContext,
    state => state.sendAnalyticsData,
  );
  const sourceInfo = useContextSelector(AppContext, state => state.sourceInfo);

  const [listOfNetworks, setListOfNetworks] = useState<IDropListItem[]>([]);

  const [allocatiosData, setAllocationsData] = useState<IAllocationsData>({
    active: [],
    finished: [],
    list: [],
  });

  const [chainId, setChainId] = useState<number | null>(null);
  const [fetchError, setFetchError] = useState<boolean>(false);
  const [selectedChainId, setSelectedNetworkId] = useState<number | null>(null);
  const [network, setNetwork] = useState<INetwork | null>(null);
  const [projectNFTAbi, setProjectNFTAbi] = useState(null);
  const [projectTokenAbi, setProjectTokenAbi] = useState(null);
  const [activeChainFilterStatus, setActiveChainFilterStatus] =
    useState<number>(0);

  const isLoading = useMemo(() => {
    if (switchNetworkLoading) {
      return true;
    }

    if (isWalletPopupOpen?.status) {
      return true;
    }

    if (isWalletConnectLoading) {
      return true;
    }

    return false;
  }, [switchNetworkLoading, isWalletPopupOpen, isWalletConnectLoading]);

  const getLocalNetwork = (chainId: number) => {
    if (!networks) {
      return;
    }

    return networks.find((network: any) => network.chainId === chainId);
  };

  const getApplications = async () => {
    if (!address) {
      return;
    }

    try {
      setApplicationsDataLoaded(false);

      const { data } = await dashboardService.getDashboardApplicationsData(
        address,
      );
      setApplicationsList(data.list);
    } catch (error) {
      LoggerService.error("Error during fetching applications data", error);
    } finally {
      setApplicationsDataLoaded(true);
    }
  };

  const fetchData = async (chainId?: number) => {
    if (!isWalletConnected || !networks || !chain) {
      return;
    }

    setDataLoaded(false);
    setFetchError(false);

    try {
      let network = getLocalNetwork(chainId || chain.id);

      if (!network) {
        network = networks[0];
        setSelectedNetworkId(network.chainId);
      }

      const { name } = network;

      if (address) {
        const { data: allocations } =
          await dashboardService.getDashboardAllocationsData(address, name);
        const { data: projectNFTAbi } = await projectService.getProjectAbiData(
          "erc721",
        );
        const { data: projectTokenAbi } =
          await projectService.getProjectAbiData("erc20");

        if (componentMounted.current) {
          setAllocationsData(allocations);
          setChainId(network.chainId);
          setProjectNFTAbi(projectNFTAbi);
          setProjectTokenAbi(projectTokenAbi);
          setNetwork(network);
          setSelectedNetworkId(network.chainId);
        }
      }
    } catch (err) {
      if (componentMounted.current) {
        setAllocationsData({ active: [], finished: [], list: [] });
        setChainId(null);
        setProjectNFTAbi(null);
        setProjectTokenAbi(null);
        setNetwork(null);
        setFetchError(true);
      }

      LoggerService.error("Error during fetch data", err);
    } finally {
      if (componentMounted.current) {
        setDataLoaded(true);
      }
    }
  };

  const createListOfNetworks = () => {
    if (networks && networks.length) {
      const networksData: IDropListItem[] = networks.map((item: any) => ({
        img: item.icon,
        name: item.name,
        value: item.chainId,
      }));

      if (componentMounted.current) {
        setListOfNetworks(networksData);
      }
    } else {
      if (componentMounted.current) {
        setListOfNetworks([]);
      }
    }
  };

  const handleNetworkChange = async (chainId: number) => {
    if (!isWalletConnected || !chain || !switchNetworkAsync) {
      return;
    }

    if (componentMounted.current) {
      setDataLoaded(false);
      setFetchError(false);
    }

    try {
      const chain = await switchNetworkAsync(chainId);
      await fetchData(chain.id);
    } catch (err) {
      LoggerService.error("Error during drop list selected", err);
      await fetchData(chainId);
    }
  };

  const connectWallet = () => {
    if (
      !networks ||
      !networks[0].chainId ||
      !connectWalletF ||
      !sendAnalyticsData
    ) {
      return;
    }

    if (isMobile) {
      const prevLocationValue = prevLocation ? prevLocation.current : null;

      amplitude.captureEvent({
        eventType: "Wallet Connect click - Init",
        eventOptions: {
          previous_page: prevLocation?.current || "unknown",
          current_page: location.pathname,
          is_wallet_connected: Boolean(isWalletConnected),
          is_logined: Boolean(accountInfo?.connected),
          campaign_source: sourceInfo?.campaign_source || "unknown",
          campaign_name: sourceInfo?.campaign_name || "unknown",
          campaign_creative: sourceInfo?.campaign_creative || "unknown",
          user_creation_time: accountInfo?.investorCreatingTime || "unknown",
          active_quests: accountInfo?.activeQuests || "unknown",
        },
      });

      sendAnalyticsData({
        ...userData,
        type: "Wallet Connect click - Init",
        walletConnected: Boolean(address),
        walletAddress: address,
        walletType: connector?.name,
        walletVerifyed: Boolean(isWalletConnected),
        currentPageName: pageName(location.pathname),
        previousPage: pageName(prevLocationValue),
      });

      connectWalletF(networks[0].chainId, "WalletConnect");

      return;
    }

    if (setIsWalletPopupOpen) {
      setIsWalletPopupOpen({ status: true, chainId: networks[0].chainId });
    }
  };

  useEffect(() => {
    createListOfNetworks();

    return () => {
      componentMounted.current = false;

      if (prevLocation) {
        prevLocation.current = location.pathname;
      }
    };
  }, []);

  useEffect(() => {
    if (!isWalletConnected || !chain) {
      return;
    }

    getApplications();

    const isChainSupported = chains.find(
      chainItem => chain.id === chainItem.id,
    );

    if (isChainSupported) {
      setChainId(chain.id);

      fetchData();

      return;
    }

    if (networks && networks[0]) {
      setChainId(networks[0].chainId);

      fetchData(networks[0].chainId);
    }
  }, [isWalletConnected]);

  return (
    <div className="background-other">
      <Helmet>
        <title>Dashboard</title>
      </Helmet>

      {isWalletConnected ? (
        <Box className={classnames(st.wrapper, "c-wrap")} mt={5} mb={5}>
          <Applications
            projects={applicationsList}
            dataLoaded={applicationsDataLoaded}
            listOfNetworks={listOfNetworks}
          />

          <Box mt={10}>
            <Allocations
              chainFilterStatuses={chainFilterStatuses}
              activeChainFilterStatus={activeChainFilterStatus}
              selectedChainId={selectedChainId}
              listOfNetworks={listOfNetworks}
              networkSelect={networkSelect}
              dataLoaded={dataLoaded}
              fetchError={fetchError}
              allocatiosData={allocatiosData}
              chainId={chainId}
              projectNFTAbi={projectNFTAbi}
              projectTokenAbi={projectTokenAbi}
              network={network}
              fetchData={fetchData}
              handleNetworkChange={handleNetworkChange}
              setActiveChainFilterStatus={setActiveChainFilterStatus}
            />
          </Box>
        </Box>
      ) : (
        <InfoCard
          title="Please, connect wallet"
          subTitle="Connect your wallet and start participating in sales"
          actionName={"Connect Wallet"}
          loading={isLoading}
          onClick={connectWallet}
        />
      )}
    </div>
  );
};

export default Dashboard;
