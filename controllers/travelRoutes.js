const TravelRoute = require('../models/TravelRoute');
const ErrorResponse = require('../utils/errorResponse');
const asyncHandler = require('../middleware/async');
const { mockRoutes } = require('../utils/mockData');

// @desc    获取所有旅游路线
// @route   GET /api/v1/routes
// @access  Public
exports.getRoutes = asyncHandler(async (req, res, next) => {
  try {
    const routes = await TravelRoute.find();
    res.status(200).json({
      success: true,
      count: routes.length,
      data: routes
    });
  } catch (error) {
    console.log('使用模拟旅游路线数据');
    res.status(200).json({
      success: true,
      count: mockRoutes.length,
      data: mockRoutes
    });
  }
});

// @desc    获取单个旅游路线
// @route   GET /api/v1/routes/:id
// @access  Public
exports.getRoute = asyncHandler(async (req, res, next) => {
  try {
    const route = await TravelRoute.findById(req.params.id);
    if (!route) {
      throw new Error('Route not found');
    }
    res.status(200).json({
      success: true,
      data: route
    });
  } catch (error) {
    console.log('使用模拟旅游路线数据');
    const route = mockRoutes.find(r => r._id === req.params.id);
    if (!route) {
      return next(
        new ErrorResponse(`找不到ID为${req.params.id}的旅游路线`, 404)
      );
    }
    res.status(200).json({
      success: true,
      data: route
    });
  }
});

// @desc    创建旅游路线
// @route   POST /api/v1/routes
// @access  Private/Admin
exports.createRoute = asyncHandler(async (req, res, next) => {
  try {
    const route = await TravelRoute.create(req.body);
    res.status(201).json({
      success: true,
      data: route
    });
  } catch (error) {
    return next(
      new ErrorResponse('数据库连接失败，无法创建旅游路线', 500)
    );
  }
});

// @desc    更新旅游路线
// @route   PUT /api/v1/routes/:id
// @access  Private/Admin
exports.updateRoute = asyncHandler(async (req, res, next) => {
  try {
    const route = await TravelRoute.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true
    });

    if (!route) {
      return next(
        new ErrorResponse(`找不到ID为${req.params.id}的旅游路线`, 404)
      );
    }

    res.status(200).json({
      success: true,
      data: route
    });
  } catch (error) {
    return next(
      new ErrorResponse('数据库连接失败，无法更新旅游路线', 500)
    );
  }
});

// @desc    删除旅游路线
// @route   DELETE /api/v1/routes/:id
// @access  Private/Admin
exports.deleteRoute = asyncHandler(async (req, res, next) => {
  try {
    const route = await TravelRoute.findByIdAndDelete(req.params.id);

    if (!route) {
      return next(
        new ErrorResponse(`找不到ID为${req.params.id}的旅游路线`, 404)
      );
    }

    res.status(200).json({
      success: true,
      data: {}
    });
  } catch (error) {
    return next(
      new ErrorResponse('数据库连接失败，无法删除旅游路线', 500)
    );
  }
});

// @desc    推荐旅游路线
// @route   POST /api/v1/routes/recommend
// @access  Private
exports.recommendRoutes = asyncHandler(async (req, res, next) => {
  const { preferences, duration, difficulty } = req.body;
  
  try {
    // 根据用户偏好、时长和难度推荐路线
    let query = {};
    
    if (preferences && preferences.length > 0) {
      query.tags = { $in: preferences };
    }
    
    if (duration) {
      query['duration.days'] = { $lte: duration };
    }
    
    if (difficulty) {
      query.difficulty = difficulty;
    }
    
    const routes = await TravelRoute.find(query);
    
    // 简单的推荐算法：根据匹配的标签数量排序
    const recommendedRoutes = routes.map(route => {
      let matchScore = 0;
      
      if (preferences && preferences.length > 0) {
        matchScore = route.tags.filter(tag => preferences.includes(tag)).length;
      }
      
      return {
        ...route.toObject(),
        matchScore
      };
    }).sort((a, b) => b.matchScore - a.matchScore);
    
    res.status(200).json({
      success: true,
      count: recommendedRoutes.length,
      data: recommendedRoutes
    });
  } catch (error) {
    console.log('使用模拟旅游路线数据进行推荐');
    
    // 使用模拟数据进行推荐
    let filteredRoutes = [...mockRoutes];
    
    if (preferences && preferences.length > 0) {
      filteredRoutes = filteredRoutes.filter(route => 
        route.tags.some(tag => preferences.includes(tag))
      );
    }
    
    if (duration) {
      filteredRoutes = filteredRoutes.filter(route => route.duration.days <= duration);
    }
    
    if (difficulty) {
      filteredRoutes = filteredRoutes.filter(route => route.difficulty === difficulty);
    }
    
    // 简单的推荐算法：根据匹配的标签数量排序
    const recommendedRoutes = filteredRoutes.map(route => {
      let matchScore = 0;
      
      if (preferences && preferences.length > 0) {
        matchScore = route.tags.filter(tag => preferences.includes(tag)).length;
      }
      
      return {
        ...route,
        matchScore
      };
    }).sort((a, b) => b.matchScore - a.matchScore);
    
    res.status(200).json({
      success: true,
      count: recommendedRoutes.length,
      data: recommendedRoutes
    });
  }
});