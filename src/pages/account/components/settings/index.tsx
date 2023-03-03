import { useState } from "react";
import { Box } from "@mui/material";
import { isMobile } from "react-device-detect";

import { TSettingsTabs } from "@models";
import { Tabs } from "@components";

import { PersonalInfo } from "./components/personal-info";
import { Security } from "./components/security";
import { Delete } from "./components/delete";

import st from "./settings.module.css";
import { t } from "@lingui/macro";

export const Settings = () => {
  const [activeTab, setActiveTab] = useState<TSettingsTabs | string>(
    "Personal info",
  );

  const tabs = [
    {
      id: 1,
      tab: "Personal info",
      title: isMobile
        ? t({ id: "Info", message: "Info" })
        : t({ id: "Personal info", message: "Personal info" }),
    },
    {
      id: 2,
      tab: "Security",
      title: t({ id: "Security", message: "Security" }),
    },
    {
      id: 3,
      tab: "Delete",
      title: t({ id: "Delete", message: "Delete" }),
    },
  ];

  return (
    <div className={st.settings}>
      <Box mb={3}>
        <Tabs
          type="secondary"
          activeTab={activeTab}
          tabs={tabs}
          changeFn={tab => setActiveTab(tab)}
        />
      </Box>

      {activeTab === "Personal info" && <PersonalInfo />}

      {activeTab === "Security" && <Security />}

      {activeTab === "Delete" && <Delete />}
    </div>
  );
};
