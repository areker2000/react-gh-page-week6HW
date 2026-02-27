import { createHashRouter } from 'react-router';

import FrontendLayout from './layout/FrontendLayout';
import Home from './views/Home';
import Products from './views/Products';
import ProductDetail from './views/ProductDetail';
import Cart from './views/Cart';
import NotFound from './views/NotFound';
import Login from './views/Login';

export const router = createHashRouter([
  {
    path: '/',
    element: <FrontendLayout />,
    children: [
      {
        index: true,
        element: <Home />,
      },
      {
        path: '/products',
        element: <Products />,
      },
      // {
      //   path: '/product/:id',
      //   element: <ProductDetail />,
      // },
      {
        path: '/cart',
        element: <Cart />,
      },
      {
        path: '/login',
        element: <Login />,
      },
    ],
  },
  {
    path: '*',
    element: <NotFound />,
    replace: true,
  },
]);
