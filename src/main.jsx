import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import App from './App';
import { CatalogProvider } from './context/CatalogContext';
import { CartProvider } from './context/CartContext';
import { UIProvider } from './context/UIContext';
import { ListsProvider } from './context/ListsContext';
import './index.css';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <MotionConfig reducedMotion="user" transition={{ duration: 0.28, ease: 'easeOut' }}>
        <CatalogProvider>
          <UIProvider>
            <CartProvider>
              <ListsProvider>
                <App />
              </ListsProvider>
            </CartProvider>
          </UIProvider>
        </CatalogProvider>
      </MotionConfig>
    </BrowserRouter>
  </StrictMode>,
);
