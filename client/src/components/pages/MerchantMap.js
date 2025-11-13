import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './MerchantMap.css';

const MerchantMap = () => {
  const [merchants, setMerchants] = useState([]);
  const [loading, setLoading] = useState(true);
  const [category, setCategory] = useState('all');
  
  // 模拟数据，实际项目中从API获取
  const mockMerchants = [
    {
      _id: '1',
      name: '太行人家',
      category: 'food',
      description: '正宗山西家常菜，特色面食',
      location: {
        coordinates: [113.6253, 34.7466],
        address: '山西省长治市壶关县太行山大峡谷景区内'
      },
      images: [{ url: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1740&q=80', caption: '太行人家餐厅' }],
      specialties: [
        { name: '刀削面', description: '手工刀削面，口感筋道', price: 15, image: '' },
        { name: '山西过油肉', description: '传统名菜，肉质鲜嫩', price: 48, image: '' }
      ],
      rating: { average: 4.5, count: 128 },
      coupons: [{ code: 'TAIHANG20', discount: 20, description: '消费满100减20' }]
    },
    {
      _id: '2',
      name: '峡谷民宿',
      category: 'accommodation',
      description: '依山傍水，环境优美的特色民宿',
      location: {
        coordinates: [113.6312, 34.7518],
        address: '山西省长治市壶关县太行山大峡谷红豆峡景区'
      },
      images: [{ url: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1740&q=80', caption: '峡谷民宿外观' }],
      specialties: [],
      rating: { average: 4.7, count: 89 },
      coupons: [{ code: 'MINSU15', discount: 15, description: '预订立减15%' }]
    },
    {
      _id: '3',
      name: '太行特产店',
      category: 'shopping',
      description: '销售当地特色农产品和手工艺品',
      location: {
        coordinates: [113.6289, 34.7492],
        address: '山西省长治市壶关县太行山大峡谷游客中心旁'
      },
      images: [{ url: 'https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1740&q=80', caption: '太行特产店' }],
      specialties: [
        { name: '太行山小米', description: '有机种植，营养丰富', price: 35, image: '' },
        { name: '手工刺绣', description: '传统工艺，精美绝伦', price: 120, image: '' }
      ],
      rating: { average: 4.2, count: 67 },
      coupons: [{ code: 'SHOP10', discount: 10, description: '满50减10' }]
    }
  ];
  
  useEffect(() => {
    // 实际项目中应该从API获取数据
    // const fetchMerchants = async () => {
    //   try {
    //     const res = await axios.get('/api/merchants');
    //     setMerchants(res.data.data);
    //     setLoading(false);
    //   } catch (err) {
    //     console.error(err);
    //     setLoading(false);
    //   }
    // };
    // fetchMerchants();
    
    // 使用模拟数据
    setMerchants(mockMerchants);
    setLoading(false);
  }, []);
  
  const filteredMerchants = category === 'all' 
    ? merchants 
    : merchants.filter(item => item.category === category);
  
  // 简单的地图容器，实际项目中使用地图API
  const MapContainer = () => (
    <div className="map-container">
      <div className="map-placeholder">
        <h3>商户地图</h3>
        <p>这里将显示地图界面，整合地图API后可查看商户位置</p>
      </div>
    </div>
  );
  
  return (
    <div className="merchant-map">
      <h1>商户地图</h1>
      
      <div className="filter-bar">
        <button 
          className={`filter-btn ${category === 'all' ? 'active' : ''}`}
          onClick={() => setCategory('all')}
        >
          全部
        </button>
        <button 
          className={`filter-btn ${category === 'food' ? 'active' : ''}`}
          onClick={() => setCategory('food')}
        >
          餐饮美食
        </button>
        <button 
          className={`filter-btn ${category === 'accommodation' ? 'active' : ''}`}
          onClick={() => setCategory('accommodation')}
        >
          住宿
        </button>
        <button 
          className={`filter-btn ${category === 'shopping' ? 'active' : ''}`}
          onClick={() => setCategory('shopping')}
        >
          购物
        </button>
        <button 
          className={`filter-btn ${category === 'entertainment' ? 'active' : ''}`}
          onClick={() => setCategory('entertainment')}
        >
          娱乐
        </button>
      </div>
      
      <div className="merchant-content">
        <MapContainer />
        
        <div className="merchant-list">
          {loading ? (
            <div className="loading">加载中...</div>
          ) : (
            filteredMerchants.map(merchant => (
              <div key={merchant._id} className="merchant-card">
                <div className="merchant-image">
                  <img src={merchant.images[0].url} alt={merchant.name} />
                </div>
                <div className="merchant-info">
                  <div className="merchant-header">
                    <h3>{merchant.name}</h3>
                    <div className="rating">{merchant.rating.average} ({merchant.rating.count})</div>
                  </div>
                  <p className="merchant-description">{merchant.description}</p>
                  <p className="merchant-address">📍 {merchant.location.address}</p>
                  
                  {merchant.specialties.length > 0 && (
                    <div className="specialties">
                      <h4>特色推荐：</h4>
                      <ul>
                        {merchant.specialties.slice(0, 2).map((item, index) => (
                          <li key={index}>{item.name} - ¥{item.price}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                  
                  {merchant.coupons.length > 0 && (
                    <div className="coupon">
                      <span className="coupon-code">{merchant.coupons[0].code}</span>
                      <span className="coupon-desc">{merchant.coupons[0].description}</span>
                    </div>
                  )}
                  
                  <div className="merchant-actions">
                    <button className="btn">导航</button>
                    <button className="btn btn-secondary">预约</button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default MerchantMap;