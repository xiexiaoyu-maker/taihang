const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const connectDB = require('./config/db');

// 加载环境变量
dotenv.config();

// 连接数据库
connectDB();

const app = express();

// 中间件
app.use(cors());
app.use(express.json({ extended: false }));

// 测试路由
app.get('/', (req, res) => {
  res.json({ msg: '欢迎来到太行山文化旅游智慧攻略网站API' });
});

// 定义路由
app.use('/api/users', require('./routes/users'));
app.use('/api/auth', require('./routes/auth'));
app.use('/api/culture', require('./routes/culture'));
app.use('/api/merchants', require('./routes/merchants'));
app.use('/api/routes', require('./routes/travelRoutes'));
app.use('/api/checkpoints', require('./routes/checkpoints'));

// 错误处理中间件
const errorHandler = require('./middleware/error');
app.use(errorHandler);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`服务器运行在端口 ${PORT}`);
});

module.exports = app;