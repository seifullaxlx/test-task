import { useEffect } from 'react';
import { useCartStore } from '../store/useCartStore';

const CartPage = () => {
    const { cart, fetchCart, updateItemQuantity, removeFromCart, clearCart } = useCartStore();

    useEffect(() => {
        fetchCart();
    }, [fetchCart]);

    if (!cart || cart.items.length === 0) {
        return (
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 text-center bg-white rounded-lg shadow mt-8">
                <h2 className="text-2xl font-bold text-gray-900">Your cart is empty</h2>
            </div>
        );
    }

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-3xl font-bold text-gray-900">Shopping Cart</h1>
                <button
                    onClick={clearCart}
                    className="bg-red-500 hover:bg-red-600 text-white font-bold py-2 px-4 rounded"
                >
                    Clear Cart
                </button>
            </div>
            <div className="bg-white shadow overflow-hidden sm:rounded-lg">
                <ul className="divide-y divide-gray-200">
                    {cart.items.map((item) => (
                        <li key={item.id} className="p-4 flex items-center justify-between">
                            <div className="flex items-center space-x-4">
                                {item.product.image ? (
                                    <img className="h-16 w-16 object-cover rounded" src={item.product.image} alt={item.product.name} />
                                ) : (
                                    <div className="h-16 w-16 bg-gray-200 rounded flex items-center justify-center text-xs text-gray-500">
                                        No Img
                                    </div>
                                )}
                                <div>
                                    <h3 className="text-lg font-medium text-gray-900">{item.product.name}</h3>
                                    <p className="text-gray-500">${item.product.price} each</p>
                                </div>
                            </div>
                            <div className="flex items-center space-x-4">
                                <div className="flex items-center border border-gray-300 rounded">
                                    <button
                                        onClick={() => updateItemQuantity(item.id, item.quantity - 1)}
                                        className="px-3 py-1 text-gray-600 hover:bg-gray-100"
                                        disabled={item.quantity <= 1}
                                    >
                                        -
                                    </button>
                                    <span className="px-3 py-1 text-gray-900">{item.quantity}</span>
                                    <button
                                        onClick={() => updateItemQuantity(item.id, item.quantity + 1)}
                                        className="px-3 py-1 text-gray-600 hover:bg-gray-100"
                                    >
                                        +
                                    </button>
                                </div>
                                <span className="font-bold text-gray-900 w-20 text-right">
                                    ${(item.product.price * item.quantity).toFixed(2)}
                                </span>
                                <button
                                    onClick={() => removeFromCart(item.id)}
                                    className="text-red-600 hover:text-red-900"
                                >
                                    Remove
                                </button>
                            </div>
                        </li>
                    ))}
                </ul>
                <div className="px-4 py-5 sm:px-6 bg-gray-50 flex justify-end">
                    <div className="text-xl font-bold text-gray-900">
                        Total: ${cart.total_price ? cart.total_price.toFixed(2) : '0.00'}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CartPage;
