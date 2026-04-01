import React, { useState ,useEffect} from 'react';
import './Availability.css';
import axios from 'axios';
import { BackButton } from '../back/Back';
import { Loading } from '../loading/loading';

export const Availability = () => {

  const [searchTerm, setSearchTerm] = useState("");
  const [showPopup, setShowPopup] = useState(false);
  const [selectedDoctor, setSelectedDoctor] = useState(null);
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [userType, setUserType] = useState("");

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await axios.get(`http://localhost:9000/get/all/availed-doctors`);
        setDoctors(response.data);
        setTimeout(() => {
          setLoading(false);
        }, 2000);
      } catch (error) {
        setTimeout(() => {
          setLoading(false);
        }, 2000);
        console.error('Error fetching products:', error);
      }
    };
    fetchProducts();
  }, []);

  useEffect(() => {
    setUserType(localStorage.getItem("userType"));
  }, []);

  const filteredDoctors = doctors.filter((doctor) =>
    doctor.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    doctor.speciality.toLowerCase().includes(searchTerm.toLowerCase()) ||
    doctor.treatments.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleBooking = (doctor ) => {
    if(userType !== "user") {
      alert("Please login to book appointment.");
      return
    }
    setSelectedDoctor(doctor);
    setShowPopup(true);
  };

  const handleSubmit = async () => {

    const userId = localStorage.getItem("userId");
    const userData = {status: "not-paid" };

    try {
        if(!userId && localStorage.getItem("userType") !== "doctor"){
            alert("Token expired or not logged in. Please login again");
            return;
        }
        if(!selectedDoctor?.doctor_id){
            alert("Doctor id not found.");
            return;
        }
        const response = await axios.post(`http://localhost:9000/book/appoinment/${userId}/${selectedDoctor?.doctor_id}`, userData, {
            headers: {
                'x-auth-token': localStorage.getItem("token")
            }
        });

        setShowPopup(false);

        if(response.status === 200){
          alert(`Appointment Requested with ${selectedDoctor?.name}, Please pay the amount to confirm the appointment.`);
          setSelectedDoctor(null)
        }
        else{
            alert("failed to upload.");
        }
    } catch (error) {
      setShowPopup(false);
      if(error?.response?.status === 404) {
        alert(error?.response?.data?.message)
      }
      console.error('Error uploading product:', error);
    }
  };

  return (

  <div  className="doctors-section-container">

    <div className='title_and_search'>
      <h2 className="doctors-title"><BackButton/> Doctor's Availability</h2>
      <div className="search-container">
        <input
          type="text"
          placeholder="Search by name, speciality or treatments..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="search-input"
        />
      </div>
    </div>

    <div className="doctors-availability-container">
      {loading ? 
      <div className="doctors-availability-loading"><Loading/></div> : 
        doctors?.length === 0 ? <div className="doctors-availability-not-found">No doctors found, Please wait for doctors to be available.</div> : 
        doctors?.length > 0 ? 
          <div className="doctors-availability-list">
            {filteredDoctors?.map((doctor) => (
              <div key={doctor.id} className="doctor-card">
                <div className="doctor-card-content">
                  <img 
                    src={doctor.image} 
                    alt={doctor.name}
                    className="doctor-image"
                  />
                  <div className="doctor-info">
                    <h3>{doctor.name}</h3>
                    <h4>{doctor.speciality}</h4>
                    <p className='experience'>Experience: {doctor.experience}</p>
                    {doctor.treatments ?
                      <div> 
                        <p className='treatments-title'>Treatments:</p>
                        <p className='treatments-detail'>{doctor.treatments}</p>
                      </div>
                      :""
                    }
                  </div>

                  <button className="booking-btn" onClick={() => handleBooking(doctor)}>
                    <span>Book Appointment</span>
                    <span className="availability">Available: {doctor?.availability ?? ""}</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
          :""
      }
    </div>

    {showPopup && (
        <div className="popup-overlay">
          <div className="popup-content">
            <h3 className='popup-title'>Request Appointment</h3>
            <p className='popup-description'>Would you like to book an appointment with: <span className='popup-description-name'>{selectedDoctor?.name}</span> ?</p>
            <p className='popup-description'>Date: <span className='popup-description-date'>{selectedDoctor?.availability}</span></p>
            <div className="popup-buttons">
              <button className="confirm-btn" onClick={handleSubmit}>Confirm</button>
              <button className="cancel-btn" onClick={() => setShowPopup(false)}>Cancel</button>
            </div>
          </div>
        </div>
      )
    }
      
  </div>
);
};
