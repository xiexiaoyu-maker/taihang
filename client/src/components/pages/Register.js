import React, { useState } from 'react';
import axios from 'axios';
import { useHistory } from 'react-router-dom';
import './Register.css';

const Register = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    password2: ''
  });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);
  const history = useHistory();
  
  const { name, email, password, password2 } = formData;
  
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setError(''); // 清除之前的错误信息
    setSuccess(''); // 清除之前的成功信息
  };
  
  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (password !== password2) {
      return setError('两次输入的密码不一致');
    }
    
    setLoading(true);
    setError('');
    setSuccess('');
    
    try {
      // 实际项目中调用API进行注册
      // const res = await axios.post('/api/auth/register', formData);
      // setSuccess('注册成功！正在跳转到登录页面...');
      // setTimeout(() => {
      //   history.push('/login');
      // }, 2000);
      
      // 模拟注册成功
      setSuccess('注册成功！正在跳转到登录页面...');
      setTimeout(() => {
        history.push('/login');
      }, 2000);
    } catch (err) {
      setError(err.response?.data?.message || '注册失败，请稍后重试');
      setLoading(false);
    }
  };
  
  return (
    <div className="register">
      <div className="register-container">
        <h1>注册</h1>
        <p className="register-subtitle">创建您的太行山大峡谷旅游平台账号</p>
        
        {error && <div className="error-message">{error}</div>}
        {success && <div className="success-message">{success}</div>}
        
        <form onSubmit={handleSubmit} className="register-form">
          <div className="form-group">
            <label htmlFor="name">姓名</label>
            <input 
              type="text" 
              id="name" 
              name="name" 
              value={name}
              onChange={handleChange}
              required
              placeholder="请输入您的姓名"
            />
          </div>
          
          <div className="form-group">
            <label htmlFor="email">邮箱</label>
            <input 
              type="email" 
              id="email" 
              name="email" 
              value={email}
              onChange={handleChange}
              required
              placeholder="请输入您的邮箱"
            />
          </div>
          
          <div className="form-group">
            <label htmlFor="password">密码</label>
            <input 
              type="password" 
              id="password" 
              name="password" 
              value={password}
              onChange={handleChange}
              required
              placeholder="请输入您的密码"
              minLength="6"
            />
          </div>
          
          <div className="form-group">
            <label htmlFor="password2">确认密码</label>
            <input 
              type="password" 
              id="password2" 
              name="password2" 
              value={password2}
              onChange={handleChange}
              required
              placeholder="请再次输入您的密码"
              minLength="6"
            />
          </div>
          
          <button type="submit" className="register-btn" disabled={loading}>
            {loading ? '注册中...' : '注册'}
          </button>
        </form>
        
        <div className="login-link">
          <p>已经有账号？ <a href="/login">立即登录</a></p>
        </div>
      </div>
    </div>
  );
};

export default Register;