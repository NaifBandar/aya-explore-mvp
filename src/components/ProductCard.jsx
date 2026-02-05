import { useState, useCallback } from 'react';
import { Heart, MessageCircle, Share2, ShoppingBag } from 'lucide-react';
import { ImageCarousel } from './ImageCarousel';
import { ActionButton } from './ActionButton';
import { getArabicName } from '../utils/arabicNames';

export function ProductCard({ product, likes, onLike, onAddToCart, onShare, onComment, onViewProduct }) {
  const [isLikeAnimating, setIsLikeAnimating] = useState(false);
  const [isCartAnimating, setIsCartAnimating] = useState(false);
  const [cartCount, setCartCount] = useState(() => {
    const stored = localStorage.getItem(`cart_count_${product.sku}`);
    return stored ? parseInt(stored, 10) : 0;
  });

  const isLiked = likes[product.sku] || false;
  const likeCount = isLiked ? 1 : 0;
  const arabicName = getArabicName(product.sku);

  const handleLike = useCallback(() => {
    setIsLikeAnimating(true);
    onLike(product.sku);
    setTimeout(() => setIsLikeAnimating(false), 400);
  }, [product.sku, onLike]);

  const handleAddToCart = useCallback(() => {
    setIsCartAnimating(true);
    const newCount = cartCount + 1;
    setCartCount(newCount);
    localStorage.setItem(`cart_count_${product.sku}`, newCount.toString());
    onAddToCart(product.sku);
    setTimeout(() => setIsCartAnimating(false), 300);
  }, [product.sku, cartCount, onAddToCart]);

  return (
    <div className="snap-item w-full h-full relative bg-black pb-12">
      {/* Image Carousel */}
      <ImageCarousel images={product.images} sku={product.sku} />

      {/* Product Info - Bottom Left (above nav bar) */}
      <div className="absolute left-4 bottom-[120px] z-10 max-w-[55%]">
        <h2 className="text-white text-xl font-bold mb-1 drop-shadow-lg" dir="rtl">
          {arabicName}
        </h2>
        <span className="inline-block bg-black/50 backdrop-blur-sm text-white/80 text-sm font-medium px-3 py-1 rounded-lg">
          {product.sku}
        </span>
      </div>

      {/* View Product Button - Bottom Center (above nav bar) */}
      <button
        onClick={() => onViewProduct(product.sku)}
        className="absolute bottom-[72px] left-1/2 -translate-x-1/2 z-10 bg-white text-black font-semibold text-sm px-6 py-2.5 rounded-full shadow-lg active:scale-95 transition-transform"
      >
        View Product
      </button>

      {/* Action Buttons - Right Side (above nav bar) */}
      <div className="absolute right-4 bottom-[130px] flex flex-col gap-4 z-10">
        <div className={isLikeAnimating ? 'heart-beat' : ''}>
          <ActionButton
            icon={Heart}
            count={likeCount}
            onClick={handleLike}
            active={isLiked}
            activeColor="text-red-500"
          />
        </div>

        <ActionButton
          icon={MessageCircle}
          count={0}
          onClick={onComment}
        />

        <ActionButton
          icon={Share2}
          onClick={() => onShare(product.sku)}
        />

        <div className={isCartAnimating ? 'cart-pop' : ''}>
          <ActionButton
            icon={ShoppingBag}
            count={cartCount > 0 ? cartCount : undefined}
            onClick={handleAddToCart}
            active={cartCount > 0}
            activeColor="text-emerald-400"
          />
        </div>
      </div>

      {/* Bottom gradient for better readability */}
      <div className="absolute bottom-0 left-0 right-0 h-52 bg-gradient-to-t from-black via-black/60 to-transparent pointer-events-none z-0" />
    </div>
  );
}
