const Item = require('../models/Item');
const ErrorResponse = require('../utils/errorResponse'); // We'll create this simple helper or use standard Error
const logger = require('../utils/logger');

// @desc    Get all items
// @route   GET /api/v1/items
// @access  Public
exports.getItems = async (req, res, next) => {
    try {
        const items = await Item.find();

        res.status(200).json({
            success: true,
            count: items.length,
            data: items
        });
    } catch (err) {
        next(err);
    }
};

// @desc    Get single item
// @route   GET /api/v1/items/:id
// @access  Public
exports.getItem = async (req, res, next) => {
    try {
        const item = await Item.findById(req.params.id);

        if (!item) {
            return next(new ErrorResponse(`Item not found with id of ${req.params.id}`, 404));
        }

        res.status(200).json({
            success: true,
            data: item
        });
    } catch (err) {
        next(err);
    }
};

// @desc    Create new item
// @route   POST /api/v1/items
// @access  Private (Simulated)
exports.createItem = async (req, res, next) => {
    try {
        const item = await Item.create(req.body);

        logger.info(`Item created: ${item.name}`);

        res.status(201).json({
            success: true,
            data: item
        });
    } catch (err) {
        next(err);
    }
};

// @desc    Update item
// @route   PUT /api/v1/items/:id
// @access  Private
exports.updateItem = async (req, res, next) => {
    try {
        let item = await Item.findById(req.params.id);

        if (!item) {
            return next(new ErrorResponse(`Item not found with id of ${req.params.id}`, 404));
        }

        item = await Item.findByIdAndUpdate(req.params.id, req.body, {
            new: true,
            runValidators: true
        });

        res.status(200).json({
            success: true,
            data: item
        });
    } catch (err) {
        next(err);
    }
};

// @desc    Delete item
// @route   DELETE /api/v1/items/:id
// @access  Private
exports.deleteItem = async (req, res, next) => {
    try {
        const item = await Item.findById(req.params.id);

        if (!item) {
            return next(new ErrorResponse(`Item not found with id of ${req.params.id}`, 404));
        }

        await item.deleteOne();

        res.status(200).json({
            success: true,
            data: {}
        });
    } catch (err) {
        next(err);
    }
};
