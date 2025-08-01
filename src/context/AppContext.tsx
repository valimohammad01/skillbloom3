import React, { createContext, useContext, useReducer, useEffect } from 'react';
import { CartItem, Product, Language, Seller } from '../types';

interface AppState {
  cart: CartItem[];
  language: Language;
  user: any;
  sellers: Seller[];
  products: Product[];
  orders: any[];
}

type AppAction = 
  | { type: 'ADD_TO_CART'; payload: Product }
  | { type: 'REMOVE_FROM_CART'; payload: string }
  | { type: 'UPDATE_QUANTITY'; payload: { productId: string; quantity: number } }
  | { type: 'CLEAR_CART' }
  | { type: 'SET_LANGUAGE'; payload: Language }
  | { type: 'SET_USER'; payload: any }
  | { type: 'SET_PRODUCTS'; payload: Product[] }
  | { type: 'SET_SELLERS'; payload: Seller[] }
  | { type: 'ADD_ORDER'; payload: any };

const initialState: AppState = {
  cart: [],
  language: { code: 'en', name: 'English' },
  user: null,
  sellers: [],
  products: [],
  orders: []
};

const AppContext = createContext<{
  state: AppState;
  dispatch: React.Dispatch<AppAction>;
} | null>(null);

function appReducer(state: AppState, action: AppAction): AppState {
  switch (action.type) {
    case 'ADD_TO_CART':
      const existingItem = state.cart.find(item => item.product.id === action.payload.id);
      if (existingItem) {
        return {
          ...state,
          cart: state.cart.map(item =>
            item.product.id === action.payload.id
              ? { ...item, quantity: item.quantity + 1 }
              : item
          )
        };
      }
      return {
        ...state,
        cart: [...state.cart, { product: action.payload, quantity: 1 }]
      };
    
    case 'REMOVE_FROM_CART':
      return {
        ...state,
        cart: state.cart.filter(item => item.product.id !== action.payload)
      };
    
    case 'UPDATE_QUANTITY':
      return {
        ...state,
        cart: state.cart.map(item =>
          item.product.id === action.payload.productId
            ? { ...item, quantity: action.payload.quantity }
            : item
        ).filter(item => item.quantity > 0)
      };
    
    case 'CLEAR_CART':
      return { ...state, cart: [] };
    
    case 'SET_LANGUAGE':
      return { ...state, language: action.payload };
    
    case 'SET_USER':
      return { ...state, user: action.payload };
    
    case 'SET_PRODUCTS':
      return { ...state, products: action.payload };
    
    case 'SET_SELLERS':
      return { ...state, sellers: action.payload };
    
    case 'ADD_ORDER':
      return { ...state, orders: [...state.orders, action.payload] };
    
    default:
      return state;
  }
}

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(appReducer, initialState);

  // Initialize sample data
  useEffect(() => {
    // Sample sellers
    const sampleSellers: Seller[] = [
      {
        id: '1',
        name: 'Priya Sharma',
        bio: 'Expert in traditional sweets and mehndi art',
        avatar: 'https://images.pexels.com/photos/1181519/pexels-photo-1181519.jpeg?auto=compress&cs=tinysrgb&w=150',
        rating: 4.8,
        totalOrders: 156,
        categories: ['Food & Snacks', 'Beauty Services']
      },
      {
        id: '2',
        name: 'Meera Devi',
        bio: 'Handcrafted accessories and home decor specialist',
        avatar: 'https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg?auto=compress&cs=tinysrgb&w=150',
        rating: 4.6,
        totalOrders: 89,
        categories: ['Accessories', 'Gifts & Crafts']
      }
    ];

    // Sample products
    const sampleProducts: Product[] = [
      {
        id: '1',
        name: 'Coconut Cookies',
        price: 120,
        description: 'Crunchy homemade jar cookies made with fresh coconut',
        image: 'https://images.pexels.com/photos/1435904/pexels-photo-1435904.jpeg?auto=compress&cs=tinysrgb&w=400',
        category: 'Food & Snacks',
        seller: sampleSellers[0],
        tags: ['homemade', 'cookies', 'coconut', 'sweet']
      },
      {
        id: '2',
        name: 'Handmade Bag',
        price: 499,
        description: 'Beautiful stitched bag by local women artisans',
        image: 'https://images.pexels.com/photos/904350/pexels-photo-904350.jpeg?auto=compress&cs=tinysrgb&w=400',
        category: 'Accessories',
        seller: sampleSellers[1],
        tags: ['handmade', 'bag', 'accessories', 'stitched']
      },
      {
        id: '3',
        name: 'Mehndi by Priya',
        price: 250,
        description: 'Professional home mehndi service by expert artist',
        image: 'https://images.pexels.com/photos/1557843/pexels-photo-1557843.jpeg?auto=compress&cs=tinysrgb&w=400',
        category: 'Beauty Services',
        seller: sampleSellers[0],
        tags: ['mehndi', 'beauty', 'henna', 'bridal']
      },
      {
        id: '4',
        name: 'Utility Wallet',
        price: 349,
        description: 'Faux leather stitched wallet with multiple compartments',
        image: 'https://images.pexels.com/photos/1152077/pexels-photo-1152077.jpeg?auto=compress&cs=tinysrgb&w=400',
        category: 'Accessories',
        seller: sampleSellers[1],
        tags: ['wallet', 'leather', 'utility', 'handcrafted']
      }
    ];

    dispatch({ type: 'SET_SELLERS', payload: sampleSellers });
    dispatch({ type: 'SET_PRODUCTS', payload: sampleProducts });
  }, []);

  return (
    <AppContext.Provider value={{ state, dispatch }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within AppProvider');
  }
  return context;
}