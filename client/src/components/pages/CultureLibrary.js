import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './CultureLibrary.css';

const CultureLibrary = () => {
  const [cultures, setCultures] = useState([]);
  const [loading, setLoading] = useState(true);
  const [category, setCategory] = useState('all');
  
  // 模拟数据，实际项目中从API获取
  const mockCultures = [
    {
      _id: '1',
      title: '红旗渠精神',
      category: 'redHistory',
      description: '红旗渠精神是中华民族精神的重要组成部分',
      content: '红旗渠，位于河南安阳林州市，是国家AAAAA级旅游景区，全国重点文物保护单位，被誉为"世界第八大奇迹"。是20世纪60年代林县（今林州市）人民在极其艰难的条件下，从太行山腰修建的引漳入林的工程，被人称之为"人工天河"。',
      images: [{ url: 'https://images.unsplash.com/photo-1549888834-3ec93abae049?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1740&q=80', caption: '红旗渠' }],
      tags: ['红色历史', '精神传承']
    },
    {
      _id: '2',
      title: '愚公移山传说',
      category: 'folkIntangible',
      description: '中国古代民间传说故事，体现了坚韧不拔的精神',
      content: '愚公移山是中国古代汉族寓言故事，选自《列子·汤问》，讲述了愚公不畏艰难，坚持不懈，挖山不止，最终感动天帝而将山挪走的故事。',
      images: [{ url: 'https://images.unsplash.com/photo-1470115636492-6d2b56f9146d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1740&q=80', caption: '太行山风光' }],
      tags: ['民间传说', '非遗文化']
    },
    {
      _id: '3',
      title: '太行山地质公园',
      category: 'geological',
      description: '展示了太行山独特的地质地貌特征',
      content: '太行山地质公园以断裂构造、地质剖面、古生物化石等为主要地质遗迹，展示了太行山地区地质历史的演化过程。',
      images: [{ url: 'https://images.unsplash.com/photo-1515705576963-95cad62945b6?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1740&q=80', caption: '太行山地质地貌' }],
      tags: ['地质遗迹', '自然景观']
    }
  ];
  
  useEffect(() => {
    // 实际项目中应该从API获取数据
    // const fetchCultures = async () => {
    //   try {
    //     const res = await axios.get('/api/culture');
    //     setCultures(res.data.data);
    //     setLoading(false);
    //   } catch (err) {
    //     console.error(err);
    //     setLoading(false);
    //   }
    // };
    // fetchCultures();
    
    // 使用模拟数据
    setCultures(mockCultures);
    setLoading(false);
  }, []);
  
  const filteredCultures = category === 'all' 
    ? cultures 
    : cultures.filter(item => item.category === category);
  
  return (
    <div className="culture-library">
      <h1>太行文化库</h1>
      
      <div className="filter-bar">
        <button 
          className={`filter-btn ${category === 'all' ? 'active' : ''}`}
          onClick={() => setCategory('all')}
        >
          全部
        </button>
        <button 
          className={`filter-btn ${category === 'geological' ? 'active' : ''}`}
          onClick={() => setCategory('geological')}
        >
          地质遗迹
        </button>
        <button 
          className={`filter-btn ${category === 'redHistory' ? 'active' : ''}`}
          onClick={() => setCategory('redHistory')}
        >
          红色历史
        </button>
        <button 
          className={`filter-btn ${category === 'folkIntangible' ? 'active' : ''}`}
          onClick={() => setCategory('folkIntangible')}
        >
          民俗非遗
        </button>
      </div>
      
      {loading ? (
        <div className="loading">加载中...</div>
      ) : (
        <div className="culture-grid">
          {filteredCultures.map(culture => (
            <div key={culture._id} className="culture-card">
              <div className="culture-image">
                <img src={culture.images[0].url} alt={culture.title} />
              </div>
              <div className="culture-content">
                <h3>{culture.title}</h3>
                <p className="culture-description">{culture.description}</p>
                <div className="culture-tags">
                  {culture.tags.map((tag, index) => (
                    <span key={index} className="tag">{tag}</span>
                  ))}
                </div>
                <button className="btn read-more">查看详情</button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default CultureLibrary;