import React, { useState ,useEffect} from 'react';
import './meetings.css';
import axios from 'axios';
import { BackButton } from '../back/Back';
import { Loading } from '../loading/loading';
import { useNavigate } from 'react-router-dom';

export const MyMeetings = () => {

  const navigate = useNavigate();

  const [searchTerm, setSearchTerm] = useState("");
  const [showPopup, setShowPopup] = useState(false);
  const [selectedDoctor, setSelectedDoctor] = useState(null);
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [bookingLoading, setBookingLoading] = useState(false);
  const [showCloseMeetingPopup, setShowCloseMeetingPopup] = useState(false);

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    const doctor_id = localStorage.getItem("userId");
    const doctorData = {};

  try {

    setLoading(true)
    const response = await axios.post(`http://localhost:9000/all/meetings/${doctor_id}`, doctorData, {
        headers: {
            'x-auth-token': localStorage.getItem("token")
        }
    });
    setTimeout(() => {
      setLoading(false)
    }, 2000)
    setDoctors(response.data);

    // if(response.status === 200){
    //     alert(`Booking confirmed with ${selectedDoctor?.name}`);
    //     setSelectedDoctor(null)
    // }
    //   else{
    //     alert("failed to book.");
    // }

  } catch (error) {
    setTimeout(() => {
      setLoading(false);
    }, 2000)
    if(error?.response?.status === 404 && error?.response?.data?.message) {
        alert(error?.response?.data?.message)
    }
    console.error('Error while booking:', error);
  }
};

  const [userType, setUserType] = useState("");

  useEffect(() => {
    setUserType(localStorage.getItem("userType"));
  }, []);

  const handleBooking = (doctor ) => {
    if(userType !== "doctor") {
      alert("Please login");
      return
    }
    setSelectedDoctor(doctor);
    setShowPopup(true);
  };

  const handleConfirm = async () => {
    // Add your booking logic here
    // alert(`Appointment booked with ${selectedDoctor?.name}`);
    await handleSubmit({status: "approved"});
  };

  const handleSubmit = async ({status}) => {

    const doctorId = localStorage.getItem("userId");
    const bookingId = selectedDoctor?.id ?? "";
    const doctorData = { status, bookingId };

    try {
        if(!doctorId && localStorage.getItem("userType") !== "doctor"){
            alert("Token expired or not logged in. Please login again");
            return;
        }
        if(!doctorId){
            alert("Doctor id not found.");
            return;
        }
        if(!selectedDoctor?.userId) {
          alert("user id not found.");
          return;
        }
        if(!selectedDoctor?.id) {
          alert("booking id not found.");
          return;
        }
        const response = await axios.post(`http://localhost:9000/change/appoinment/status/${selectedDoctor?.userId}/${doctorId}`, doctorData, {
            headers: {
                'x-auth-token': localStorage.getItem("token")
            }
        });

        setShowCloseMeetingPopup(false);
        setShowPopup(false);

        if(response.status === 200){
          await fetchProducts();
          alert(`Appointment ${status} with ${selectedDoctor?.userName}`);
          setSelectedDoctor(null)
        }
        else{
            alert(`Failed to ${status} appointment with ${selectedDoctor?.userName}`);
        }
    } catch (error) {
      setShowPopup(false);
      setShowCloseMeetingPopup(false);
      if(error?.response?.status === 404) {
        alert(error?.response?.data?.message)
      }
      console.error('Error while booking:', error);
    }
  };

  const handleCloseMeeting = (doctor) => {
    if(userType !== "doctor") {
      alert("Please login");
      return
    }
    setSelectedDoctor(doctor);
    setShowCloseMeetingPopup(true);
  };

  const startVideoCall = () => {
    // const roomId = `host-${participantName.replace(/\s+/g, '-')}-${Date.now()}`;
    const roomId = `doctor-patient-${Date.now()}`;
    navigate(`/meeting/${roomId}`); // Navigate to the meeting page with roomId
  };

  return (
    <div  className="doctors-meetings-section-container">

      <div className="my-meetings-title_and_search">
        <h2 className="my-meetings-title"><BackButton/>My Meetings</h2>
      </div>
      

      <div className="my-meetings-content">
        {loading ? <h1 className="meetings-loading"><Loading/></h1> : 
          doctors?.bookings?.length === 0 ? <h1 className="meetings-no-products-found">Not found</h1> : 
          doctors?.bookings?.length > 0 ? 
          <div className="meetings-doctor-list">
            {doctors?.bookings?.map((booking) => (
              <div key={booking.id} className="meetings-doctor-card">
                {/* <img 
              src={booking.image} 
              alt={booking.userName}
              className="meetings-doctor-image"
            /> */}
            <div className="meetings-doctor-info">
              <h3 className='meeting-doctor-name'>Name: {booking.userName}</h3>
              <p className='booking-date'>
                Booking Date: {new Date(booking.bookingDate).toLocaleDateString('en-US', {
                  year: 'numeric',
                  month: 'long', 
                  day: 'numeric'
                })}
              </p>
              <p className='booking-time'>
                Time: {new Date(booking.bookingDate).toLocaleTimeString('en-US', {
                  hour: '2-digit',
                  minute: '2-digit'
                })}
              </p>
            </div>

            { booking?.status === "not-paid" ? 
             <p className='status-pending'>Payment Pending</p> : 
             booking?.status === "paid" ? 
              <button className="meetings-booking-btn" onClick={() => handleBooking(booking)}>
                <span>Confirm Appointment</span>
              </button>
              :    
              booking?.status === "approved" ?
              <div className='meeting-approved-buttons'>
                <button 
                  onClick={startVideoCall}
                  className="video-call-btn">
                  <span>Start Call</span>
                </button>
                <button onClick={()=>handleCloseMeeting(booking)} className="meeting-cancel-btn">Close Meeting</button>
              </div> :
              booking?.status === "completed" ?
              <p className='status-completed'>Status: Completed</p> : ""
            }

              </div>
            ))}
          </div> : "" }
        </div>

      {showPopup && (
        <div className="meeting-popup-overlay">
          <div className="meeting-popup-content">
            <h3 className='meeting-popup-title'>Confirm Appointment</h3>
            <p className='meeting-popup-description'>Would you like to book an appointment with: <span className='meeting-popup-description-name'>{selectedDoctor?.userName}</span></p>
            <div className="meeting-popup-buttons">
              <button className="meeting-confirm-btn" onClick={handleConfirm}>Confirm</button>
              <button className="meeting-cancel-btn" onClick={() => setShowPopup(false)}>Cancel</button>
            </div>
          </div>
        </div>
      )}

      {showCloseMeetingPopup && (
        <div className="meeting-popup-overlay">
          <div className="meeting-popup-content">
            <h3 className='meeting-popup-title'>Close Meeting</h3>
            <p className='meeting-popup-description'>Are you sure you want to close the meeting with: <span className='meeting-popup-description-name'>{selectedDoctor?.userName}</span></p>
            <div className="meeting-popup-buttons">
              <button className="meeting-confirm-btn" onClick={() => handleSubmit({status: "completed"})}>Confirm</button>
              <button className="meeting-cancel-btn" onClick={() => setShowCloseMeetingPopup(false)}>Cancel</button>
            </div>
          </div>
        </div>
      )}
      
      </div>
  );
};
