import React, { createContext, useState, useEffect } from 'react';

export const AppContext = createContext();

const initialProducts = [
  {
    "id": 14,
    "name": "Digestive Wellness Powder",
    "subtitle": "A daily turmeric blend made for your gut health routine.",
    "category": [
      "Digestive Wellness"
    ],
    "format": "Sachets",
    "intensity": "Daily",
    "price": 600,
    "bgColor": "#F3F0E7",
    "image": "/pack-digestive.jpg",
    "description": "A daily turmeric blend made for your gut health routine.",
    "ingredients": "To be added from the final product label.",
    "servingSize": "1 sachet (2 g) in 100 ml warm water or milk",
    "servings": "30 Sachets",
    "facts": [],
    "certifications": [],
    "stock": 100,
    "flavors": [
      "Original"
    ],
    "sizes": [
      "30 Sachets"
    ]
  },
  {
    "id": 13,
    "name": "Immunity Support Powder",
    "subtitle": "A golden blend to make part of your everyday immunity and vitality routine.",
    "category": [
      "Immunity Support"
    ],
    "format": "Sachets",
    "intensity": "Daily",
    "price": 600,
    "bgColor": "#F3F0E7",
    "image": "/pack-immunity.jpg",
    "description": "A golden blend to make part of your everyday immunity and vitality routine.",
    "ingredients": "To be added from the final product label.",
    "servingSize": "1 sachet (2 g) in 100 ml warm water or milk",
    "servings": "30 Sachets",
    "facts": [],
    "certifications": [],
    "stock": 100,
    "flavors": [
      "Original"
    ],
    "sizes": [
      "30 Sachets"
    ]
  },
  {
    "id": 15,
    "name": "Muscle Recovery Powder",
    "subtitle": "A turmeric drink mix to enjoy after your workout.",
    "category": [
      "Muscle Recovery"
    ],
    "format": "Sachets",
    "intensity": "Daily",
    "price": 600,
    "bgColor": "#F3F0E7",
    "image": "/pack-muscle.jpg",
    "description": "A turmeric drink mix to enjoy after your workout.",
    "ingredients": "To be added from the final product label.",
    "servingSize": "1 sachet (2 g) in 100 ml warm water or milk",
    "servings": "30 Sachets",
    "facts": [],
    "certifications": [],
    "stock": 100,
    "flavors": [
      "Original"
    ],
    "sizes": [
      "30 Sachets"
    ]
  },
  {
    "id": 11,
    "name": "Joint Care Powder",
    "subtitle": "A warm turmeric blend for your daily joint care routine.",
    "category": [
      "Joint Care"
    ],
    "format": "Sachets",
    "intensity": "Daily",
    "price": 600,
    "bgColor": "#F3F0E7",
    "image": "/pack-joint.jpg",
    "description": "A warm turmeric blend for your daily joint care routine.",
    "ingredients": "To be added from the final product label.",
    "servingSize": "1 sachet (2 g) in 100 ml warm water or milk",
    "servings": "30 Sachets",
    "facts": [],
    "certifications": [],
    "stock": 100,
    "flavors": [
      "Original"
    ],
    "sizes": [
      "30 Sachets"
    ]
  }
];

export const AppProvider = ({ children }) => {
  const [theme, setTheme] = useState(() => {
    const saved = localStorage.getItem('form6_theme');
    return saved ? saved : 'white';
  });

  useEffect(() => {
    if (theme === 'white') {
      document.body.classList.add('theme-white');
    } else {
      document.body.classList.remove('theme-white');
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => {
      const newTheme = prev === 'white' ? 'dark' : 'white';
      localStorage.setItem('form6_theme', newTheme);
      return newTheme;
    });
  };

  const [products, setProducts] = useState(initialProducts);
  const [cart, setCart] = useState(() => {
    const saved = localStorage.getItem('rv_cart_v3');
    return saved ? JSON.parse(saved) : [];
  });
  const [wishlist, setWishlist] = useState(() => {
    const saved = localStorage.getItem('rv_wishlist_v3');
    return saved ? JSON.parse(saved) : [];
  });
  const [orders, setOrders] = useState(() => {
    const saved = localStorage.getItem('form6_orders');
    return saved ? JSON.parse(saved) : [
      {
        id: "F6-10245",
        date: "2026-05-18",
        customerName: "Dr. Alexander Thorne",
        email: "alex.thorne@clinic.org",
        items: [
          {
            id: 4,
            name: "Sleep Restore",
            price: 28.00,
            quantity: 2,
            flavor: "Unflavored (Capsules)",
            size: "60 Capsules (30-day)"
          }
        ],
        subtotal: 56.00,
        shipping: 0.00,
        tax: 11.20,
        total: 67.20,
        couponCode: "",
        discount: 0,
        address: {
          street: "14 Rue de la Paix",
          city: "Paris",
          zip: "75002",
          country: "France",
          phone: "+33 1 42 68 53 00"
        },
        status: "Delivered",
        trackingNo: "TRK-FR9875412"
      }
    ];
  });
  
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('form6_user');
    return saved ? JSON.parse(saved) : {
      loggedIn: true,
      name: "Dr. Alexander Thorne",
      email: "alex.thorne@clinic.org",
      role: "Administrator", // Switchable: Administrator, Customer
      address: {
        street: "14 Rue de la Paix",
        city: "Paris",
        zip: "75002",
        country: "France",
        phone: "+33 1 42 68 53 00"
      }
    };
  });

  const [activeCoupon, setActiveCoupon] = useState(null);
  const [couponError, setCouponError] = useState("");

  const coupons = {
    "WELCOME10": 0.10, // 10% off
    "CORE20": 0.20,    // 20% off for athletes
    "PRIME15": 0.15    // 15% off for wellness products
  };

  useEffect(() => {
    localStorage.setItem('rv_cart_v3', JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem('rv_wishlist_v3', JSON.stringify(wishlist));
  }, [wishlist]);

  useEffect(() => {
    localStorage.setItem('form6_orders', JSON.stringify(orders));
  }, [orders]);

  useEffect(() => {
    localStorage.setItem('form6_user', JSON.stringify(user));
  }, [user]);

  // Cart Operations
  const addCartItem = (product, quantity = 1, flavor = "", size = "") => {
    setCart(prev => {
      const existingIdx = prev.findIndex(item => 
        item.product.id === product.id && 
        item.flavor === flavor && 
        item.size === size
      );

      if (existingIdx > -1) {
        const next = [...prev];
        next[existingIdx].quantity += quantity;
        return next;
      } else {
        return [...prev, { product, quantity, flavor, size }];
      }
    });
  };

  const removeCartItem = (productId, flavor = "", size = "") => {
    setCart(prev => prev.filter(item => 
      !(item.product.id === productId && item.flavor === flavor && item.size === size)
    ));
  };

  const updateCartItemQty = (productId, qty, flavor = "", size = "") => {
    if (qty <= 0) {
      removeCartItem(productId, flavor, size);
      return;
    }
    setCart(prev => prev.map(item => 
      (item.product.id === productId && item.flavor === flavor && item.size === size)
        ? { ...item, quantity: qty }
        : item
    ));
  };

  const clearCart = () => {
    setCart([]);
    setActiveCoupon(null);
  };

  // Coupon Logic
  const applyCoupon = (code) => {
    const normalizedCode = code.toUpperCase().trim();
    if (coupons[normalizedCode] !== undefined) {
      setActiveCoupon({
        code: normalizedCode,
        discount: coupons[normalizedCode]
      });
      setCouponError("");
      return true;
    } else {
      setCouponError("Invalid promo code.");
      return false;
    }
  };

  const removeCoupon = () => {
    setActiveCoupon(null);
    setCouponError("");
  };

  // Wishlist Logic
  const toggleWishlist = (productId) => {
    setWishlist(prev => 
      prev.includes(productId) 
        ? prev.filter(id => id !== productId)
        : [...prev, productId]
    );
  };

  const clearWishlist = () => {
    setWishlist([]);
  };

  // Admin and Inventory Logic
  const updateProductStock = (productId, newStock) => {
    setProducts(prev => prev.map(prod => 
      prod.id === productId ? { ...prod, stock: Math.max(0, newStock) } : prod
    ));
  };

  const adjustInventory = (productId, amount) => {
    setProducts(prev => prev.map(prod => 
      prod.id === productId ? { ...prod, stock: Math.max(0, prod.stock + amount) } : prod
    ));
  };

  // User Actions
  const updateUserRole = (role) => {
    setUser(prev => ({ ...prev, role }));
  };

  const updateUserDetails = (details) => {
    setUser(prev => ({ ...prev, ...details }));
  };

  const logOut = () => {
    setUser({ loggedIn: false, role: "Guest" });
    clearCart();
  };

  const logIn = (email, password) => {
    setUser({
      loggedIn: true,
      name: "Dr. Alexander Thorne",
      email: email,
      role: "Customer",
      address: {
        street: "14 Rue de la Paix",
        city: "Paris",
        zip: "75002",
        country: "France",
        phone: "+33 1 42 68 53 00"
      }
    });
  };

  // Order Placement
  const placeOrder = (orderData) => {
    const newOrder = {
      id: `F6-${Math.floor(10000 + Math.random() * 90000)}`,
      date: new Date().toISOString().split('T')[0],
      customerName: orderData.name,
      email: orderData.email,
      items: cart.map(item => ({
        id: item.product.id,
        name: item.product.name,
        price: item.product.price,
        quantity: item.quantity,
        flavor: item.flavor,
        size: item.size
      })),
      subtotal: orderData.subtotal,
      shipping: orderData.shipping,
      tax: orderData.tax,
      total: orderData.total,
      couponCode: activeCoupon ? activeCoupon.code : "",
      discount: orderData.discount || 0,
      address: orderData.address,
      status: "Processing",
      trackingNo: `TRK-EU${Math.floor(100000000 + Math.random() * 900000000)}`
    };

    // Deduct stock
    cart.forEach(item => {
      adjustInventory(item.product.id, -item.quantity);
    });

    setOrders(prev => [newOrder, ...prev]);
    clearCart();
    return newOrder;
  };

  // Admin Order Editing
  const updateOrderStatus = (orderId, newStatus) => {
    setOrders(prev => prev.map(order => 
      order.id === orderId ? { ...order, status: newStatus } : order
    ));
  };

  return (
    <AppContext.Provider value={{
      theme,
      toggleTheme,
      products,
      cart,
      wishlist,
      orders,
      user,
      activeCoupon,
      couponError,
      addCartItem,
      removeCartItem,
      updateCartItemQty,
      clearCart,
      applyCoupon,
      removeCoupon,
      toggleWishlist,
      clearWishlist,
      updateProductStock,
      adjustInventory,
      updateUserRole,
      updateUserDetails,
      logIn,
      logOut,
      placeOrder,
      updateOrderStatus
    }}>
      {children}
    </AppContext.Provider>
  );
};
