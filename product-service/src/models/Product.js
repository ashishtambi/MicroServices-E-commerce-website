const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
    name: { type: String, required: true },
    price: { type: Number, required: true },
    description: { type: String, default: '' },
    category: { type: String, required: true },
    image: { type: String, required: true },
    stock: { type: Number, default: 0 }
}, { timestamps: true });

// Transform _id to id so frontend can easily use it
productSchema.set('toJSON', {
    virtuals: true,
    versionKey: false,
    transform: function (doc, ret) {
        delete ret._id;
    }
});

module.exports = mongoose.model('Product', productSchema);
