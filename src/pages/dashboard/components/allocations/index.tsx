import React from "react";
import { Box } from "@mui/material";
import { useContextSelector } from "use-context-selector";
import { Trans } from "@lingui/macro";

import {
  IDropListItem,
  INetwork,
  IAllocationsData,
  IStatusAllocation,
} from "@models";
import { Select, Button } from "@components";
import { AppContext } from "@context";

import { Placeholder } from "./placeholder";
import { ClaimGrid } from "./claim-grid";

import st from "./allocations.module.css";

type Props = {
  chainFilterStatuses: IStatusAllocation[];
  activeChainFilterStatus: number;
  selectedChainId: number | null;
  listOfNetworks: IDropListItem[];
  networkSelect: React.MutableRefObject<any>;
  dataLoaded: boolean;
  fetchError: boolean;
  allocatiosData: IAllocationsData;
  chainId: number | null;
  projectNFTAbi: any;
  projectTokenAbi: any;
  network: INetwork | null;
  fetchData: () => Promise<void>;
  handleNetworkChange: (chainId: number) => Promise<void>;
  setActiveChainFilterStatus: React.Dispatch<React.SetStateAction<number>>;
};

export const Allocations = ({
  chainFilterStatuses,
  activeChainFilterStatus,
  selectedChainId,
  listOfNetworks,
  networkSelect,
  dataLoaded,
  fetchError,
  allocatiosData,
  chainId,
  projectNFTAbi,
  projectTokenAbi,
  network,
  fetchData,
  handleNetworkChange,
  setActiveChainFilterStatus,
}: Props) => {
  const isWalletConnected = useContextSelector(
    AppContext,
    state => state.isWalletConnected,
  );

  return (
    <>
      {isWalletConnected && (
        <>
          <section className={st["items-head"]}>
            <p className="c-font-color c-font-16-22 c-sm-font-24-30 c-md-font-32-38 c-fw-500">
              <Trans>Your</Trans>
            </p>

            <Select
              selectedValue={activeChainFilterStatus}
              items={chainFilterStatuses}
              onSelected={setActiveChainFilterStatus}
            />

            <p className="c-font-color c-font-16-22 c-sm-font-24-30 c-md-font-32-38 c-fw-500">
              <Trans>allocations in</Trans>
            </p>

            {selectedChainId && listOfNetworks.length > 0 && networkSelect && (
              <Select
                selectedValue={selectedChainId}
                items={listOfNetworks}
                onSelected={newNetworkId => handleNetworkChange(newNetworkId)}
                isLoaded={dataLoaded}
                accessor={networkSelect}
              />
            )}
          </section>

          {!dataLoaded && (
            <Box mt={2}>
              <Placeholder loaded={false} />
            </Box>
          )}

          {dataLoaded &&
            !fetchError &&
            (allocatiosData as any)[
              chainFilterStatuses[activeChainFilterStatus].type
            ].length > 0 && (
              <ClaimGrid
                type={chainFilterStatuses[activeChainFilterStatus].type}
                list={
                  (allocatiosData as any)[
                    chainFilterStatuses[activeChainFilterStatus].type
                  ]
                }
                chainId={chainId}
                projectNFTAbi={projectNFTAbi}
                projectTokenAbi={projectTokenAbi}
                network={network}
                onSuccess={() => fetchData()}
              />
            )}

          {dataLoaded &&
            !fetchError &&
            (allocatiosData as any)[
              chainFilterStatuses[activeChainFilterStatus].type
            ].length === 0 && (
              <Box mt={2}>
                <Placeholder
                  title={`You don't have any ${chainFilterStatuses[
                    activeChainFilterStatus
                  ].name.toLocaleLowerCase()}`}
                  subtitle={`${
                    listOfNetworks.find(el => el.value === chainId)?.name
                  } projects yet`}
                />
              </Box>
            )}

          {dataLoaded && fetchError && (
            <Box mt={2}>
              <Placeholder>
                <>
                  <Box component="p" mb={2}>
                    <Trans>Ouch! Something went wrong</Trans>
                  </Box>

                  <Button style="primary" onClick={() => fetchData()}>
                    <Trans>Try again</Trans>
                  </Button>
                </>
              </Placeholder>
            </Box>
          )}
        </>
      )}
    </>
  );
};
