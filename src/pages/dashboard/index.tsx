import { useEffect, useRef, useState } from "react";
import { useContextSelector } from "use-context-selector";
import classnames from "classnames";
import { Box } from "@mui/material";

import { IDropListItem, INetwork, IAllocationsData, IStatusAllocation } from "@models";
import { ProjectService, DashboardService } from "@services";
import { Web3ModalContext } from "@context";
import { LoggerService } from "@services";
import { store } from "@store";
import { InfoCard } from "@components";

import { Applications } from "./components/applications";
import { Allocations } from "./components/allocations";

import st from "./dashboard.module.css";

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

export const Dashboard = () => {
  const componentMounted = useRef(true);
  const networkSelect = useRef(null);

  const isWeb3Loading = useContextSelector(Web3ModalContext, state => state.isWeb3Loading);
  const web3ModalProvider = useContextSelector(Web3ModalContext, state => state.web3ModalProvider);
  const isWeb3Connected = useContextSelector(Web3ModalContext, state => state.isWeb3Connected);
  const address = useContextSelector(Web3ModalContext, state => state.address);
  const providerNetwork = useContextSelector(Web3ModalContext, state => state.network);

  const connectWallet = useContextSelector(Web3ModalContext, state => state.connectWallet);
  const checkNetwork = useContextSelector(Web3ModalContext, state => state.checkNetwork);

  const [activeChainFilterStatus, setActiveChainFilterStatus] = useState<number>(0);
  const [selectedChainId, setSelectedNetworkId] = useState<number | null>(null);
  const [listOfNetworks, setListOfNetworks] = useState<IDropListItem[]>([]);

  const [allocatiosData, setAllocationsData] = useState<IAllocationsData>({
    active: [],
    finished: [],
    list: [],
  });

  const [chainId, setChainId] = useState<number | null>(null);
  const [projectAbi, setprojectAbi] = useState(null);
  const [network, setNetwork] = useState<INetwork | null>(null);
  const [fetchError, setFetchError] = useState<boolean>(false);

  const [dataLoaded, setDataLoaded] = useState<boolean>(true);

  const getLocalNetwork = (chainId: number) => {
    const { networks } = store.getState().provider;

    return networks.find((network: any) => network.chainId === chainId);
  };

  const fetchData = async (chainId?: number) => {
    if(!providerNetwork || !providerNetwork.chainId) {
      return;
    }

    const { networks } = store.getState().provider;

    setDataLoaded(false);
    setFetchError(false);

    try {
      let network = getLocalNetwork(chainId || providerNetwork.chainId);

      if (!network) {
        network = networks[0];
        setSelectedNetworkId(network.chainId);
      }

      const { networkName } = network;

      if(address) {
        const allocations = await DashboardService.getAllocations(address, networkName);
        const projectAbi = await ProjectService.getAbi("erc721");
        // const projectNFTAbi = await ProjectService.getAbi('erc721');
        // const projectTokenAbi = await ProjectService.getAbi('erc20');

        if (componentMounted.current) {
          setAllocationsData(allocations);
          setChainId(network.chainId);
          setprojectAbi(projectAbi);
          setNetwork(network);
          setSelectedNetworkId(network.chainId);
        }
      }
    } catch (err) {
      if (componentMounted.current) {
        setAllocationsData({ active: [], finished: [], list: [] });
        setChainId(null);
        setprojectAbi(null);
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
    const networks = store.getState().provider.networks;

    if (networks.length) {
      const networksData: IDropListItem[] = networks.map((item: any) => (
        {
          img: item.icon,
          name: item.networkName,
          value: item.chainId,
        }
      ));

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
    if(!providerNetwork || !providerNetwork.chainId) {
      return;
    }

    if (componentMounted.current) {
      setDataLoaded(false);
      setFetchError(false);
    }

    try {
      if(checkNetwork) {
        const status = await checkNetwork(chainId, providerNetwork.chainId, web3ModalProvider);

        if ((status === "rejected" || status === "initial") && componentMounted.current) {
          await fetchData(chainId);
        }
      }
    } catch (err) {
      LoggerService.error("Error during drop list selected", err);
    }
  };

  const connect = () => {
    try {
      if(connectWallet) {
        connectWallet();
      }
    } catch (err: any) {
      LoggerService.error("Error during connecting wallet", err);
    }
  };

  useEffect(() => {
    // console.log("Dashboard pre times:");

    if (!address && !providerNetwork) {
      return;
    }

    // console.log("Dashboard after times:");

    // console.log("web3ModalProvider: ", ethersProvider);
    // console.log("providerNetwork: ", providerNetwork);

    if(componentMounted.current && providerNetwork) {
      setChainId(providerNetwork.chainId);

      // eslint-disable-next-line @typescript-eslint/no-floating-promises
      fetchData();
    }
  }, [providerNetwork]);

  useEffect(() => {
    createListOfNetworks();

    return () => {
      componentMounted.current = false;
    };
  }, []);

  return (
    <>
      { isWeb3Connected ? (
        <Box
          className={ classnames(st.wrapper, "c-wrap") }
          mt={ 5 }
          mb={ 5 }
        >
          <Applications
            projects={ allocatiosData.list }
            dataLoaded={ dataLoaded }
            listOfNetworks={ listOfNetworks }
          />

          <Box mt={ 10 }>
            <Allocations
              chainFilterStatuses={ chainFilterStatuses }
              activeChainFilterStatus={ activeChainFilterStatus }
              selectedChainId={ selectedChainId }
              listOfNetworks={ listOfNetworks }
              networkSelect={ networkSelect }
              dataLoaded={ dataLoaded }
              fetchError={ fetchError }
              allocatiosData={ allocatiosData }
              chainId={ chainId }
              projectAbi={ projectAbi }
              network={ network }
              fetchData={ fetchData }
              handleNetworkChange={ handleNetworkChange }
              setActiveChainFilterStatus={ setActiveChainFilterStatus }
            />
          </Box>
        </Box>
      ) : (
        <InfoCard
          title="Please, connect wallet"
          subTitle="Connect your wallet and start participating in sales"
          actionName="Connect Wallet"
          loading={ isWeb3Loading }
          onClick={ connect }
        />
      ) }
    </>
  );
};
