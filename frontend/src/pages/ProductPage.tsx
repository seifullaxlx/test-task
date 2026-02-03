import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getProduct } from '../services/api';
import { useCartStore } from '../store/useCartStore';
import type { Product } from '../types';

const ProductPage = () => {
    const { id } = useParams<{ id: string }>();
    const [product, setProduct] = useState<Product | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const addToCart = useCartStore((state) => state.addToCart);

    useEffect(() => {
        const fetchProduct = async () => {
            if (!id) return;
            try {
                const response = await getProduct(id);
                setProduct(response.data);
            } catch (error) {
                console.error('Failed to fetch product:', error);
            } finally {
                setIsLoading(false);
            }
        };
        fetchProduct();
    }, [id]);

    if (isLoading) return <div className="p-8 text-center text-gray-500">Loading...</div>;
    if (!product) return <div className="p-8 text-center text-red-500">Product not found.</div>;

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <Link to="/" className="text-indigo-600 hover:text-indigo-800 mb-6 inline-flex items-center font-medium transition-colors">
                <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18"></path></svg>
                Back to Shop
            </Link>
            <div className="bg-white shadow-xl overflow-hidden sm:rounded-2xl transition-all hover:shadow-2xl">
                <div className="md:flex">
                    <div className="md:flex-shrink-0 md:w-1/2 lg:w-96 relative bg-gray-100">
                        {product.image ? (
                            <img className="h-full w-full object-cover object-center" src={product.image} alt={product.name} />
                        ) : (
                            <div className="h-96 w-full flex items-center justify-center text-gray-400">
                                <svg className="w-16 h-16" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"></path></svg>
                            </div>
                        )}
                    </div>
                    <div className="p-8 md:p-10 flex flex-col justify-center flex-1">
                        <div className="uppercase tracking-wide text-sm text-indigo-600 font-bold mb-2">{product.category}</div>
                        <h1 className="text-4xl font-extrabold text-gray-900 leading-tight mb-4">{product.name}</h1>
                        <p className="text-gray-600 text-lg mb-6 leading-relaxed">{product.description}</p>
                        <div className="mt-auto">
                            <div className="flex items-center justify-between mb-6">
                                <span className="text-3xl font-bold text-gray-900">${product.price}</span>
                            </div>
                            <button
                                onClick={() => addToCart(product.id)}
                                className="w-full bg-indigo-600 hover:bg-indigo-700 text-white text-lg font-bold py-3 px-8 rounded-lg shadow-md hover:shadow-lg focus:outline-none focus:ring-4 focus:ring-indigo-300 transition-all transform active:scale-95"
                            >
                                Add to Cart
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProductPage;
