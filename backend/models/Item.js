const mongoose = require('mongoose');

const itemSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Item title is required'],
      trim: true,
      maxlength: [120, 'Title cannot exceed 120 characters'],
    },
    description: {
      type: String,
      required: [true, 'Description is required'],
      trim: true,
      maxlength: [1000, 'Description cannot exceed 1000 characters'],
    },
    category: {
      type: String,
      required: [true, 'Category is required'],
      enum: ['Gift', 'Card', 'Hall'],
    },
    displayPrice: {
      type: String,
      required: [true, 'Display price is required'],
      trim: true,
    },
    actualPrice: {
      type: Number,
      required: [true, 'Actual price is required'],
      min: [0, 'Price cannot be negative'],
    },
    image: {
      url: { type: String, default: '' },
      publicId: { type: String, default: '' },
    },
    emoji: {
      type: String,
      default: '🎁',
    },
    tags: {
      featured: { type: Boolean, default: false },
      trending: { type: Boolean, default: false },
      newArrival: { type: Boolean, default: false },
    },
    analytics: {
      views: { type: Number, default: 0 },
      whatsappClicks: { type: Number, default: 0 },
    },
    isActive: {
      type: Boolean,
      default: true,
    },
    order: {
      type: Number,
      default: 0,
    },
  },
  {
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true },
  }
);

// Virtual: conversion rate
itemSchema.virtual('conversionRate').get(function () {
  const { views, whatsappClicks } = this.analytics;
  if (!views) return 0;
  return Math.round((whatsappClicks / views) * 100);
});

// Index for fast querying
itemSchema.index({ category: 1 });
itemSchema.index({ 'tags.featured': 1 });
itemSchema.index({ 'tags.trending': 1 });
itemSchema.index({ 'tags.newArrival': 1 });
itemSchema.index({ 'analytics.views': -1 });
itemSchema.index({ 'analytics.whatsappClicks': -1 });
itemSchema.index({ isActive: 1 });

module.exports = mongoose.model('Item', itemSchema);
