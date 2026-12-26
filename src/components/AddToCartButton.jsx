import React, { useContext, useState } from 'react';
import { ShoppingBag, Check } from 'lucide-react';
import { AppContext } from '../context/AppContext';

const AddToCartButton = ({ product }) => {
  const { addCartItem } = useContext(AppContext);
  const [added, setAdded] = useState(false);

  if (!product) return null;

  const handleClick = (e) => {
    // The button sits inside a product link, so don't open the product page.
    e.preventDefault();
    e.stopPropagation();
    addCartItem(product, 1, product.format, product.sizes?.[0] || '');
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <button type="button" className={`rv-atc ${added ? 'is-added' : ''}`} onClick={handleClick} aria-label={`Add ${product.name} to cart`}>
      {added ? <Check size={18} /> : <ShoppingBag size={18} />}
      <span aria-live="polite">{added ? 'Added' : 'Add to cart'}</span>
    </button>
  );
};

export default AddToCartButton;
