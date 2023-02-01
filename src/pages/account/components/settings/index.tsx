import { useState } from "react";
import { Box } from "@mui/material";
import { isMobile } from "react-device-detect";

import { TSettingsTabs } from "@models";
import { Tabs } from "@components";

import { PersonalInfo } from "./components/personal-info";
import { Security } from "./components/security";
import { Delete } from "./components/delete";

import st from "./settings.module.css";

export const Settings = () => {
  const [activeTab, setActiveTab] = useState<TSettingsTabs | string>(
    "Personal info",
  );

  const tabs = [
    {
      id: 1,
      tab: "Personal info",
      title: isMobile ? "Info" : "Personal info",
    },
    {
      id: 2,
      tab: "Security",
      title: "Security",
    },
    {
      id: 3,
      tab: "Delete",
      title: "Delete",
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
