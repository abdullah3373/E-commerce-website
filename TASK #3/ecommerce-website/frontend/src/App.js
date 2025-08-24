import React from 'react';
import ProductList from './components/ProductList';
import OrderTracking from './components/OrderTracking';

function App() {
  return (
    <div>
      <h1 style={{ textAlign: 'center', color: '#fff' }}>E-commerce Store</h1>
      <ProductList />
      <OrderTracking />
    </div>
  );
}

export default App;
