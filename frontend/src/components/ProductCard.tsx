import type { Product } from '../types';
import { useCartStore } from '../store/useCartStore';
import { Link } from 'react-router-dom';

interface ProductCardProps {
    product: Product;
}

const ProductCard = ({ product }: ProductCardProps) => {
    const addToCart = useCartStore((state) => state.addToCart);

    const handleAddToCart = () => {
        addToCart(product.id);
    };

    return (
        <div
            draggable
            onDragStart={(e) => e.dataTransfer.setData('productId', product.id.toString())}
            className="bg-white overflow-hidden shadow rounded-lg hover:shadow-xl transition-shadow duration-300 h-full flex flex-col cursor-move"
        >
            <Link to={`/product/${product.id}`} className="block relative h-48 overflow-hidden">
                {product.image ? (
                    <img className="h-full w-full object-cover transform hover:scale-105 transition-transform duration-300" src={product.image} alt={product.name} />
                ) : (
                    <div className="h-full w-full bg-gray-200 flex items-center justify-center text-gray-500">
                        No Image
                    </div>
                )}
            </Link>
            <div className="p-4 flex-1 flex flex-col">
                <Link to={`/product/${product.id}`} className="block">
                    <h3 className="text-lg font-medium text-gray-900 truncate hover:text-indigo-600 transition-colors">{product.name}</h3>
                </Link>
                <p className="mt-1 text-sm text-gray-500 truncate">{product.category}</p>
                <div className="mt-auto pt-4 flex items-center justify-between">
                    <span className="text-xl font-bold text-gray-900 text-nowrap">${product.price}</span>
                    <button
                        onClick={handleAddToCart}
                        className="ml-4 bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline text-sm"
                    >
                        Add to Cart
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ProductCard;
