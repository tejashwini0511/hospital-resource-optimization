import React, { useEffect, useState } from 'react'
import "./book_appoinment.css";
import { useNavigate } from 'react-router-dom';
import VideoCallIntegration from './videocallIntegration';
import axios from 'axios';
import { Loading } from '../loading/loading';
import { BackButton } from '../back/Back';
import { Payment } from '../Payment/Payment';

export const BookAppoinment = () => {

  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [doctors, setDoctors] = useState([]);
  const [customMessage, setCustomMessage] = useState("");

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    const user_id = localStorage.getItem("userId");
    const productData = {};

  try {

    if(!user_id) {
      // alert("Please login, and try again.");
      setCustomMessage("Please login to book appointment");
      return
    }

    setLoading(true)
    const response = await axios.post(`http://localhost:9000/user/meetings/${user_id}`, productData, {
        headers: {
            'x-auth-token': localStorage.getItem("token")
        }
    });

    setTimeout(() => {
      setLoading(false)
    }, 2000)
    setDoctors(response.data);

  } catch (error) {
    setTimeout(() => {
      setLoading(false);
    }, 2000)
    setCustomMessage(error?.response?.data?.message)
    if(error?.response?.status === 404 && error?.response?.data?.message) {
        alert(error?.response?.data?.message)
    }
    // console.error('Error while booking:', error);
  }
};

  const startVideoCall = () => {
    // alert(participantName);
    // const roomId = `host-${participantName.replace(/\s+/g, '-')}-${Date.now()}`;
    const roomId = `doctor-patient-${Date.now()}`;
    navigate(`/meeting/${roomId}`);
  };

  return (
      <div className="doctors-appoinment-container">

        <div className="appoinment_title_and_search">
          <h2 className="appoinment-title"><BackButton/>My Appoinments</h2>
        </div>

        <div className="doctors-appoinment-content">
          {loading ? <div className="doctors-appoinment-loading"><Loading/></div> : customMessage ? <div className="no-doctors-appointment-found">{customMessage ?? "No appointment found"}, <div className="go-back-button" onClick={() => navigate("/home")}>go back</div></div> :
            doctors?.bookings?.length > 0 ? 
            <div className="doctors-appoinment-list">
              {doctors?.bookings?.map((doctor) => (
                <div key={doctor.id} className="doctor-appoinment-card">
                  {/* <img 
                      src={doctor.image} 
                      alt={doctor.name}
                      className="doctor-appoinment-image"
                  /> */}
                  <div className="doctor-appoinment-info">
                    <h3>Dr name: {doctor.doctorName}</h3>
                    <h4>{doctor.speciality}</h4>
                    <p className='booking-date'>
                      <span className='booking-date-title'>Booking Date:</span> {new Date(doctor.bookingDate).toLocaleDateString('en-US', {
                        year: 'numeric',
                        month: 'long', 
                        day: 'numeric'
                      })}
                    </p>
                    <p className='booking-time'>
                      <span className='booking-time-title'>Time:</span> {new Date(doctor.bookingDate).toLocaleTimeString('en-US', {
                        hour: '2-digit',
                        minute: '2-digit'
                      })}
                    </p>
                  </div>
                  {
                    doctor.status === "not-paid" ?
                    <Payment price={400} method="appointment" doctor_Data={doctor} callBack={fetchProducts} setStateProp={setDoctors} total_nos={0} /> :
                    doctor.status === "paid" ? 
                    <p className='status-pending'>Status: Pending</p> :         
                    doctor.status === "approved" ?
                    <button 
                      onClick={startVideoCall}
                      className="video-call-btn-user">
                      {`☎️  Start Call`}
                    </button> : 
                    doctor.status === "completed" ?
                    <p className='status-completed'>Status: Completed</p> : ""
                    // <VideoCallIntegration participantName={doctor.doctorName} />
                  }
              </div>
              ))}
            </div> : ""
          }
        </div>
      </div>
  );
};

