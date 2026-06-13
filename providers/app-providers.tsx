// src/providers/app-providers.tsx
import { OrderProvider } from '@/context/OrderContext';
import React from 'react';
import { CartProvider } from '../context/CartContext';
import { ColorProvider } from '../context/ColorContext'; // MUST BE HERE

export function AppProviders({ children }: { children: React.ReactNode }) {
  return (
    // ColorProvider must be the outermost wrapper, or at least wrap CartProvider
    <ColorProvider>
      <CartProvider>
        <OrderProvider>
        {children}
        </OrderProvider>
      </CartProvider>
    </ColorProvider>
  );
}