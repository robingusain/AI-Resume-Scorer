import React from 'react'
import styles from './SideBar.module.css'
import PlagiarismIcon from '@mui/icons-material/Plagiarism';
import DashboardIcon from '@mui/icons-material/Dashboard';
import HistoryIcon from '@mui/icons-material/History';
import AdminPanelSettingsIcon from '@mui/icons-material/AdminPanelSettings';
import LogoutIcon from '@mui/icons-material/Logout';
import {Link, useLocation, useNavigate} from 'react-router-dom'
import { useContext } from 'react';
import { AuthContext } from '../../utils/AuthContext';

const SideBar = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const {isLogin, setLogin, userInfo, setUserInfo} = useContext(AuthContext);
  const handleLogout = () => {
    localStorage.clear();
    setLogin(false);
    setUserInfo(null);
    navigate("/");
  }
  return (
    <div className={styles.sideBar}>
      <div className={styles.sideBarIcon}>
        <PlagiarismIcon sx={{fontSize:54, marginBottom:2}}/>
        <div className={styles.iconContent}>Resume Screening</div>
      </div>

      <div className={styles.sideBarListBlock}>
        
        <Link to={'/dashboard'} className={[styles.sideBarList, location.pathname === '/dashboard'?styles.selectedOption:null].join(' ')}>
          <DashboardIcon sx={{fontSize:20}} />
          <div>Dashboard</div>
        </Link>

        <Link to={'/history'} className={[styles.sideBarList, location.pathname === '/history'?styles.selectedOption:null].join(' ')}>
          <HistoryIcon sx={{fontSize:20}} />
          <div>History</div>
        </Link>

        {
          userInfo?.role === 'admin' && <Link to={'/admin'} className={[styles.sideBarList, location.pathname === '/admin'?styles.selectedOption:null].join(' ')}>
          <AdminPanelSettingsIcon sx={{fontSize:20}} />
          <div>Admin</div>
        </Link>
        }

        <div className={styles.sideBarList} onClick={handleLogout}>
          <LogoutIcon sx={{fontSize:20}} />
          <div>Logout</div>
        </div>

      </div>
    </div>
  )
}

export default SideBar
