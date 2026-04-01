import axios from 'axios';
import './welcome.css';
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const WelcomeSection = () => {

    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);

    const handleShowDetails = (offer) => {
        setSelectedOffer(offer);
        setIsModalOpen(true);
    };

    const closeModal = () => {
        setIsModalOpen(false);
        setSelectedOffer(null);
    };

    const [userType, setUserType] = useState("");

    useEffect(() => {
      setUserType(localStorage.getItem("userType"));
    }, []);

    return (
        <>
        {loading ? <h1 className="welcome-loading">Loading...</h1> : 
        <div className="welcome-section-container">
            <div className="welcome-section">

                <div className="button-container">
                    {userType!== "doctor" ? 
                        <div onClick={()=> navigate('/doctors-availability') }  className="custom-button-test">
                            <img className="user-icon-test" src="https://www.wockhardthospitals.com/wp-content/uploads/2023/06/doctor-main-mobile.svg" alt="doctor-image"/>
                            <p className="user-text-test">Doctor's Availability</p>
                        </div>
                    : ""}
                    {userType!== "doctor" ? 
                        <div onClick={()=> navigate('/medicine-prediction') }  className="custom-button-test">
                            <img className="user-icon-test" src="https://media.istockphoto.com/id/1355434702/photo/portrait-of-a-handsome-pharmacist-working-in-a-pharmacy.jpg?s=612x612&w=0&k=20&c=xuQV3XQegORAihtqj0IwK3Sbvx28JrtMc8fjhwlbQ0Q=" alt="medicine-prediction-image"/>
                            <p className="user-text-test">Medicine Prediction</p>
                        </div>
                    : ""}
                    {userType!== "doctor" ? 
                            <div onClick={()=> navigate('/book-medicine') }  className="custom-button-test">
                            <img className="user-icon-test" src="https://www.shutterstock.com/image-vector/many-various-colored-tablets-pills-600nw-1790382899.jpg" alt="book-medicine-image"/>
                            <p className="user-text-test">Book Medicine</p>
                        </div>
                    : ""}
                    {userType!== "doctor" ? 
                        <div onClick={()=> navigate('/book-appointment') }  className="custom-button-test">
                            <img className="user-icon-test" src="https://media.istockphoto.com/id/1338373342/photo/booking-meeting-calendar-appointment.jpg?s=612x612&w=0&k=20&c=3nre37tgDeBnGFU4b0Rj9P-TPay3EGS9RN-_ZzoyVvs=" alt="book-appointment-image"/>
                            <p className="user-text-test">Appointment</p>
                        </div>
                    : ""}
                    {userType=== "doctor" ? 
                        <div onClick={()=> navigate('/add-availability') }  className="custom-button">
                            <img className="doctor-icon-test" src="https://blog-assets.camelohq.com/wp-content/uploads/2023/03/09062703/fdsgfdArtboard-1-scaled.jpg" alt="book-medicine-image"/>
                            <p className="doctor-text-test">Add-availability</p>
                        </div>
                    : ""}
                    {userType=== "doctor" ? 
                        <div onClick={()=> navigate('/my-meetings') }  className="custom-button">
                            <img className="doctor-icon-test" src="https://images.pexels.com/photos/935949/pexels-photo-935949.jpeg?cs=srgb&dl=pexels-nappy-935949.jpg&fm=jpg" alt="book-appointment-image"/>
                            <p className="doctor-text-test">My-meetings</p>
                        </div>
                    : ""}
                </div>

                <div className="info-buttons">
                    <button id="about-us-btn" className="info-button">About Us</button>
                    <button id="contact-us-btn" className="info-button">Contact Us</button>
                </div>

            </div>


        </div>
        }
        </>
    );
};

export default WelcomeSection;