import React from 'react';
import './Dashboard.css';
import Card from '../card/Card';

import HomeOutlinedIcon from '@mui/icons-material/HomeOutlined';
import SettingsApplicationsOutlinedIcon from '@mui/icons-material/SettingsApplicationsOutlined';

const Dashboard = () => {
  return (
    <div className="dashboard">
      <Card icon={<HomeOutlinedIcon fontSize="large" />} title="Home" />
      <Card icon={<SettingsApplicationsOutlinedIcon fontSize="large" />} title="Options" selected={}/>
    </div>
  );
};

export default Dashboard;
