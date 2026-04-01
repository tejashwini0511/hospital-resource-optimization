import React, { useState } from 'react';
import './BookMedicine.css';
import { BackButton } from '../back/Back';
import { Payment } from '../Payment/Payment';

const medicines = [
  { id: 1, name: 'Paracetamol', price: 5.99, description: 'Pain reliever' },
  { id: 2, name: 'Amoxicillin', price: 12.99, description: 'Antibiotic' },
  { id: 3, name: 'Ibuprofen', price: 7.99, description: 'Anti-inflammatory' },
  { id: 4, name: 'Paracetamol', price: 5.99, description: 'Pain reliever' },
  { id: 5, name: 'Amoxicillin', price: 12.99, description: 'Antibiotic' },
  { id: 6, name: 'Ibuprofen', price: 7.99, description: 'Anti-inflammatory' },
];

export const BookMedicine = () => {

  const [cart, setCart] = useState<Array<{ id: number; quantity: number }>>([]);

  const isInCart = (medicineId: number) => {
    return cart.some(item => item.id === medicineId);
  };

  const addToCart = (medicineId: number) => {
    if (isInCart(medicineId)) {
      // Remove from cart if already added
      setCart(prevCart => prevCart.filter(item => item.id !== medicineId));
    } else {
      // Add to cart if not present
      setCart(prevCart => [...prevCart, { id: medicineId, quantity: 1 }]);
    }
  };

  const getTotalAmount = () => {
    return cart.reduce((total, item) => {
      const medicine = medicines.find(m => m.id === item.id);
      return total + (medicine?.price || 0) * item.quantity;
    }, 0);
  };

  const getTotalItems = () => {
    return cart.reduce((total, item) => total + item.quantity, 0);
  };

  return (
    <div className="book-medicine">
      <div className="header">
        <h2 className='title'> <BackButton/>  Medicine Store</h2>
        {cart.length > 0 && (
          <Payment callBack={() => {}} method="order-medicine" setStateProp={setCart} price={getTotalAmount().toFixed(2)} doctor_Data={null} total_nos={0}/>
        )}
      </div>

      <div className="medicine-grid">
        {medicines.map(medicine => (
          <div key={medicine.id} className="medicine-card">
            <h3>{medicine.name}</h3>
            <p>{medicine.description}</p>
            <div className="medicine-price">₹{medicine.price}</div>
            <button 
              onClick={() => addToCart(medicine.id)}
              className={isInCart(medicine.id) ? 'remove-btn' : ''}
            >
              {isInCart(medicine.id) ? 'Remove' : 'Add to Cart'}
            </button>
          </div>
        ))}
      </div>

    </div>
  );
};
