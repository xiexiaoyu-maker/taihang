import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './Checkpoint.css';

const Checkpoint = () => {
  const [checkpoints, setCheckpoints] = useState([]);
  const [userCheckins, setUserCheckins] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedCheckpoint, setSelectedCheckpoint] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  
  // 模拟数据
  const mockCheckpoints = [
    {
      _id: '1',
      name: '红豆峡瀑布',
      description: '红豆峡景区内的标志性瀑布，落差达80米',
      location: {
        coordinates: [113.6312, 34.7518],
        address: '山西省长治市壶关县太行山大峡谷红豆峡景区'
      },
      images: [{ url: 'https://images.unsplash.com/photo-1526772662000-3f88f10405ff?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1740&q=80', caption: '红豆峡瀑布' }],
      tags: ['瀑布', '自然景观', '热门打卡点'],
      difficulty: '中等',
      averageTime: '30分钟',
      checkinCount: 1562
    },
    {
      _id: '2',
      name: '八泉峡玻璃桥',
      description: '太行山大峡谷的高空玻璃桥，俯瞰峡谷美景',
      location: {
        coordinates: [113.5896, 35.7545],
        address: '山西省长治市壶关县太行山大峡谷八泉峡景区'
      },
      images: [{ url: 'https://images.unsplash.com/photo-1587433428770-f9c244292092?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1740&q=80', caption: '八泉峡玻璃桥' }],
      tags: ['玻璃桥', '高空', '惊险刺激'],
      difficulty: '简单',
      averageTime: '20分钟',
      checkinCount: 2341
    },
    {
      _id: '3',
      name: '王莽岭日出',
      description: '王莽岭是观赏太行日出的绝佳地点',
      location: {
        coordinates: [113.6735, 35.7631],
        address: '山西省晋城市陵川县古郊乡王莽岭景区'
      },
      images: [{ url: 'https://images.unsplash.com/photo-1485160497022-3e09382fb310?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1740&q=80', caption: '王莽岭日出' }],
      tags: ['日出', '观景台', '摄影胜地'],
      difficulty: '困难',
      averageTime: '1小时',
      checkinCount: 987
    }
  ];
  
  const mockUserCheckins = [
    {
      _id: 'c1',
      checkpoint: mockCheckpoints[0],
      checkinDate: '2023-05-15T10:30:00',
      photo: 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1740&q=80',
      caption: '美丽的红豆峡瀑布，值得一游！',
      likes: 24
    },
    {
      _id: 'c2',
      checkpoint: mockCheckpoints[1],
      checkinDate: '2023-05-14T14:45:00',
      photo: 'https://images.unsplash.com/photo-1587433428770-f9c244292092?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1740&q=80',
      caption: '玻璃桥太刺激了，风景也很美！',
      likes: 36
    }
  ];
  
  useEffect(() => {
    // 实际项目中从API获取数据
    // const fetchCheckpoints = async () => {
    //   try {
    //     const res = await axios.get('/api/checkpoints');
    //     setCheckpoints(res.data.data);
    //     setLoading(false);
    //   } catch (err) {
    //     console.error(err);
    //     setLoading(false);
    //   }
    // };
    // fetchCheckpoints();
    
    // 模拟用户登录状态
    setIsAuthenticated(true);
    
    // 使用模拟数据
    setCheckpoints(mockCheckpoints);
    setUserCheckins(mockUserCheckins);
    setLoading(false);
  }, []);
  
  const handleCheckin = (checkpoint) => {
    setSelectedCheckpoint(checkpoint);
    // 实际项目中应该调用API进行打卡
    console.log('打卡:', checkpoint.name);
  };
  
  const handleUploadPhoto = (e) => {
    // 实际项目中应该处理图片上传
    console.log('上传图片:', e.target.files[0]);
  };
  
  return (
    <div className="checkpoint">
      <h1>云端打卡站</h1>
      
      <div className="checkpoint-container">
        <div className="checkpoint-map">
          <div className="map-placeholder">
            <h3>打卡点地图</h3>
            <p>这里将显示地图界面，整合地图API后可查看所有打卡点位置</p>
          </div>
        </div>
        
        <div className="checkpoint-list">
          <h2>热门打卡点</h2>
          {loading ? (
            <div className="loading">加载中...</div>
          ) : (
            checkpoints.map(checkpoint => (
              <div key={checkpoint._id} className="checkpoint-card">
                <div className="checkpoint-image">
                  <img src={checkpoint.images[0].url} alt={checkpoint.name} />
                  <div className="checkin-badge">{checkpoint.checkinCount}人已打卡</div>
                </div>
                <div className="checkpoint-info">
                  <div className="checkpoint-header">
                    <h3>{checkpoint.name}</h3>
                    <div className="difficulty">难度: {checkpoint.difficulty}</div>
                  </div>
                  <p className="checkpoint-description">{checkpoint.description}</p>
                  <p className="checkpoint-time">预计游玩: {checkpoint.averageTime}</p>
                  
                  <div className="checkpoint-tags">
                    {checkpoint.tags.map((tag, index) => (
                      <span key={index} className="tag">{tag}</span>
                    ))}
                  </div>
                  
                  <button 
                    className="checkin-btn"
                    onClick={() => handleCheckin(checkpoint)}
                  >
                    立即打卡
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
      
      {isAuthenticated && (
        <div className="user-checkins">
          <h2>我的打卡记录</h2>
          {userCheckins.length > 0 ? (
            <div className="checkin-grid">
              {userCheckins.map(checkin => (
                <div key={checkin._id} className="checkin-item">
                  <div className="checkin-photo">
                    <img src={checkin.photo} alt={checkin.checkpoint.name} />
                  </div>
                  <div className="checkin-details">
                    <h4>{checkin.checkpoint.name}</h4>
                    <p className="checkin-date">
                      {new Date(checkin.checkinDate).toLocaleString('zh-CN')}
                    </p>
                    <p className="checkin-caption">{checkin.caption}</p>
                    <div className="checkin-likes">❤️ {checkin.likes}</div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="no-checkins">
              <p>您还没有打卡记录，快去打卡吧！</p>
            </div>
          )}
        </div>
      )}
      
      {/* 打卡弹窗，实际项目中使用模态框组件 */}
      {selectedCheckpoint && (
        <div className="checkin-modal">
          <div className="modal-content">
            <h3>打卡 {selectedCheckpoint.name}</h3>
            <div className="modal-body">
              <div className="checkpoint-preview">
                <img src={selectedCheckpoint.images[0].url} alt={selectedCheckpoint.name} />
              </div>
              
              <div className="checkin-form">
                <div className="form-group">
                  <label htmlFor="checkin-photo">上传打卡照片：</label>
                  <input 
                    type="file" 
                    id="checkin-photo" 
                    onChange={handleUploadPhoto}
                    accept="image/*"
                  />
                </div>
                
                <div className="form-group">
                  <label htmlFor="checkin-caption">添加描述：</label>
                  <textarea 
                    id="checkin-caption" 
                    rows="3"
                    placeholder="分享您的感受..."
                  ></textarea>
                </div>
                
                <div className="modal-actions">
                  <button className="btn cancel-btn" onClick={() => setSelectedCheckpoint(null)}>
                    取消
                  </button>
                  <button className="btn confirm-btn">确认打卡</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Checkpoint;