import React from 'react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-section">
            <h3>太行山文化旅游</h3>
            <p>一站式智慧攻略网站，整合吃住行游购娱全场景资源</p>
          </div>
          <div className="footer-section">
            <h3>快速链接</h3>
            <ul>
              <li><a href="/">首页</a></li>
              <li><a href="/culture">文化库</a></li>
              <li><a href="/merchants">商户地图</a></li>
              <li><a href="/checkpoints">打卡站</a></li>
              <li><a href="/planner">路线规划</a></li>
            </ul>
          </div>
          <div className="footer-section">
            <h3>联系我们</h3>
            <p>电话：400-123-4567</p>
            <p>邮箱：info@taihangtourism.com</p>
            <p>地址：山西省晋城市太行山大峡谷</p>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; 2023 太行山文化旅游智慧攻略网站. 保留所有权利.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;