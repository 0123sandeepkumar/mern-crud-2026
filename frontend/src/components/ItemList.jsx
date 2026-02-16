import { useState, useEffect } from 'react';
import api from '../services/api';
import toast from 'react-hot-toast';
import { FaEdit, FaTrash, FaSpinner } from 'react-icons/fa';

const ItemList = ({ onEdit }) => {
    const [items, setItems] = useState([]);
    const [loading, setLoading] = useState(true);

    const fetchItems = async () => {
        try {
            const res = await api.get('/items'); // Assuming proxy handles host
            setItems(res.data.data);
        } catch (err) {
            console.error(err);
            toast.error('Failed to load items');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchItems();

        // Listen for custom event or props to refresh list could be added here
        // For simplicity, we just fetch on mount.
        // However, if the parent (App) manages state update triggers, we might expose a ref or pass the list from parent.
        // For this robust app, let's expose the refresh function via a ref or just keep it simple and expect parent to trigger re-fetches via key or context.
        // Actually, simpler: define fetchItems outside or pass a refresh trigger prop.
        // Let's modify this component to accept a refresh trigger prop if needed, or stick to simple internal state.
    }, []);

    // Expose fetch via simple ref forwarding or context is overkill.
    // We'll trust the parent to remount or use a "refreshKey" prop to re-trigger effect.

    const handleDelete = async (id) => {
        if (!window.confirm('Are you sure you want to delete this item?')) return;

        try {
            await api.delete(`/items/${id}`);
            setItems(items.filter(item => item._id !== id));
            toast.success('Item deleted');
        } catch (err) {
            toast.error('Failed to delete item');
        }
    };

    if (loading) {
        return (
            <div className="flex justify-center items-center h-64">
                <FaSpinner className="animate-spin text-4xl text-blue-500" />
            </div>
        );
    }

    if (items.length === 0) {
        return (
            <div className="text-center text-gray-500 py-10">
                No items found. Add one above!
            </div>
        );
    }

    return (
        <div className="overflow-x-auto bg-white rounded-lg shadow overflow-y-auto relative">
            <table className="min-w-full leading-normal">
                <thead>
                    <tr>
                        <th className="px-5 py-3 border-b-2 border-gray-200 bg-gray-100 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                            Name
                        </th>
                        <th className="px-5 py-3 border-b-2 border-gray-200 bg-gray-100 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                            Category
                        </th>
                        <th className="px-5 py-3 border-b-2 border-gray-200 bg-gray-100 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                            Price
                        </th>
                        <th className="px-5 py-3 border-b-2 border-gray-200 bg-gray-100 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                            Actions
                        </th>
                    </tr>
                </thead>
                <tbody>
                    {items.map((item) => (
                        <tr key={item._id} className="hover:bg-gray-50 transition-colors">
                            <td className="px-5 py-5 border-b border-gray-200 bg-white text-sm">
                                <div className="flex items-center">
                                    <div className="ml-3">
                                        <p className="text-gray-900 whitespace-no-wrap font-bold">
                                            {item.name}
                                        </p>
                                        <p className="text-gray-600 whitespace-no-wrap text-xs">
                                            {item.description.substring(0, 50)}...
                                        </p>
                                    </div>
                                </div>
                            </td>
                            <td className="px-5 py-5 border-b border-gray-200 bg-white text-sm">
                                <span className="relative inline-block px-3 py-1 font-semibold text-green-900 leading-tight">
                                    <span aria-hidden className="absolute inset-0 bg-green-200 opacity-50 rounded-full"></span>
                                    <span className="relative">{item.category}</span>
                                </span>
                            </td>
                            <td className="px-5 py-5 border-b border-gray-200 bg-white text-sm">
                                <p className="text-gray-900 whitespace-no-wrap">
                                    ${item.price.toFixed(2)}
                                </p>
                            </td>
                            <td className="px-5 py-5 border-b border-gray-200 bg-white text-sm">
                                <div className="flex gap-2">
                                    <button
                                        onClick={() => onEdit(item)}
                                        className="text-blue-600 hover:text-blue-900 transition duration-150 ease-in-out"
                                        title="Edit"
                                    >
                                        <FaEdit />
                                    </button>
                                    <button
                                        onClick={() => handleDelete(item._id)}
                                        className="text-red-600 hover:text-red-900 transition duration-150 ease-in-out"
                                        title="Delete"
                                    >
                                        <FaTrash />
                                    </button>
                                </div>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default ItemList;
