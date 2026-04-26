const Item = require('../models/Item');
const { uploadToCloudinary, deleteFromCloudinary } = require('../middleware/upload');

// ─── PUBLIC ROUTES ────────────────────────────────────────────────────────────

// @route  GET /api/items
// @access Public
const getItems = async (req, res, next) => {
  try {
    const { category, tag, sort, limit, page: pageNum } = req.query;

    const filter = { isActive: true };

    if (category && ['Gift', 'Card', 'Hall'].includes(category)) {
      filter.category = category;
    }

    if (tag === 'featured') filter['tags.featured'] = true;
    if (tag === 'trending') filter['tags.trending'] = true;
    if (tag === 'new') filter['tags.newArrival'] = true;

    // Sorting
    let sortObj = { order: 1, createdAt: -1 };
    if (sort === 'views') sortObj = { 'analytics.views': -1 };
    if (sort === 'clicks') sortObj = { 'analytics.whatsappClicks': -1 };
    if (sort === 'price_asc') sortObj = { actualPrice: 1 };
    if (sort === 'price_desc') sortObj = { actualPrice: -1 };
    if (sort === 'newest') sortObj = { createdAt: -1 };

    // Pagination
    const pageSize = parseInt(limit) || 20;
    const currentPage = parseInt(pageNum) || 1;
    const skip = (currentPage - 1) * pageSize;

    const [items, total] = await Promise.all([
      Item.find(filter)
        .sort(sortObj)
        .skip(skip)
        .limit(pageSize)
        .select('-actualPrice -__v'),
      Item.countDocuments(filter),
    ]);

    res.status(200).json({
      success: true,
      count: items.length,
      total,
      pages: Math.ceil(total / pageSize),
      currentPage,
      data: items,
    });
  } catch (error) {
    next(error);
  }
};

// @route  GET /api/items/featured
// @access Public
const getFeatured = async (req, res, next) => {
  try {
    const items = await Item.find({ isActive: true, 'tags.featured': true })
      .sort({ order: 1 })
      .limit(6)
      .select('-actualPrice -__v');
    res.status(200).json({ success: true, data: items });
  } catch (error) {
    next(error);
  }
};

// @route  GET /api/items/trending
// @access Public
const getTrending = async (req, res, next) => {
  try {
    const items = await Item.find({
      isActive: true,
      $or: [{ 'tags.trending': true }, { 'analytics.views': { $gt: 100 } }],
    })
      .sort({ 'analytics.views': -1 })
      .limit(4)
      .select('-actualPrice -__v');
    res.status(200).json({ success: true, data: items });
  } catch (error) {
    next(error);
  }
};

// @route  GET /api/items/new-arrivals
// @access Public
const getNewArrivals = async (req, res, next) => {
  try {
    const items = await Item.find({ isActive: true, 'tags.newArrival': true })
      .sort({ createdAt: -1 })
      .limit(6)
      .select('-actualPrice -__v');
    res.status(200).json({ success: true, data: items });
  } catch (error) {
    next(error);
  }
};

// @route  GET /api/items/:id
// @access Public
const getItem = async (req, res, next) => {
  try {
    const item = await Item.findOne({ _id: req.params.id, isActive: true }).select(
      '-actualPrice -__v'
    );
    if (!item) {
      return res.status(404).json({ success: false, message: 'Item not found' });
    }
    res.status(200).json({ success: true, data: item });
  } catch (error) {
    next(error);
  }
};

// @route  GET /api/items/:id/similar
// @access Public
const getSimilarItems = async (req, res, next) => {
  try {
    const item = await Item.findById(req.params.id);
    if (!item) return res.status(404).json({ success: false, message: 'Item not found' });

    const priceRange = item.actualPrice * 0.5;

    const similar = await Item.find({
      _id: { $ne: item._id },
      isActive: true,
      $or: [
        { category: item.category },
        {
          actualPrice: {
            $gte: item.actualPrice - priceRange,
            $lte: item.actualPrice + priceRange,
          },
        },
      ],
    })
      .sort({ 'analytics.views': -1 })
      .limit(4)
      .select('-actualPrice -__v');

    res.status(200).json({ success: true, data: similar });
  } catch (error) {
    next(error);
  }
};

// @route  PATCH /api/items/:id/view
// @access Public
const trackView = async (req, res, next) => {
  try {
    await Item.findByIdAndUpdate(req.params.id, {
      $inc: { 'analytics.views': 1 },
    });
    res.status(200).json({ success: true });
  } catch (error) {
    next(error);
  }
};

// @route  PATCH /api/items/:id/whatsapp-click
// @access Public
const trackWhatsappClick = async (req, res, next) => {
  try {
    await Item.findByIdAndUpdate(req.params.id, {
      $inc: { 'analytics.whatsappClicks': 1 },
    });
    res.status(200).json({ success: true });
  } catch (error) {
    next(error);
  }
};

// ─── ADMIN ROUTES ─────────────────────────────────────────────────────────────

// @route  GET /api/admin/items
// @access Private
const adminGetItems = async (req, res, next) => {
  try {
    const { category, search } = req.query;
    const filter = {};

    if (category) filter.category = category;
    if (search) {
      filter.$or = [
        { title: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } },
      ];
    }

    const items = await Item.find(filter).sort({ createdAt: -1 });
    res.status(200).json({ success: true, count: items.length, data: items });
  } catch (error) {
    next(error);
  }
};

// @route  POST /api/admin/items
// @access Private
const createItem = async (req, res, next) => {
  try {
    const {
      title, description, category, displayPrice,
      actualPrice, emoji, featured, trending, newArrival, order,
    } = req.body;

    let imageData = { url: '', publicId: '' };
    if (req.file) {
      const result = await uploadToCloudinary(req.file.buffer, 'shagun/items');
      imageData = { url: result.secure_url, publicId: result.public_id };
    }

    const item = await Item.create({
      title,
      description,
      category,
      displayPrice,
      actualPrice: parseFloat(actualPrice),
      emoji: emoji || '🎁',
      image: imageData,
      tags: {
        featured: featured === 'true' || featured === true,
        trending: trending === 'true' || trending === true,
        newArrival: newArrival === 'true' || newArrival === true,
      },
      order: parseInt(order) || 0,
    });

    res.status(201).json({ success: true, data: item });
  } catch (error) {
    next(error);
  }
};

// @route  PUT /api/admin/items/:id
// @access Private
const updateItem = async (req, res, next) => {
  try {
    const item = await Item.findById(req.params.id);
    if (!item) return res.status(404).json({ success: false, message: 'Item not found' });

    const {
      title, description, category, displayPrice,
      actualPrice, emoji, featured, trending, newArrival,
      isActive, order,
    } = req.body;

    // Handle new image upload
    if (req.file) {
      await deleteFromCloudinary(item.image?.publicId);
      const result = await uploadToCloudinary(req.file.buffer, 'shagun/items');
      item.image = { url: result.secure_url, publicId: result.public_id };
    }

    if (title !== undefined) item.title = title;
    if (description !== undefined) item.description = description;
    if (category !== undefined) item.category = category;
    if (displayPrice !== undefined) item.displayPrice = displayPrice;
    if (actualPrice !== undefined) item.actualPrice = parseFloat(actualPrice);
    if (emoji !== undefined) item.emoji = emoji;
    if (isActive !== undefined) item.isActive = isActive === 'true' || isActive === true;
    if (order !== undefined) item.order = parseInt(order);

    item.tags = {
      featured: featured === 'true' || featured === true,
      trending: trending === 'true' || trending === true,
      newArrival: newArrival === 'true' || newArrival === true,
    };

    await item.save();
    res.status(200).json({ success: true, data: item });
  } catch (error) {
    next(error);
  }
};

// @route  DELETE /api/admin/items/:id
// @access Private
const deleteItem = async (req, res, next) => {
  try {
    const item = await Item.findById(req.params.id);
    if (!item) return res.status(404).json({ success: false, message: 'Item not found' });

    await deleteFromCloudinary(item.image?.publicId);
    await item.deleteOne();

    res.status(200).json({ success: true, message: 'Item deleted' });
  } catch (error) {
    next(error);
  }
};

// @route  GET /api/admin/analytics
// @access Private
const getAnalytics = async (req, res, next) => {
  try {
    const [
      totalItems,
      activeItems,
      totals,
      topViewed,
      topClicked,
      categoryStats,
      tagStats,
    ] = await Promise.all([
      Item.countDocuments(),
      Item.countDocuments({ isActive: true }),
      Item.aggregate([
        {
          $group: {
            _id: null,
            totalViews: { $sum: '$analytics.views' },
            totalClicks: { $sum: '$analytics.whatsappClicks' },
          },
        },
      ]),
      Item.find().sort({ 'analytics.views': -1 }).limit(5).select('title category analytics emoji'),
      Item.find().sort({ 'analytics.whatsappClicks': -1 }).limit(5).select('title category analytics emoji'),
      Item.aggregate([
        {
          $group: {
            _id: '$category',
            count: { $sum: 1 },
            totalViews: { $sum: '$analytics.views' },
            totalClicks: { $sum: '$analytics.whatsappClicks' },
          },
        },
      ]),
      Item.aggregate([
        {
          $group: {
            _id: null,
            featured: { $sum: { $cond: ['$tags.featured', 1, 0] } },
            trending: { $sum: { $cond: ['$tags.trending', 1, 0] } },
            newArrivals: { $sum: { $cond: ['$tags.newArrival', 1, 0] } },
          },
        },
      ]),
    ]);

    const { totalViews = 0, totalClicks = 0 } = totals[0] || {};
    const conversionRate = totalViews > 0 ? Math.round((totalClicks / totalViews) * 100) : 0;

    res.status(200).json({
      success: true,
      data: {
        overview: {
          totalItems,
          activeItems,
          totalViews,
          totalClicks,
          conversionRate,
        },
        topViewed,
        topClicked,
        categoryStats,
        tagStats: tagStats[0] || { featured: 0, trending: 0, newArrivals: 0 },
      },
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getItems,
  getFeatured,
  getTrending,
  getNewArrivals,
  getItem,
  getSimilarItems,
  trackView,
  trackWhatsappClick,
  adminGetItems,
  createItem,
  updateItem,
  deleteItem,
  getAnalytics,
};
