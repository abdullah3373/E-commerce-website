import React, { useState, useEffect } from 'react';
import axios from 'axios';

const ProductList = () => {
    const [products, setProducts] = useState([]);
    const [newProduct, setNewProduct] = useState({
        name: '',
        price: '',
        description: '',
        image: '',
        category: '',
        stock: ''
    });

    useEffect(() => {
        fetchProducts();
    }, []);

    const fetchProducts = async () => {
        try {
            const response = await axios.get('http://localhost:5000/api/products');
            setProducts(response.data);
        } catch (error) {
            console.error('Error fetching products:', error);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await axios.post('http://localhost:5000/api/products', newProduct);
            setNewProduct({ name: '', price: '', description: '', image: '', category: '', stock: '' });
            fetchProducts();
        } catch (error) {
            console.error('Error creating product:', error);
        }
    };

    const handleDelete = async (id) => {
        try {
            await axios.delete(`http://localhost:5000/api/products/${id}`);
            fetchProducts();
        } catch (error) {
            console.error('Error deleting product:', error);
        }
    };

    return (
        <div style={{ padding: '20px', maxWidth: '1200px', margin: '0 auto' }}>
            <h2 style={{ color: '#fff', marginBottom: '20px' }}>Products</h2>
            
            {/* Add Product Form */}
            <form onSubmit={handleSubmit} style={{ 
                background: 'rgba(255, 255, 255, 0.1)', 
                padding: '20px', 
                borderRadius: '10px', 
                marginBottom: '20px',
                backdropFilter: 'blur(10px)'
            }}>
                <h3 style={{ color: '#fff', marginBottom: '15px' }}>Add New Product</h3>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '10px' }}>
                    <input
                        type="text"
                        placeholder="Product Name"
                        value={newProduct.name}
                        onChange={(e) => setNewProduct({ ...newProduct, name: e.target.value })}
                        required
                        style={{ padding: '10px', borderRadius: '5px', border: 'none' }}
                    />
                    <input
                        type="number"
                        placeholder="Price"
                        value={newProduct.price}
                        onChange={(e) => setNewProduct({ ...newProduct, price: e.target.value })}
                        required
                        style={{ padding: '10px', borderRadius: '5px', border: 'none' }}
                    />
                    <input
                        type="text"
                        placeholder="Description"
                        value={newProduct.description}
                        onChange={(e) => setNewProduct({ ...newProduct, description: e.target.value })}
                        required
                        style={{ padding: '10px', borderRadius: '5px', border: 'none' }}
                    />
                    <input
                        type="text"
                        placeholder="Image URL"
                        value={newProduct.image}
                        onChange={(e) => setNewProduct({ ...newProduct, image: e.target.value })}
                        required
                        style={{ padding: '10px', borderRadius: '5px', border: 'none' }}
                    />
                    <input
                        type="text"
                        placeholder="Category"
                        value={newProduct.category}
                        onChange={(e) => setNewProduct({ ...newProduct, category: e.target.value })}
                        required
                        style={{ padding: '10px', borderRadius: '5px', border: 'none' }}
                    />
                    <input
                        type="number"
                        placeholder="Stock"
                        value={newProduct.stock}
                        onChange={(e) => setNewProduct({ ...newProduct, stock: e.target.value })}
                        required
                        style={{ padding: '10px', borderRadius: '5px', border: 'none' }}
                    />
                </div>
                <button type="submit" style={{ 
                    marginTop: '15px', 
                    padding: '10px 20px', 
                    background: '#4CAF50', 
                    color: 'white', 
                    border: 'none', 
                    borderRadius: '5px', 
                    cursor: 'pointer' 
                }}>
                    Add Product
                </button>
            </form>

            {/* Products Grid */}
            <div style={{ 
                display: 'grid', 
                gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', 
                gap: '20px' 
            }}>
                {products.map(product => (
                    <div key={product._id} style={{ 
                        background: 'rgba(255, 255, 255, 0.1)', 
                        padding: '20px', 
                        borderRadius: '10px',
                        backdropFilter: 'blur(10px)',
                        color: '#fff'
                    }}>
                        <img 
                            src={product.image} 
                            alt={product.name} 
                            style={{ width: '100%', height: '200px', objectFit: 'cover', borderRadius: '5px' }}
                        />
                        <h3 style={{ margin: '10px 0' }}>{product.name}</h3>
                        <p style={{ margin: '5px 0' }}>{product.description}</p>
                        <p style={{ margin: '5px 0' }}>Price: ${product.price}</p>
                        <p style={{ margin: '5px 0' }}>Stock: {product.stock}</p>
                        <p style={{ margin: '5px 0' }}>Category: {product.category}</p>
                        <button 
                            onClick={() => handleDelete(product._id)}
                            style={{ 
                                marginTop: '10px', 
                                padding: '8px 16px', 
                                background: '#f44336', 
                                color: 'white', 
                                border: 'none', 
                                borderRadius: '5px', 
                                cursor: 'pointer' 
                            }}
                        >
                            Delete
                        </button>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default ProductList;
