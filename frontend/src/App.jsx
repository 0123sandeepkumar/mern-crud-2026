import { useState } from 'react';
import ItemList from './components/ItemList';
import ItemForm from './components/ItemForm';
import Notification from './components/Notification';
import { FaBoxOpen } from 'react-icons/fa';

function App() {
    const [currentItem, setCurrentItem] = useState(null);
    const [refreshKey, setRefreshKey] = useState(0);

    const onSuccess = () => {
        setCurrentItem(null);
        setRefreshKey(old => old + 1); // Trigger list refresh
    };

    const onEdit = (item) => {
        setCurrentItem(item);
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const onCancel = () => {
        setCurrentItem(null);
    };

    return (
        <div className="min-h-screen bg-gray-100 py-10 px-4 sm:px-6 lg:px-8">
            <Notification />

            <div className="max-w-4xl mx-auto">
                <header className="mb-10 text-center">
                    <div className="flex justify-center mb-4">
                        <FaBoxOpen className="text-6xl text-blue-600" />
                    </div>
                    <h1 className="text-4xl font-extrabold text-gray-900 tracking-tight">
                        Inventory Manager 2026
                    </h1>
                    <p className="mt-2 text-lg text-gray-600">
                        Secure, Robust, and Lightning Fast MERN CRUD
                    </p>
                </header>

                <main>
                    <ItemForm
                        currentItem={currentItem}
                        onSuccess={onSuccess}
                        onCancel={onCancel}
                    />

                    <div className="mt-8">
                        <h2 className="text-2xl font-bold text-gray-800 mb-4">Inventory List</h2>
                        {/* key prop forces remount on refreshKey change */}
                        <ItemList key={refreshKey} onEdit={onEdit} />
                    </div>
                </main>

                <footer className="mt-12 text-center text-gray-500 text-sm">
                    &copy; 2026 CodeInAction. Use responsibly.
                </footer>
            </div>
        </div>
    );
}

export default App;
