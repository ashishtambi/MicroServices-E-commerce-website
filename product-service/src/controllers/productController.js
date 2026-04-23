const Product = require('../models/Product');

const getProducts = async (req, res) => {
    try {
        const products = await Product.find({});
        res.json(products);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

const seedProducts = async (req, res) => {
    try {
        await Product.deleteMany();
        const DUMMY_PRODUCTS = [
            {
                name: 'Quantum X Pro Headphones',
                price: 299.99,
                category: 'Audio',
                image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
                description: 'Premium noise-canceling headphones.',
                stock: 50
            },
            {
                name: 'Nebula Smartwatch Series 5',
                price: 199.50,
                category: 'Wearables',
                image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
                description: 'Next-generation smartwatch with health tracking.',
                stock: 120
            },
            {
                name: 'Aero 15" Creator Laptop',
                price: 1499.00,
                category: 'Computers',
                image: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
                description: 'High-performance laptop for creators.',
                stock: 30
            },
            {
                name: 'Lumix Mirrorless Camera',
                price: 899.00,
                category: 'Photography',
                image: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
                description: 'Capture stunning photos and 4K video.',
                stock: 15
            },
            {
                name: 'Echo Pod Smart Speaker',
                price: 89.99,
                category: 'Smart Home',
                image: 'https://images.unsplash.com/photo-1589492477829-5e65395b66ea?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
                description: 'Smart speaker with voice assistant.',
                stock: 200
            },
            {
                name: 'Horizon Drone 4K',
                price: 549.99,
                category: 'Drones',
                image: 'https://images.unsplash.com/photo-1473968512647-3e447244af8f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
                description: 'Foldable drone with 4K camera and 3-axis gimbal.',
                stock: 45
            }
        ];
        await Product.insertMany(DUMMY_PRODUCTS);
        res.json({ message: "Database seeded successfully" });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

module.exports = {
    getProducts,
    seedProducts
};
