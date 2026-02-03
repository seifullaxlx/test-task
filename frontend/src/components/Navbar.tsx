import { Link } from 'react-router-dom';
import { useCartStore } from '../store/useCartStore';

const Navbar = () => {
    const { cart, addToCart } = useCartStore();
    const totalItems = cart?.total_items || 0;

    const handleDrop = (e: React.DragEvent) => {
        e.preventDefault();
        const productId = e.dataTransfer.getData('productId');
        if (productId) {
            addToCart(Number(productId));
        }
    };

    return (
        <nav
            className="bg-white shadow-md fixed w-full z-10 top-0 left-0"
            onDragOver={(e) => e.preventDefault()}
            onDrop={handleDrop}
        >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between h-16">
                    <div className="flex">
                        <Link to="/" className="flex-shrink-0 flex items-center text-xl font-bold text-gray-800">
                            Shop
                        </Link>
                    </div>
                    <div className="flex items-center">
                        <Link to="/cart" className="relative p-2 text-gray-600 hover:text-gray-900">
                            <span className="sr-only">View cart</span>
                            <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                            </svg>
                            {totalItems > 0 && (
                                <span className="absolute top-0 right-0 inline-flex items-center justify-center px-2 py-1 text-xs font-bold leading-none text-red-100 transform translate-x-1/4 -translate-y-1/4 bg-red-600 rounded-full">
                                    {totalItems}
                                </span>
                            )}
                        </Link>
                    </div>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
