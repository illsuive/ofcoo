import { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addProduct } from './store/slice/productSlice.js';

const api = 'https://fakestoreapi.com/products';

export const useFetchData = () => {
    const dispatch = useDispatch();
    const existingProducts = useSelector((state) => state.products.AllProduct);
    
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    useEffect(() => {
        // Optimization: Don't fetch if we already have products in Redux
        if (existingProducts.length > 0) {
            setLoading(false);
            return;
        }

        const controller = new AbortController(); // Cleanup optimization
        
        const fetchProducts = async () => {
            setLoading(true);
            try {
                const response = await fetch(api, { signal: controller.signal });
                const data = await response.json();
                
                // Push to Redux "AllProduct"
                data.forEach(product => {
                    dispatch(addProduct(product));
                });

                setLoading(false);
            } catch (err) {
                if (err.name !== 'AbortError') {
                    setError(err.message);
                    setLoading(false);
                }
            }
        };

        fetchProducts();

        return () => controller.abort(); // Cancel request if component unmounts
    }, [dispatch, existingProducts.length]);

    return { loading, error };
};