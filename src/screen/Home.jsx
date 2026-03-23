import React from 'react';
import { useSelector } from 'react-redux';
import { useFetchData } from '../hook.js'; // Using your custom hook
import '../CSSFOLDER/screenCss/home.css';
import { Link } from 'react-router-dom';

const HomeScreen = () => {
    // 1. Trigger the optimized fetch hook
    const { loading, error } = useFetchData();
    
    // 2. Get data from Redux
    const allProducts = useSelector((state) => state.products.AllProduct);

    // 3. Logic: Get unique categories for the Category Strip
    const categories = [...new Set(allProducts.map(item => item.category))];

    // 4. Logic: Get only top 4 trending items for the Home Screen
    const trendingProducts = allProducts.slice(0, 4);

    if (error) return <div className="error-msg">Failed to load products. Please try again later.</div>;

    return (
        <main className="home-container">
            {/* 1. Hero Section */}
            <section className="hero-section">
                <div className="hero-overlay">
                    <div className="hero-content">
                        <span className="badge">New Season Essentials</span>
                        <h1>Elevate Your Style <br/> With <span>MoonStore</span></h1>
                        {/* <p>Discover curated collections from top global brands.</p> */}
                        <button className="cta-button">Explore Collection</button>
                    </div>
                </div>
            </section>

            {/* 2. Dynamic Category Strip */}
            <section className="categories-section">
                <div className="section-header">
                    <h2>Shop by Category</h2>
                    <div className="line"></div>
                </div>
                <div className="category-scroll">
                    {loading ? <p>Loading categories...</p> : categories.map(cat => (
                        <div key={cat} className="category-pill">
                            {cat}
                        </div>
                    ))}
                </div>
            </section>

            {/* 3. Trending Products Grid */}
            <section className="featured-section">
                <div className="section-header">
                    <h2>Trending Now</h2>
                    <Link to="/services" className="view-all-link">View All</Link>
                    {/* <button className="view-all-btn">View All</button> */}
                </div>
                
                <div className="product-grid">
                    {loading ? (
                        <div className="skeleton-loader">Updating Catalog...</div>
                    ) : (
                        trendingProducts.map(product => (
                            <div key={product.id} className="product-card-mini">
                                <div className="img-container">
                                    <img src={product.image} alt={product.title} />
                                </div>
                                <h4>{product.title.substring(0, 20)}...</h4>
                                <p className="price">${product.price}</p>
                            </div>
                        ))
                    )}
                </div>
            </section>

            {/* 4. Trust Banner (Marketing) */}
            <section className="promo-banner">
                <div className="promo-item">
                    <span className="icon">🚚</span>
                    <div>
                        <h4>Free Shipping</h4>
                        <p>On orders over $50</p>
                    </div>
                </div>
                <div className="promo-item">
                    <span className="icon">💳</span>
                    <div>
                        <h4>Secure Payment</h4>
                        <p>100% protected checkout</p>
                    </div>
                </div>
                <div className="promo-item">
                    <span className="icon">🔄</span>
                    <div>
                        <h4>Easy Returns</h4>
                        <p>30-day return policy</p>
                    </div>
                </div>
            </section>
        </main>
    );
};

export default HomeScreen;