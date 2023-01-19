import { Box } from "@mui/material";
import classNames from "classnames";
import { DateTime } from "luxon";
import { Trans } from "@lingui/macro";

import { ITableColumn, IApplication, IDropListItem, IProject } from "@models";
import { Table, Link } from "@components";

import st from "./applications.module.css";

type Props = {
  projects: IProject[];
  dataLoaded: boolean;
  listOfNetworks: IDropListItem[];
};

export const Applications = ({
  projects,
  dataLoaded,
  listOfNetworks,
}: Props) => {
  const columns: ITableColumn<IApplication>[] = [
    {
      header: "Project Name",
      render: ({
        projectName,
        linkTitle,
        status,
      }: {
        projectName: string;
        linkTitle: string;
        status: string;
      }) => (
        <Link
          style={{
            color: "var(--table-body-text-color)",
            opacity: status !== "Whitelisted" ? 0.5 : 1,
          }}
          underline="hover"
          to={`/project/${linkTitle}`}
        >
          {projectName}
        </Link>
      ),
      width: "27%",
    },
    {
      header: "Network",
      render: ({ projectNetwork, status }: IApplication) => {
        const network = listOfNetworks.find(
          network => network.name === projectNetwork,
        );

        return (
          <>
            {network?.img && (
              <img
                className="lazyload"
                src={network?.img}
                style={{ opacity: status !== "Whitelisted" ? 0.5 : 1 }}
                alt={projectNetwork}
                width="28"
                height="28"
              />
            )}
          </>
        );
      },
      width: "10%",
      align: "center",
    },
    {
      header: "Sale date",
      render: ({ projectStartAt, projectEndAt, status }: IApplication) => {
        let date;

        if (projectStartAt && projectEndAt) {
          const daysDifference = Math.ceil(
            DateTime.fromISO(projectStartAt)
              .toUTC()
              .diff(DateTime.fromISO(projectEndAt).toUTC(), "days").days,
          );

          if (daysDifference === 0) {
            date = `${DateTime.fromISO(projectStartAt)
              .toUTC()
              .toFormat("MMM dd, HH:mm")} - ${DateTime.fromISO(projectEndAt)
              .toUTC()
              .toFormat("HH:mm")} UTC`;
          } else {
            date = `${DateTime.fromISO(projectStartAt)
              .toUTC()
              .toFormat("MMM dd, HH:mm")} - ${DateTime.fromISO(projectEndAt)
              .toUTC()
              .toFormat("MMM dd, HH:mm")} UTC`;
          }
        } else {
          date = "TBA";
        }

        return (
          <p style={{ opacity: status !== "Whitelisted" ? 0.5 : 1 }}>{date}</p>
        );
      },
      width: "28%",
    },
    {
      header: "Status",
      render: ({ status }: IApplication) => {
        const projStatus = status || "Applied";
        const classStatus = projStatus.toLowerCase().replace(" ", "-");

        return (
          <p
            className={classNames(
              st[classStatus],
              "c-font-13-28 c-letter-spacing-2 c-fw-500",
            )}
            style={{ opacity: status !== "Whitelisted" ? 0.5 : 1 }}
          >
            {projStatus.toUpperCase()}
          </p>
        );
      },
      width: "23%",
    },
    {
      header: "Options",
      render: ({ linkTitle }: { linkTitle: string }) => (
        <Link underline="hover" to={`/project/${linkTitle}`}>
          Details
        </Link>
      ),
      hideHeader: true,
      width: "12%",
      align: "flex-end",
    },
  ];

  return (
    <>
      <Box
        component="p"
        className="c-font-color c-font-16-22 c-sm-font-24-30 c-md-font-32-38 c-fw-500"
        mb={1.375}
      >
        <Trans>Your applications</Trans>
      </Box>

      <Table
        mobile={1085}
        columns={columns}
        items={projects}
        loaded={dataLoaded}
        emptyTitle="You haven't participated in any projects"
      />
    </>
  );
};
