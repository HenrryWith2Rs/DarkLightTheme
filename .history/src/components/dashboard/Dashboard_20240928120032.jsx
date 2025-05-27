import React from 'react';
import './Dashboard.css';
import Card from '../card/Card';

import HomeOutlinedIcon from '@mui/icons-material/HomeOutlined';
import SettingsApplicationsOutlinedIcon from '@mui/icons-material/SettingsApplicationsOutlined';
import { Icon } from '@mui/material';

const Dashboard = () => {
  return (
    <div className="dashboard">
      <Card icon={<HomeOutlinedIcon />} title="Home" />
      <Card icon={<SettingsApplicationsOutlinedIcon />} title="Options" />
      <Icon icon={<HomeOutlinedIcon />} />
    </div>
  );
};

export default Dashboard;
