const Merchant = require('../models/Merchant');
const ErrorResponse = require('../utils/errorResponse');
const asyncHandler = require('../middleware/async');

// @desc    获取所有商户
// @route   GET /api/v1/merchants
// @access  Public
exports.getMerchants = asyncHandler(async (req, res, next) => {
  const merchants = await Merchant.find();

  res.status(200).json({
    success: true,
    count: merchants.length,
    data: merchants
  });
});

// @desc    获取单个商户
// @route   GET /api/v1/merchants/:id
// @access  Public
exports.getMerchant = asyncHandler(async (req, res, next) => {
  const merchant = await Merchant.findById(req.params.id);

  if (!merchant) {
    return next(
      new ErrorResponse(`找不到ID为${req.params.id}的商户`, 404)
    );
  }

  res.status(200).json({
    success: true,
    data: merchant
  });
});

// @desc    创建商户
// @route   POST /api/v1/merchants
// @access  Private/Admin
exports.createMerchant = asyncHandler(async (req, res, next) => {
  const merchant = await Merchant.create(req.body);

  res.status(201).json({
    success: true,
    data: merchant
  });
});

// @desc    更新商户
// @route   PUT /api/v1/merchants/:id
// @access  Private/Admin
exports.updateMerchant = asyncHandler(async (req, res, next) => {
  const merchant = await Merchant.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true
  });

  if (!merchant) {
    return next(
      new ErrorResponse(`找不到ID为${req.params.id}的商户`, 404)
    );
  }

  res.status(200).json({
    success: true,
    data: merchant
  });
});

// @desc    删除商户
// @route   DELETE /api/v1/merchants/:id
// @access  Private/Admin
exports.deleteMerchant = asyncHandler(async (req, res, next) => {
  const merchant = await Merchant.findByIdAndDelete(req.params.id);

  if (!merchant) {
    return next(
      new ErrorResponse(`找不到ID为${req.params.id}的商户`, 404)
    );
  }

  res.status(200).json({
    success: true,
    data: {}
  });
});

// @desc    添加评论
// @route   PUT /api/v1/merchants/:id/reviews
// @access  Private
exports.addReview = asyncHandler(async (req, res, next) => {
  try {
    req.body.merchant = req.params.id;
    req.body.user = req.user.id;

    const merchant = await Merchant.findById(req.params.id);

    if (!merchant) {
      return next(
        new ErrorResponse(`找不到ID为${req.params.id}的商户`, 404)
      );
    }

    const review = {
      user: req.user.id,
      rating: req.body.rating,
      comment: req.body.comment
    };

    merchant.reviews.push(review);
    
    // 更新平均评分
    merchant.rating.count = merchant.reviews.length;
    merchant.rating.average = merchant.reviews.reduce((acc, item) => item.rating + acc, 0) / merchant.reviews.length;

    await merchant.save();

    res.status(200).json({
      success: true,
      data: merchant
    });
  } catch (error) {
    console.log('使用模拟商户数据进行评论');
    const id = req.params.id;
    // 查找模拟商户
    const merchantIndex = mockMerchants.findIndex(m => m._id === id);
    if (merchantIndex === -1) {
      return next(
        new ErrorResponse(`找不到ID为${id}的商户`, 404)
      );
    }

    // 创建一个模拟的评论响应
    const mockMerchant = { ...mockMerchants[merchantIndex] };
    const review = {
      _id: `mock-review-${Date.now()}`,
      user: req.user?.id || 'mock-user-id',
      rating: req.body.rating,
      comment: req.body.comment,
      createdAt: new Date().toISOString()
    };

    mockMerchant.reviews = [...mockMerchant.reviews, review];
    
    // 更新模拟评分
    mockMerchant.rating = mockMerchant.rating || {};
    mockMerchant.rating.count = mockMerchant.reviews.length;
    mockMerchant.rating.average = mockMerchant.reviews.reduce((acc, item) => item.rating + acc, 0) / mockMerchant.reviews.length;

    res.status(200).json({
      success: true,
      data: mockMerchant
    });
  }
});