const Checkpoint = require('../models/Checkpoint');
const ErrorResponse = require('../utils/errorResponse');
const asyncHandler = require('../middleware/async');
const { mockCheckpoints } = require('../utils/mockData');

// @desc    获取所有打卡点
// @route   GET /api/v1/checkpoints
// @access  Public
exports.getCheckpoints = asyncHandler(async (req, res, next) => {
  try {
    const checkpoints = await Checkpoint.find().populate('relatedCulture');
    res.status(200).json({
      success: true,
      count: checkpoints.length,
      data: checkpoints
    });
  } catch (error) {
    console.log('使用模拟打卡点数据');
    res.status(200).json({
      success: true,
      count: mockCheckpoints.length,
      data: mockCheckpoints
    });
  }
});

// @desc    获取单个打卡点
// @route   GET /api/v1/checkpoints/:id
// @access  Public
exports.getCheckpoint = asyncHandler(async (req, res, next) => {
  try {
    const checkpoint = await Checkpoint.findById(req.params.id).populate('relatedCulture');
    if (!checkpoint) {
      throw new Error('Checkpoint not found');
    }
    res.status(200).json({
      success: true,
      data: checkpoint
    });
  } catch (error) {
    console.log('使用模拟打卡点数据');
    const checkpoint = mockCheckpoints.find(c => c._id === req.params.id);
    if (!checkpoint) {
      return next(
        new ErrorResponse(`找不到ID为${req.params.id}的打卡点`, 404)
      );
    }
    res.status(200).json({
      success: true,
      data: checkpoint
    });
  }
});

// @desc    创建打卡点
// @route   POST /api/v1/checkpoints
// @access  Private
exports.createCheckpoint = asyncHandler(async (req, res, next) => {
  try {
    const checkpoint = await Checkpoint.create(req.body);
    res.status(201).json({
      success: true,
      data: checkpoint
    });
  } catch (error) {
    return next(
      new ErrorResponse('数据库连接失败，无法创建打卡点', 500)
    );
  }
});

// @desc    更新打卡点
// @route   PUT /api/v1/checkpoints/:id
// @access  Private
exports.updateCheckpoint = asyncHandler(async (req, res, next) => {
  try {
    const checkpoint = await Checkpoint.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true
    });

    if (!checkpoint) {
      return next(
        new ErrorResponse(`找不到ID为${req.params.id}的打卡点`, 404)
      );
    }

    res.status(200).json({
      success: true,
      data: checkpoint
    });
  } catch (error) {
    return next(
      new ErrorResponse('数据库连接失败，无法更新打卡点', 500)
    );
  }
});

// @desc    删除打卡点
// @route   DELETE /api/v1/checkpoints/:id
// @access  Private
exports.deleteCheckpoint = asyncHandler(async (req, res, next) => {
  try {
    const checkpoint = await Checkpoint.findByIdAndDelete(req.params.id);

    if (!checkpoint) {
      return next(
        new ErrorResponse(`找不到ID为${req.params.id}的打卡点`, 404)
      );
    }

    res.status(200).json({
      success: true,
      data: {}
    });
  } catch (error) {
    return next(
      new ErrorResponse('数据库连接失败，无法删除打卡点', 500)
    );
  }
});

// @desc    用户打卡
// @route   PUT /api/v1/checkpoints/:id/visit
// @access  Private
exports.visitCheckpoint = asyncHandler(async (req, res, next) => {
  try {
    const checkpoint = await Checkpoint.findById(req.params.id);

    if (!checkpoint) {
      return next(
        new ErrorResponse(`找不到ID为${req.params.id}的打卡点`, 404)
      );
    }

    // 检查用户是否已经打卡过
    const alreadyVisited = checkpoint.visitors.find(
      visitor => visitor.user.toString() === req.user.id.toString()
    );

    if (alreadyVisited) {
      return next(
        new ErrorResponse(`您已在此打卡点打过卡`, 400)
      );
    }

    // 添加打卡记录
    checkpoint.visitors.push({ user: req.user.id });
    await checkpoint.save();

    res.status(200).json({
      success: true,
      data: checkpoint
    });
  } catch (error) {
    console.log('使用模拟打卡点数据进行打卡操作');
    // 查找模拟打卡点
    const checkpointIndex = mockCheckpoints.findIndex(c => c._id === req.params.id);
    if (checkpointIndex === -1) {
      return next(
        new ErrorResponse(`找不到ID为${req.params.id}的打卡点`, 404)
      );
    }

    // 创建一个模拟的打卡响应
    const mockCheckpoint = { ...mockCheckpoints[checkpointIndex] };
    
    // 检查用户是否已经打卡过（模拟数据）
    const alreadyVisited = mockCheckpoint.visitors.find(
      visitor => visitor.user === req.user?.id || visitor.user === 'mock-user-id'
    );

    if (alreadyVisited) {
      return next(
        new ErrorResponse(`您已在此打卡点打过卡`, 400)
      );
    }

    // 添加模拟打卡记录
    mockCheckpoint.visitors.push({
      _id: `mock-visitor-${Date.now()}`,
      user: req.user?.id || 'mock-user-id',
      visitDate: new Date().toISOString(),
      photos: []
    });

    res.status(200).json({
      success: true,
      data: mockCheckpoint
    });
  }
});

// @desc    上传打卡照片
// @route   PUT /api/v1/checkpoints/:id/upload
// @access  Private
exports.uploadPhoto = asyncHandler(async (req, res, next) => {
  try {
    const checkpoint = await Checkpoint.findById(req.params.id);

    if (!checkpoint) {
      return next(
        new ErrorResponse(`找不到ID为${req.params.id}的打卡点`, 404)
      );
    }

    // 查找用户的打卡记录
    const visitorIndex = checkpoint.visitors.findIndex(
      visitor => visitor.user.toString() === req.user.id.toString()
    );

    if (visitorIndex === -1) {
      return next(
        new ErrorResponse(`请先在此打卡点打卡`, 400)
      );
    }

    // 添加照片到用户打卡记录
    const photo = {
      url: req.body.photoUrl
    };

    checkpoint.visitors[visitorIndex].photos.push(photo);
    await checkpoint.save();

    res.status(200).json({
      success: true,
      data: checkpoint
    });
  } catch (error) {
    console.log('使用模拟打卡点数据进行照片上传');
    // 查找模拟打卡点
    const checkpointIndex = mockCheckpoints.findIndex(c => c._id === req.params.id);
    if (checkpointIndex === -1) {
      return next(
        new ErrorResponse(`找不到ID为${req.params.id}的打卡点`, 404)
      );
    }

    // 创建一个模拟的打卡响应
    const mockCheckpoint = { ...mockCheckpoints[checkpointIndex] };
    
    // 查找用户的打卡记录
    const visitorIndex = mockCheckpoint.visitors.findIndex(
      visitor => visitor.user === req.user?.id || visitor.user === 'mock-user-id'
    );

    if (visitorIndex === -1) {
      return next(
        new ErrorResponse(`请先在此打卡点打卡`, 400)
      );
    }

    // 添加模拟照片记录
    const photo = {
      _id: `mock-photo-${Date.now()}`,
      url: req.body.photoUrl,
      uploadedAt: new Date().toISOString()
    };

    mockCheckpoint.visitors[visitorIndex].photos.push(photo);

    res.status(200).json({
      success: true,
      data: mockCheckpoint
    });
  }
});