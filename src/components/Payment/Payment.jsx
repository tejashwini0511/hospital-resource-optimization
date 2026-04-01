import React from 'react';
import './Payment.css';
import axios from 'axios';

export const Payment = ({setStateProp, price, total_nos, method, callBack, doctor_Data}) => {

  const handlePayment = async () => {
    const options = {
      key: 'rzp_test_ite7J9HVf2Ewhl',
      amount: price * 100, // Amount in paise (50000 paise = ₹500)
      currency: 'INR',
      name: 'Hospital Resource Optimization Platform',
      description: 'Test Transaction',
      handler: async function (response) {

        if(method === "appointment"){
          await handleSubmit();
          callBack();
          setStateProp([])
        } else if (method === "order-medicine"){
          alert(`Successfully Paid! Your Payment ID: ${response.razorpay_payment_id}`);
          setStateProp([]);
        }
      },
      prefill: {
        name: 'Customer Name',
        email: 'customer@example.com',
        contact: '9999999999',
      },
      notes: {
        address: 'Customer Address',
      },
      theme: {
        color: '#528FF0',
      },
    };

    const razorpay = new window.Razorpay(options);
    razorpay.open();
  };

  const handleSubmit = async () => {

    const userId = localStorage.getItem("userId");
    const userData = {status: "paid", bookingId: doctor_Data?.id };

    try {

        if(!userId && localStorage.getItem("userType") !== "doctor"){
            alert("Token expired or not logged in. Please login again");
            return;
        }
        if(!doctor_Data?.doctorId){
            alert("Doctor id not found.");
            return;
        }
        const response = await axios.post(`http://localhost:9000/change/appoinment/status/${userId}/${doctor_Data?.doctorId}`, userData, {
            headers: {
              'x-auth-token': localStorage.getItem("token")
            }
        });

        if(response.status === 200){
          alert(`Payment successful, please wait for the doctor to confirm the appointment.`);
        }
        else{
            alert("Payment Successful but technical error, please try again.");
        }
    } catch (error) {

      if(error?.response?.status === 404) {
        alert(error?.response?.data?.message)
      }
      console.error('Error Payment:', error);
    }
  };

  return (
    <>
    {method === "appointment" ?
      <div>
        <button className="pay-button" onClick={handlePayment}>Pay Now</button>
      </div> :
      method === "order-medicine" ?
      <div>
        <button className="pay-button" onClick={handlePayment}>🛒 Pay Now {total_nos}</button>
      </div> : ""
    }
    </>
  );
}
