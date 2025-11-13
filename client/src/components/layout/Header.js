import React from 'react';
import { Link } from 'react-router-dom';
import './Header.css';

const Header = () => {
  return (
    <header className="header">
      <div className="container">
        <div className="logo">
          <Link to="/">太行山文化旅游</Link>
        </div>
        <nav>
          <ul>
            <li><Link to="/">首页</Link></li>
            <li><Link to="/culture">文化库</Link></li>
            <li><Link to="/merchants">商户地图</Link></li>
            <li><Link to="/checkpoints">打卡站</Link></li>
            <li><Link to="/planner">路线规划</Link></li>
            <li><Link to="/login">登录</Link></li>
            <li><Link to="/register">注册</Link></li>
          </ul>
        </nav>
      </div>
    </header>
  );
};

export default Header;