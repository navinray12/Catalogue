const express = require('express');
const router = express.Router();
const {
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
} = require('../controllers/itemController');
const { protect } = require('../middleware/auth');
const { upload } = require('../middleware/upload');

// ── Public ──────────────────────────────────────────────
router.get('/', getItems);
router.get('/featured', getFeatured);
router.get('/trending', getTrending);
router.get('/new-arrivals', getNewArrivals);
router.get('/:id', getItem);
router.get('/:id/similar', getSimilarItems);
router.patch('/:id/view', trackView);
router.patch('/:id/whatsapp-click', trackWhatsappClick);

// ── Admin ────────────────────────────────────────────────
router.get('/admin/all', protect, adminGetItems);
router.get('/admin/analytics', protect, getAnalytics);
router.post('/admin/create', protect, upload.single('image'), createItem);
router.put('/admin/:id', protect, upload.single('image'), updateItem);
router.delete('/admin/:id', protect, deleteItem);

module.exports = router;
