import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './TravelPlanning.css';

const TravelPlanning = () => {
  const [preferences, setPreferences] = useState({
    duration: '1天',
    difficulty: '简单',
    interests: []
  });
  const [recommendedRoutes, setRecommendedRoutes] = useState([]);
  const [loading, setLoading] = useState(false);
  
  // 模拟推荐路线数据
  const mockRecommendedRoutes = [
    {
      _id: 'r1',
      name: '一日精华游',
      duration: '1天',
      difficulty: '简单',
      distance: '15公里',
      attractions: [
        { name: '红豆峡', description: '以红豆树闻名的峡谷景区', duration: '2小时' },
        { name: '八泉峡玻璃桥', description: '太行山大峡谷的高空玻璃桥', duration: '1.5小时' },
        { name: '青龙峡', description: '水流清澈的峡谷景观', duration: '2.5小时' }
      ],
      totalDuration: '6小时',
      rating: 4.8,
      image: 'https://images.unsplash.com/photo-1531973576160-7125cd663d86?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1740&q=80'
    },
    {
      _id: 'r2',
      name: '太行山大峡谷深度游',
      duration: '2天',
      difficulty: '中等',
      distance: '30公里',
      attractions: [
        { name: '红豆峡', description: '以红豆树闻名的峡谷景区', duration: '2小时' },
        { name: '八泉峡', description: '以八眼泉水得名的峡谷', duration: '4小时' },
        { name: '黑龙潭', description: '神秘的峡谷瀑布群', duration: '3小时' },
        { name: '紫团山', description: '历史悠久的道教名山', duration: '3小时' },
        { name: '王莽岭', description: '太行山脉的著名山峰', duration: '3小时' }
      ],
      totalDuration: '15小时',
      rating: 4.9,
      image: 'https://images.unsplash.com/photo-1526772662000-3f88f10405ff?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1740&q=80'
    }
  ];
  
  const interests = [
    '自然景观', '历史文化', '民俗非遗', '户外活动', '摄影胜地', '美食体验'
  ];
  
  const handlePreferenceChange = (e) => {
    const { name, value } = e.target;
    setPreferences(prev => ({ ...prev, [name]: value }));
  };
  
  const handleInterestToggle = (interest) => {
    setPreferences(prev => ({
      ...prev,
      interests: prev.interests.includes(interest)
        ? prev.interests.filter(item => item !== interest)
        : [...prev.interests, interest]
    }));
  };
  
  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    
    // 实际项目中调用API获取推荐路线
    // const fetchRoutes = async () => {
    //   try {
    //     const res = await axios.post('/api/travel-routes/recommend', preferences);
    //     setRecommendedRoutes(res.data.data);
    //     setLoading(false);
    //   } catch (err) {
    //     console.error(err);
    //     setLoading(false);
    //   }
    // };
    // fetchRoutes();
    
    // 使用模拟数据
    setTimeout(() => {
      setRecommendedRoutes(mockRecommendedRoutes);
      setLoading(false);
    }, 1000);
  };
  
  return (
    <div className="travel-planning">
      <h1>智能路线规划</h1>
      
      <div className="planning-container">
        <div className="preference-form">
          <h2>选择您的旅行偏好</h2>
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="duration">旅行时长：</label>
              <select 
                id="duration" 
                name="duration" 
                value={preferences.duration}
                onChange={handlePreferenceChange}
              >
                <option value="1天">1天</option>
                <option value="2天">2天</option>
                <option value="3天">3天</option>
                <option value="4天以上">4天以上</option>
              </select>
            </div>
            
            <div className="form-group">
              <label htmlFor="difficulty">路线难度：</label>
              <select 
                id="difficulty" 
                name="difficulty" 
                value={preferences.difficulty}
                onChange={handlePreferenceChange}
              >
                <option value="简单">简单</option>
                <option value="中等">中等</option>
                <option value="困难">困难</option>
              </select>
            </div>
            
            <div className="form-group">
              <label>兴趣偏好：</label>
              <div className="interests-grid">
                {interests.map((interest, index) => (
                  <label key={index} className="interest-checkbox">
                    <input 
                      type="checkbox" 
                      checked={preferences.interests.includes(interest)}
                      onChange={() => handleInterestToggle(interest)}
                    />
                    <span>{interest}</span>
                  </label>
                ))}
              </div>
            </div>
            
            <button type="submit" className="submit-btn">
              {loading ? '生成中...' : '生成推荐路线'}
            </button>
          </form>
        </div>
        
        <div className="routes-result">
          <h2>推荐路线</h2>
          {loading ? (
            <div className="loading">正在生成推荐路线...</div>
          ) : recommendedRoutes.length > 0 ? (
            <div className="routes-grid">
              {recommendedRoutes.map(route => (
                <div key={route._id} className="route-card">
                  <div className="route-image">
                    <img src={route.image} alt={route.name} />
                    <div className="route-duration">
                      <span>{route.duration}</span>
                      <span>{route.difficulty}</span>
                    </div>
                  </div>
                  <div className="route-content">
                    <div className="route-header">
                      <h3>{route.name}</h3>
                      <div className="route-rating">⭐ {route.rating}</div>
                    </div>
                    <p className="route-distance">总距离: {route.distance}</p>
                    <p className="route-total-duration">总时长: {route.totalDuration}</p>
                    
                    <div className="route-attractions">
                      <h4>景点安排：</h4>
                      <ul>
                        {route.attractions.map((attraction, index) => (
                          <li key={index}>
                            <strong>{attraction.name}</strong>
                            <span className="attraction-duration">{attraction.duration}</span>
                            <p>{attraction.description}</p>
                          </li>
                        ))}
                      </ul>
                    </div>
                    
                    <button className="view-details-btn">查看详情</button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="no-routes">
              <p>请选择旅行偏好，我们将为您生成个性化路线</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default TravelPlanning;