import React from 'react';
import { Tabs as MuiTabs, Tab } from '@mui/material';

interface TabItem {
  label: string;
  value: string;
}

interface TabsProps {
  tabs: TabItem[];
  selectedTab: string;
  onChange: (event: React.ChangeEvent<{}>, newValue: string) => void;
  className?: string;
}

const Tabs: React.FC<TabsProps> = ({ tabs, selectedTab, onChange, className }) => {
  return (
    <MuiTabs
      value={selectedTab}
      onChange={onChange}
      aria-label="tabs"
      className={className}
    >
      {tabs.map((tab, index) => (
        <Tab key={index} label={tab.label} value={tab.value} aria-controls={`tabpanel-${tab.value}`} />
      ))}
    </MuiTabs>
  );
};

export default Tabs;
