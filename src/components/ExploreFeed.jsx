import { useState, useEffect, useCallback } from 'react';
import Papa from 'papaparse';
import { ProductCard } from './ProductCard';
import { Toast } from './Toast';
import { BottomNav } from './BottomNav';
import { FeedToggle } from './FeedToggle';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { useToast } from '../hooks/useToast';

export function ExploreFeed() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [likes, setLikes] = useLocalStorage('product_likes', {});
  const { toast, showToast } = useToast();

  useEffect(() => {
    const loadProducts = async () => {
      try {
        const response = await fetch(`${import.meta.env.BASE_URL}products.csv`);
        const csvText = await response.text();

        Papa.parse(csvText, {
          header: true,
          skipEmptyLines: true,
          complete: (results) => {
            const parsedProducts = results.data
              .filter(row => row.SKU && row['Image URLs (All)'])
              .map(row => ({
                sku: row.SKU,
                images: row['Image URLs (All)']
                  .split(' | ')
                  .map(url => url.trim())
                  .filter(url => url.length > 0)
              }))
              .filter(product => product.images.length > 0);

            setProducts(parsedProducts);
            setLoading(false);
          },
          error: (err) => {
            setError(err.message);
            setLoading(false);
          }
        });
      } catch (err) {
        setError(err.message);
        setLoading(false);
      }
    };

    loadProducts();
  }, []);

  const handleLike = useCallback((sku) => {
    setLikes(prev => ({
      ...prev,
      [sku]: !prev[sku]
    }));
  }, [setLikes]);

  const handleAddToCart = useCallback((sku) => {
    showToast('Added to cart');
  }, [showToast]);

  const handleShare = useCallback(async (sku) => {
    const url = `${window.location.origin}/product/${sku}`;

    try {
      await navigator.clipboard.writeText(url);
      showToast('Link copied!');
    } catch (err) {
      // Fallback for older browsers
      const textArea = document.createElement('textarea');
      textArea.value = url;
      document.body.appendChild(textArea);
      textArea.select();
      document.execCommand('copy');
      document.body.removeChild(textArea);
      showToast('Link copied!');
    }
  }, [showToast]);

  const handleComment = useCallback(() => {
    showToast('Coming soon');
  }, [showToast]);

  const handleViewProduct = useCallback((sku) => {
    showToast('Product Details - Coming Soon');
  }, [showToast]);

  if (loading) {
    return (
      <div className="w-full h-full bg-black flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <div className="w-12 h-12 border-2 border-white/20 border-t-white rounded-full animate-spin" />
          <span className="text-white/60 text-sm">Loading products...</span>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="w-full h-full bg-black flex items-center justify-center p-8">
        <div className="text-center">
          <p className="text-red-400 text-lg mb-2">Failed to load products</p>
          <p className="text-white/60 text-sm">{error}</p>
        </div>
      </div>
    );
  }

  if (products.length === 0) {
    return (
      <div className="w-full h-full bg-black flex items-center justify-center">
        <p className="text-white/60">No products found</p>
      </div>
    );
  }

  return (
    <div className="w-full h-full bg-black relative">
      {/* Feed Type Toggle */}
      <FeedToggle />

      {/* Product Feed - with padding for top toggle and bottom nav */}
      <div className="w-full h-full overflow-y-auto snap-container hide-scrollbar">
        {products.map((product) => (
          <div key={product.sku} className="w-full h-full">
            <ProductCard
              product={product}
              likes={likes}
              onLike={handleLike}
              onAddToCart={handleAddToCart}
              onShare={handleShare}
              onComment={handleComment}
              onViewProduct={handleViewProduct}
            />
          </div>
        ))}
      </div>

      {/* Bottom Navigation */}
      <BottomNav />

      {/* Toast Notifications */}
      <Toast message={toast} />
    </div>
  );
}
