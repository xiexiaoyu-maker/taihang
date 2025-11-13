import React, { useState } from 'react';
import axios from 'axios';
import { useHistory } from 'react-router-dom';
import './Login.css';

const Login = () => {
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const history = useHistory();
  
  const { email, password } = formData;
  
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setError(''); // 清除之前的错误信息
  };
  
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    
    try {
      // 实际项目中调用API进行登录
      // const res = await axios.post('/api/auth/login', formData);
      // localStorage.setItem('token', res.data.token);
      // history.push('/');
      
      // 模拟登录成功
      localStorage.setItem('token', 'mock-token');
      history.push('/');
    } catch (err) {
      setError(err.response?.data?.message || '登录失败，请检查您的邮箱和密码');
      setLoading(false);
    }
  };
  
  return (
    <div className="login">
      <div className="login-container">
        <h1>登录</h1>
        <p className="login-subtitle">欢迎回到太行山大峡谷旅游平台</p>
        
        {error && <div className="error-message">{error}</div>}
        
        <form onSubmit={handleSubmit} className="login-form">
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
          
          <div className="form-actions">
            <div className="remember-me">
              <input type="checkbox" id="remember" />
              <label htmlFor="remember">记住我</label>
            </div>
            <a href="#" className="forgot-password">忘记密码？</a>
          </div>
          
          <button type="submit" className="login-btn" disabled={loading}>
            {loading ? '登录中...' : '登录'}
          </button>
        </form>
        
        <div className="register-link">
          <p>还没有账号？ <a href="/register">立即注册</a></p>
        </div>
      </div>
    </div>
  );
};

export default Login;