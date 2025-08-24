# E-commerce MERN Stack Application

A simple but attractive e-commerce website built with the MERN stack (MongoDB, Express.js, React.js, Node.js) featuring product CRUD operations, order tracking, and basic payment functionality.

## Features

- **Product Management**: Create, read, update, and delete products
- **Order Tracking**: Create and track orders with status updates
- **Payment System**: Basic payment status management
- **Admin Dashboard**: Manage products and orders
- **Responsive Design**: Attractive UI with gradient backgrounds

## Prerequisites

- Node.js (v14 or higher)
- MongoDB (local installation or MongoDB Atlas)
- npm or yarn

## Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd ecommerce-website
   ```

2. **Install backend dependencies**
   ```bash
   cd backend
   npm install
   ```

3. **Install frontend dependencies**
   ```bash
   cd ../frontend
   npm install
   ```

4. **Start MongoDB**
   Make sure MongoDB is running on your local machine (default: mongodb://localhost:27017)

## Running the Application

1. **Start the backend server**
   ```bash
   cd backend
   npm start
   ```
   Server will run on http://localhost:5000

2. **Start the frontend development server**
   ```bash
   cd frontend
   npm start
   ```
   Frontend will run on http://localhost:3000

## API Endpoints

### Products
- `GET /api/products` - Get all products
- `POST /api/products` - Create a new product
- `PUT /api/products/:id` - Update a product
- `DELETE /api/products/:id` - Delete a product

### Orders
- `GET /api/orders` - Get all orders
- `POST /api/orders` - Create a new order
- `PUT /api/orders/:id/status` - Update order status
- `PUT /api/orders/:id/payment` - Update payment status
- `GET /api/orders/:id` - Get order by ID

## Usage

1. **Add Products**: Use the product form to add new products with name, price, description, image URL, category, and stock
2. **Create Orders**: Use the order form to create new orders with customer details
3. **Track Orders**: Monitor order status and update payment status in real-time
4. **Manage Inventory**: View and delete products as needed

## Technologies Used

- **Backend**: Node.js, Express.js, MongoDB, Mongoose
- **Frontend**: React.js, Axios for API calls
- **Database**: MongoDB
- **Styling**: CSS with gradient backgrounds and glassmorphism effects

## Project Structure

```
ecommerce-website/
├── backend/
│   ├── models/
│   │   ├── Product.js
│   │   └── Order.js
│   ├── routes/
│   │   ├── productRoutes.js
│   │   └── orderRoutes.js
│   ├── server.js
│   └── package.json
├── frontend/
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── components/
│   │   │   ├── ProductList.js
│   │   │   └── OrderTracking.js
│   │   ├── App.js
│   │   └── index.js
│   └── package.json
└── README.md
```

## Notes

- This is a simplified e-commerce application for demonstration purposes
- For production use, consider adding user authentication, proper payment integration, and enhanced security features
- The application uses a local MongoDB instance - update the connection string in `server.js` for production deployment
