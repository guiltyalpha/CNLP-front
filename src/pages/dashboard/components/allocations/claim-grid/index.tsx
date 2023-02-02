import { useEffect, useRef, useMemo, useState } from "react";
import { providers, Contract } from "ethers";
import { Box, CircularProgress, Grid } from "@mui/material";
import { useAccount, useNetwork, useSwitchNetwork } from "wagmi";
import { Trans } from "@lingui/macro";

import { DateService, HelperService, LoggerService } from "@services";
import {
  INetwork,
  IAllocation,
  IButtonRenamingData,
  IStatusAllocation,
} from "@models";
import { Card, Link } from "@components";
import { dashboardService } from "@api";

import { ClaimButton } from "./claim-button";

import st from "./claim-grid.module.css";

type Props = {
  type: IStatusAllocation["type"];
  list: IAllocation[];
  chainId: number | null;
  projectNFTAbi: any;
  projectTokenAbi: any;
  network: INetwork | null;
  onSuccess: () => void;
};

const defaultButtonName = "Claim";
const revertedTransactionCode = 0;
const userRejectedCode = 4001;

export const ClaimGrid = ({
  type,
  list,
  chainId,
  projectNFTAbi,
  projectTokenAbi,
  network,
  onSuccess,
}: Props) => {
  const componentMounted = useRef(true);

  const { address, connector } = useAccount();
  const { chain } = useNetwork();
  const { switchNetworkAsync } = useSwitchNetwork();

  const [isSameNetwork, setIsSameNetwork] = useState<boolean>();
  const [loading, setLoading] = useState<boolean>(false);
  const [saleInProgress, setSaleInProgress] = useState<string | null>();
  const [ButtonRenamingData, setButtonRenamingData] =
    useState<IButtonRenamingData>({ name: defaultButtonName, saleId: null });

  const isActiveTab = useMemo(() => type === "active", [type]);

  const onSwitchNetworkClick = async () => {
    if (!chainId || !switchNetworkAsync) {
      return;
    }

    setLoading(true);

    try {
      await switchNetworkAsync(chainId);

      setIsSameNetwork(true);
      setLoading(false);
    } catch (error) {
      LoggerService.error("Error during switching network", error);
      setLoading(false);
    }
  };

  const onClaimed = async (allocation: IAllocation) => {
    if (!address) {
      return;
    }

    try {
      const proxy = await connector?.getProvider();
      // console.log("proxe: ", proxy);

      const provider = new providers.Web3Provider(proxy);
      const signer = provider.getSigner(address);

      const abi = allocation.isNFT ? projectNFTAbi : projectTokenAbi;
      const contract = new Contract(allocation.projectAddress, abi, signer);

      if (componentMounted.current) {
        setSaleInProgress(allocation.saleId);
      }

      const claimData = await contract.claim(allocation.saleId.toString());
      const claimState = await provider.waitForTransaction(claimData.hash);

      if (claimState.status === revertedTransactionCode) {
        requestFailed(allocation.saleId);

        return;
      }

      if (componentMounted.current) {
        setSaleInProgress(null);
        setButtonRenamingData({ name: "Success", saleId: allocation.saleId });
      }

      resetButtonName(allocation.saleId);

      await dashboardService.putDashboardUpdateClaimedAllocationData({
        saleId: +allocation.saleId,
        wallet: address,
      });

      onSuccess();
    } catch (err: any) {
      LoggerService.error("Error during claiming", err);
      requestFailed(allocation.saleId, err);
    }
  };

  const resetButtonName = (saleId: string) => {
    setTimeout(() => {
      if (componentMounted.current) {
        setButtonRenamingData({ name: defaultButtonName, saleId });
      }
    }, 5000);
  };

  const requestFailed = (saleId: string, error?: any) => {
    if (componentMounted.current) {
      setSaleInProgress(null);
    }

    if (error?.code === userRejectedCode) {
      setButtonRenamingData({ name: "Rejected", saleId });
    } else {
      setButtonRenamingData({ name: "Failed", saleId });
    }

    resetButtonName(saleId);
  };

  useEffect(() => {
    if (!chain) {
      return;
    }

    if (componentMounted.current) {
      setIsSameNetwork(chain.id === chainId);
    }
  }, [chain]);

  useEffect(() => {
    return () => {
      componentMounted.current = false;
    };
  }, []);

  return (
    <>
      {!!list?.length && (
        <Grid
          container
          className="c-sm-container"
          columnSpacing={{ xs: 1, md: 3 }}
          alignItems="stretch"
        >
          {list.map((allocation: IAllocation) => (
            <Grid item mt={3} xs={12} sm={6} md={4} key={allocation.saleId}>
              <Card
                network={network}
                imgUrl={allocation.previewImage}
                imgAlt="project image"
                title={allocation.projectName}
                info={
                  <>
                    {isSameNetwork ? (
                      isActiveTab && (
                        <Box mt={2}>
                          <ClaimButton
                            allocation={allocation}
                            className="c-full-width"
                            buttonRenamingData={ButtonRenamingData}
                            saleInProgress={saleInProgress}
                            onClick={onClaimed}
                          />
                        </Box>
                      )
                    ) : loading ? (
                      <div className="c-flex-center c-full-width">
                        <CircularProgress color="inherit" />
                      </div>
                    ) : (
                      <Box
                        className="c-text-center c-full-width c-font-16-22 c-font-color-2 c-fw-500"
                        mt={2.25}
                      >
                        <Link
                          className="c-pointer"
                          style={{ color: "var(--text-color-2)" }}
                          underline="always"
                          onClick={() => onSwitchNetworkClick()}
                        >
                          <Trans>Switch the wallet network</Trans>
                        </Link>

                        <p>
                          <Trans>to check the ability to claim</Trans>
                        </p>
                      </Box>
                    )}
                  </>
                }
              >
                <Box mt={2}>
                  {isActiveTab && (
                    <div className="c-flex-between">
                      <p className="c-font-14-19 c-fw-400 c-font-color-2">
                        <Trans>Available now:</Trans>
                      </p>

                      <div className={st.decor} />

                      <p className="c-font-14-19 c-fw-400 c-font-color-2">
                        {HelperService.addNumberSeparator(
                          HelperService.roundDown(allocation.availableClaim, 2),
                        )}{" "}
                        {allocation.isNFT ? "NFT" : allocation.tokenSymbol}
                      </p>
                    </div>
                  )}

                  <Box className="c-flex-between" mt={0.25}>
                    <p className="c-font-14-19 c-fw-400 c-font-color-2">
                      <Trans>Claimed:</Trans>
                    </p>

                    <div className={st.decor} />

                    <p className="c-font-14-19 c-fw-400 c-font-color-2">
                      {HelperService.addNumberSeparator(
                        HelperService.roundDown(
                          allocation.claimedAllocation,
                          2,
                        ),
                      )}{" "}
                      /{" "}
                      {HelperService.addNumberSeparator(
                        HelperService.roundDown(allocation.boughtAllocation, 2),
                      )}{" "}
                      {allocation.isNFT ? "NFT" : allocation.tokenSymbol}
                    </p>
                  </Box>

                  {isActiveTab &&
                    new Date() < new Date(allocation.nextClaimDate) && (
                      <Box className="c-flex-between" mt={0.25}>
                        <p className="c-font-14-19 c-fw-400 c-font-color-2">
                          <Trans>Next claim:</Trans>
                        </p>

                        <div className={st.decor} />

                        <p className="c-font-14-19 c-fw-400 c-font-color-2">
                          {DateService.formatDateAndTime(
                            allocation.nextClaimDate,
                          )}{" "}
                          UTC
                        </p>
                      </Box>
                    )}

                  {!isActiveTab && (
                    <Box className="c-flex-between" mt={0.25}>
                      <p className="c-font-14-19 c-fw-400 c-font-color-2">
                        <Trans>Last claim:</Trans>
                      </p>

                      <div className={st.decor} />

                      <p className="c-font-14-19 c-fw-400 c-font-color-2">
                        {DateService.formatDateAndTime(
                          allocation.nextClaimDate,
                        )}{" "}
                        UTC
                      </p>
                    </Box>
                  )}

                  <Box className="c-flex-between" mt={0.25}>
                    <div className="c-font-14-19 c-fw-400 c-font-color-2">
                      Price:
                    </div>

                    <div className={st.decor} />

                    <p className="c-font-14-19 c-fw-400 c-font-color-2">
                      1 {allocation.isNFT ? "NFT" : allocation.tokenSymbol} ={" "}
                      {allocation.pricePerToken} {allocation.projectCurrency}
                    </p>
                  </Box>
                </Box>
              </Card>
            </Grid>
          ))}
        </Grid>
      )}
    </>
  );
};
