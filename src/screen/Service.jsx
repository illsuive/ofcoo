import React, { useState } from 'react'; // Added useState
import { useSelector, useDispatch } from 'react-redux';
import { addToCart } from '../store/slice/productSlice.js';
import '../CSSFOLDER/screenCss/service.css';
import { useFetchData } from '../hook.js';

const ServiceScreen = () => {
    const dispatch = useDispatch();
    const { loading } = useFetchData();
    const products = useSelector((state) => state.products.AllProduct);

    // --- Pagination Logic ---
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 8; // Number of cards per page

    const indexOfLastItem = currentPage * itemsPerPage;
    const indexOfFirstItem = indexOfLastItem - itemsPerPage;
    const currentItems = products.slice(indexOfFirstItem, indexOfLastItem);

    const totalPages = Math.ceil(products.length / itemsPerPage);

    const paginate = (pageNumber) => {
        setCurrentPage(pageNumber);
        window.scrollTo({ top: 0, behavior: 'smooth' }); // Scroll up on change
    };
    // -------------------------

    const handleAddToCart = (product) => {
        dispatch(addToCart(product));
        alert(`${product.title} added to cart!`);
    };

    if (loading && products.length === 0) {
        return <div className="loader">Loading MoonStore Services...</div>;
    }

    return (
        <div className="service-container">
            <header className="service-header">
                <h1>Our Exclusive Products</h1>
                <p>Quality services and premium products delivered to your door.</p>
            </header>

            <div className="product-grid">
                {currentItems.map((item) => (
                    <div key={item.id} className="service-card">
                        <div className="card-image">
                            <img src={item.image} alt={item.title} />
                        </div>
                        <div className="card-info">
                            <span className="category">{item.category}</span>
                            <h3 title={item.title}>{item.title.substring(0, 35)}...</h3>
                            <div className="price-tag">${item.price}</div>
                            
                            <div className="card-actions">
                                <button className="add-cart-btn" onClick={() => handleAddToCart(item)}>
                                    Add to Cart
                                </button>
                                <button className="details-btn">View Details</button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {/* Pagination Controls */}
            <div className="pagination">
                <button 
                    onClick={() => paginate(currentPage - 1)} 
                    disabled={currentPage === 1}
                    className="page-btn arrow"
                >
                    &laquo; Prev
                </button>

                {[...Array(totalPages)].map((_, index) => (
                    <button
                        key={index + 1}
                        onClick={() => paginate(index + 1)}
                        className={`page-btn ${currentPage === index + 1 ? 'active-page' : ''}`}
                    >
                        {index + 1}
                    </button>
                ))}

                <button 
                    onClick={() => paginate(currentPage + 1)} 
                    disabled={currentPage === totalPages}
                    className="page-btn arrow"
                >
                    Next &raquo;
                </button>
            </div>
        </div>
    );
};

export default ServiceScreen;