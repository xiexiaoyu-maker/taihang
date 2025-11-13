const mongoose = require('mongoose');
const dotenv = require('dotenv');

dotenv.config();

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGO_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });

    console.log(`MongoDB 连接成功: ${conn.connection.host}`);
  } catch (error) {
    console.error(`警告: MongoDB连接失败: ${error.message}`);
    console.error('服务器将在没有数据库连接的情况下运行，使用模拟数据');
    // 不退出进程，继续运行服务器
  }
};

module.exports = connectDB;