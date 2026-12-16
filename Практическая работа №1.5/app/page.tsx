import ProductCard from '@/components/ProductCard';
import { products } from '@/data/products';

export default function Home() {
    return (
        <div className="min-h-screen bg-gray-50 py-12 px-4">
            <div className="max-w-7xl mx-auto">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {products.map((product) => (
                        <ProductCard key={product.id} product={product} />
                    ))}
                </div>
                <div className="mt-12 flex justify-center">
                    <button className="bg-blue-900 text-white rounded-full px-12 py-3 uppercase text-sm font-medium transition-colors duration-200 hover:bg-blue-800">
                        Смотреть всю коллекцию
                    </button>
                </div>
            </div>
        </div>
    );
}
