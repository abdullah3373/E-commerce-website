import React, { useState, useEffect } from 'react';
import axios from 'axios';

const OrderTracking = () => {
    const [orders, setOrders] = useState([]);
    const [newOrder, setNewOrder] = useState({
        products: [{ productId: '', quantity: 1, price: 0 }],
        totalAmount: 0,
        customerName: '',
        customerEmail: '',
        customerAddress: ''
    });

    useEffect(() => {
        fetchOrders();
    }, []);

    const fetchOrders = async () => {
        try {
            const response = await axios.get('http://localhost:5000/api/orders');
            setOrders(response.data);
        } catch (error) {
            console.error('Error fetching orders:', error);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await axios.post('http://localhost:5000/api/orders', newOrder);
            setNewOrder({
                products: [{ productId: '', quantity: 1, price: 0 }],
                totalAmount: 0,
                customerName: '',
                customerEmail: '',
                customerAddress: ''
            });
            fetchOrders();
        } catch (error) {
            console.error('Error creating order:', error);
        }
    };

    const updateOrderStatus = async (orderId, status) => {
        try {
            await axios.put(`http://localhost:5000/api/orders/${orderId}/status`, { status });
            fetchOrders();
        } catch (error) {
            console.error('Error updating order status:', error);
        }
    };

    const updatePaymentStatus = async (orderId, paymentStatus) => {
        try {
            await axios.put(`http://localhost:5000/api/orders/${orderId}/payment`, { paymentStatus });
            fetchOrders();
        } catch (error) {
            console.error('Error updating payment status:', error);
        }
    };

    return (
        <div style={{ padding: '20px', maxWidth: '1200px', margin: '0 auto' }}>
            <h2 style={{ color: '#fff', marginBottom: '20px' }}>Order Tracking</h2>
            
            {/* Create Order Form */}
            <form onSubmit={handleSubmit} style={{ 
                background: 'rgba(255, 255, 255, 0.1)', 
                padding: '20px', 
                borderRadius: '10px', 
                marginBottom: '20px',
                backdropFilter: 'blur(10px)'
            }}>
                <h3 style={{ color: '#fff', marginBottom: '15px' }}>Create New Order</h3>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '10px' }}>
                    <input
                        type="text"
                        placeholder="Customer Name"
                        value={newOrder.customerName}
                        onChange={(e) => setNewOrder({ ...newOrder, customerName: e.target.value })}
                        required
                        style={{ padding: '10px', borderRadius: '5px', border: 'none' }}
                    />
                    <input
                        type="email"
                        placeholder="Customer Email"
                        value={newOrder.customerEmail}
                        onChange={(e) => setNewOrder({ ...newOrder, customerEmail: e.target.value })}
                        required
                        style={{ padding: '10px', borderRadius: '5px', border: 'none' }}
                    />
                    <input
                        type="text"
                        placeholder="Customer Address"
                        value={newOrder.customerAddress}
                        onChange={(e) => setNewOrder({ ...newOrder, customerAddress: e.target.value })}
                        required
                        style={{ padding: '10px', borderRadius: '5px', border: 'none' }}
                    />
                    <input
                        type="number"
                        placeholder="Total Amount"
                        value={newOrder.totalAmount}
                        onChange={(e) => setNewOrder({ ...newOrder, totalAmount: e.target.value })}
                        required
                        style={{ padding: '10px', borderRadius: '5px', border: 'none' }}
                    />
                </div>
                <button type="submit" style={{ 
                    marginTop: '15px', 
                    padding: '10px 20px', 
                    background: '#2196F3', 
                    color: 'white', 
                    border: 'none', 
                    borderRadius: '5px', 
                    cursor: 'pointer' 
                }}>
                    Create Order
                </button>
            </form>

            {/* Orders List */}
            <div style={{ display: 'grid', gap: '20px' }}>
                {orders.map(order => (
                    <div key={order._id} style={{ 
                        background: 'rgba(255, 255, 255, 0.1)', 
                        padding: '20px', 
                        borderRadius: '10px',
                        backdropFilter: 'blur(10px)',
                        color: '#fff'
                    }}>
                        <h3 style={{ marginBottom: '10px' }}>Order #{order._id.slice(-6)}</h3>
                        <p><strong>Customer:</strong> {order.customerName}</p>
                        <p><strong>Email:</strong> {order.customerEmail}</p>
                        <p><strong>Address:</strong> {order.customerAddress}</p>
                        <p><strong>Total Amount:</strong> ${order.totalAmount}</p>
                        <p><strong>Status:</strong> 
                            <select 
                                value={order.status} 
                                onChange={(e) => updateOrderStatus(order._id, e.target.value)}
                                style={{ marginLeft: '10px', padding: '5px', borderRadius: '3px' }}
                            >
                                <option value="pending">Pending</option>
                                <option value="processing">Processing</option>
                                <option value="shipped">Shipped</option>
                                <option value="delivered">Delivered</option>
                            </select>
                        </p>
                        <p><strong>Payment Status:</strong> 
                            <select 
                                value={order.paymentStatus} 
                                onChange={(e) => updatePaymentStatus(order._id, e.target.value)}
                                style={{ marginLeft: '10px', padding: '5px', borderRadius: '3px' }}
                            >
                                <option value="pending">Pending</option>
                                <option value="paid">Paid</option>
                                <option value="failed">Failed</option>
                            </select>
                        </p>
                        <p><strong>Created:</strong> {new Date(order.createdAt).toLocaleDateString()}</p>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default OrderTracking;
