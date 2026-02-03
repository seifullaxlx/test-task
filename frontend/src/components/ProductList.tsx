import { useEffect, useState } from 'react';
import { getProducts } from '../services/api';
import type { Product } from '../types';
import ProductCard from './ProductCard';
import FilterPanel from './FilterPanel';
import SearchBar from './SearchBar';
import Pagination from './Pagination';

const ProductList = () => {
    const [products, setProducts] = useState<Product[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [page, setPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);
    const [filters, setFilters] = useState({});
    const [search, setSearch] = useState('');

    const fetchProducts = async () => {
        setIsLoading(true);
        try {
            const offset = (page - 1) * 10;
            const params = { ...filters, search, limit: 10, offset };

            // Clean up empty filters
            Object.keys(params).forEach(key => {
                if ((params as any)[key] === '' || (params as any)[key] === null) {
                    delete (params as any)[key];
                }
            });

            console.log('Fetching products with params:', params);
            const response = await getProducts(params);
            console.log('API Response:', response);

            if (response.data && response.data.results) {
                console.log('Products found:', response.data.results.length);
                setProducts(response.data.results);
                setTotalPages(Math.ceil(response.data.count / 10));
            } else if (Array.isArray(response.data)) {
                console.log('Products found (array):', response.data.length);
                setProducts(response.data);
                setTotalPages(1);
            } else {
                console.warn('Unexpected response structure:', response.data);
                setProducts([]);
            }
        } catch (error) {
            console.error('Failed to fetch products:', error);
            setProducts([]);
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        fetchProducts();
    }, [page, filters, search]);

    const handleFilterChange = (newFilters: any) => {
        setFilters(newFilters);
        setPage(1);
    };

    const handleSearch = (query: string) => {
        setSearch(query);
        setPage(1);
    };

    return (
        <div className="flex flex-col h-full space-y-4">
            <div className="flex flex-col md:flex-row gap-4">
                <div className="w-full md:w-1/4">
                    <SearchBar onSearch={handleSearch} />
                    <FilterPanel onFilterChange={handleFilterChange} />
                </div>

                <div className="w-full md:w-3/4 flex flex-col">
                    {isLoading ? (
                        <div className="p-8 text-center">Loading products...</div>
                    ) : products.length === 0 ? (
                        <div className="p-8 text-center">No products found.</div>
                    ) : (
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                            {products.map((product) => (
                                <ProductCard key={product.id} product={product} />
                            ))}
                        </div>
                    )}

                    {!isLoading && products.length > 0 && (
                        <Pagination
                            currentPage={page}
                            totalPages={totalPages}
                            onPageChange={setPage}
                        />
                    )}
                </div>
            </div>
        </div>
    );
};

export default ProductList;