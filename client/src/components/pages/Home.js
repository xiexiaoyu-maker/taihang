import React from 'react';
import './Home.css';

const Home = () => {
  return (
    <div className="home">
      <div className="hero">
        <h1>探索太行山文化之美</h1>
        <p>一站式智慧攻略网站，为您提供最全面的吃住行游购娱信息</p>
        <div className="hero-buttons">
          <a href="/planner" className="btn">开始规划</a>
          <a href="/culture" className="btn btn-secondary">了解文化</a>
        </div>
      </div>
      
      <div className="features">
        <div className="feature-card">
          <h3>太行文化库</h3>
          <p>分类收录地质遗迹、红色历史、民俗非遗等内容，附高清图片与音频讲解</p>
          <a href="/culture" className="btn">探索文化</a>
        </div>
        
        <div className="feature-card">
          <h3>云端打卡站</h3>
          <p>设置多个特色打卡点，上传实景照片即可生成带文化标签的纪念海报</p>
          <a href="/checkpoints" className="btn">开始打卡</a>
        </div>
        
        <div className="feature-card">
          <h3>商户地图</h3>
          <p>标注合作商户位置、特色菜品、线上专属优惠，打通查询-导航-预约链路</p>
          <a href="/merchants" className="btn">查看商户</a>
        </div>
      </div>
      
      <div className="about">
        <h2>关于我们</h2>
        <p>我们致力于打造太行山地区最全面的文化旅游智慧攻略平台，整合吃住行游购娱全场景资源，为游客提供个性化、智能化的旅游服务体验。</p>
        <p>通过网站情景再现、实景体验、短视频解读，让红旗渠精神、愚公移山精神可感可学；线上开设非遗教学视频与手艺人专栏，实现传统技艺可触可带。</p>
      </div>
    </div>
  );
};

export default Home;