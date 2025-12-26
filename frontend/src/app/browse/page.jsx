'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';

const Browse = () => {
    const [products, setProducts] = useState([]);
    const [filteredProducts, setFilteredProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [selectedCategory, setSelectedCategory] = useState('All');
    const [searchTerm, setSearchTerm] = useState('');

    const categories = ['All', 'Headphones', 'Keyboard', 'Mouse', 'Monitor', 'Mousepad', 'Chair'];

    useEffect(() => {
        fetchProducts();
    }, []);

    const fetchProducts = async () => {
        try {
            const response = await fetch('http://localhost:5000/product/getall');
            const data = await response.json();
            setProducts(data);
            console.log(data);
            setFilteredProducts(data);
            setLoading(false);
        } catch (error) {
            console.error('Error fetching products:', error);
            setLoading(false);
        }
    };

    const handleCategoryFilter = (category) => {
        setSelectedCategory(category);
        filterProducts(category, searchTerm);
    };

    const handleSearch = (e) => {
        const term = e.target.value;
        setSearchTerm(term);
        filterProducts(selectedCategory, term);
    };

    const filterProducts = (category, search) => {
        let filtered = products;

        if (category !== 'All') {
            filtered = filtered.filter(p => p.category === category);
        }

        if (search) {
            filtered = filtered.filter(p =>
                p.name.toLowerCase().includes(search.toLowerCase()) ||
                p.description.toLowerCase().includes(search.toLowerCase())
            );
        }

        setFilteredProducts(filtered);
    };

    if (loading) {
        return (
            <div className="flex items-center justify-center h-screen">
                <p className="text-xl text-gray-600">Loading products...</p>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50">
            <div className="max-w-7xl mx-auto px-4 py-12">
                <h1 className="text-4xl font-bold text-gray-900 mb-8">Browse Gaming Gear</h1>

                {/* Search and Filter Section */}
                <div className="mb-8">
                    <input
                        type="text"
                        placeholder="Search products..."
                        value={searchTerm}
                        onChange={handleSearch}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg mb-6 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />

                    {/* Category Filter */}
                    <div className="flex flex-wrap gap-3">
                        {categories.map(cat => (
                            <button
                                key={cat}
                                onClick={() => handleCategoryFilter(cat)}
                                className={`px-4 py-2 rounded-lg font-medium transition-colors ${selectedCategory === cat
                                        ? 'bg-gray-900 text-white'
                                        : 'bg-white text-gray-700 border border-gray-300 hover:border-gray-500'
                                    }`}
                            >
                                {cat}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Products Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                    {filteredProducts.length > 0 ? (
                        filteredProducts.map(product => (
                            <Link
                                key={product._id}
                                href={`/product-details/${product._id}`}
                            >
                                <div className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow overflow-hidden cursor-pointer h-full">
                                    {/* Product Image */}
                                    <img
                                        src={product.image}
                                        alt={product.name}
                                        className="w-full h-48 object-cover hover:opacity-90 transition-opacity"
                                    />

                                    {/* Product Info */}
                                    <div className="p-4">
                                        <h3 className="text-lg font-semibold text-gray-900 mb-2 line-clamp-2">
                                            {product.name}
                                        </h3>
                                        <p className="text-sm text-gray-600 mb-2 line-clamp-2">
                                            {product.description}
                                        </p>
                                        <p className="text-xs text-gray-500 uppercase tracking-wide mb-3">
                                            {product.category}
                                        </p>

                                        {/* Price and Stock */}
                                        <div className="flex justify-between items-center mb-3">
                                            <span className="text-xl font-bold text-green-600">
                                                ${product.price}
                                            </span>
                                            <span
                                                className={`text-xs font-medium ${product.stock > 0 ? 'text-green-600' : 'text-red-600'
                                                    }`}
                                            >
                                                {product.stock > 0 ? `${product.stock} in stock` : 'Out of stock'}
                                            </span>
                                        </div>

                                        {/* Add to Cart Button */}
                                        <button
                                            disabled={product.stock === 0}
                                            onClick={(e) => e.preventDefault()}
                                            className={`w-full py-2 rounded-lg font-medium transition-colors ${product.stock > 0
                                                    ? 'bg-gray-900 text-white hover:bg-gray-800'
                                                    : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                                                }`}
                                        >
                                            Add to Cart
                                        </button>
                                    </div>
                                </div>
                            </Link>
                        ))
                    ) : (
                        <div className="col-span-full text-center py-12">
                            <p className="text-lg text-gray-500">No products found</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Browse;