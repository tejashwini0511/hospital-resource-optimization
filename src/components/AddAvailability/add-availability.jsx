import './style.css'
import { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

export const AddAvailability = () => {

  const navigate = useNavigate();
  const [name, setName] = useState('');
  const [image, setImage] = useState('');
  const [treatments, setTreatments] = useState('');
  const [speciality, setSpeciality] = useState('');
  const [experience, setExperience] = useState('');
  const [availability, setAvailability] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();

    const sellerId = localStorage.getItem("userId");
    const doctorsData = { name, image, treatments,speciality, experience, availability };

    try {
        if(!sellerId && localStorage.getItem("userType") !== "doctor"){
            alert("Token expired or not logged in. Please login again");
            return;
        }
        if(!name || !image || !treatments || !availability || !speciality || !experience){
            alert("Please fill all the fields");
            return;
        }
        const response = await axios.post(`http://localhost:9000/doctor/add/availability/${sellerId}`, doctorsData, {
            headers: {
                'x-auth-token': localStorage.getItem("token")
            }
        });

        if(response.status === 200){
            alert("Details uploaded successfully");
            setName('');
            setImage('');
            setTreatments('');
            setAvailability('');
            setSpeciality("");
            setExperience("");
        }
        else{
            alert("Availability upload failed");
        }
    } catch (error) {
      if(error?.response?.status === 404) {
        alert(error?.response?.data?.message)
      }
      console.error('Error uploading product:', error);
    }
  };

  return (
    <div className="upload-products-container">
      <h1 className="upload-products-heading">Upload Availability</h1>
      <form className="upload-products-form">
        <input 
          className="upload-products-input"
          type="text" 
          placeholder="Name" 
          value={name} 
          onChange={(e) => setName(e.target.value)} 
        />
        <input 
          className="upload-products-input"
          type="text" 
          placeholder="Image URL" 
          value={image} 
          onChange={(e) => setImage(e.target.value)} 
        />
        <textarea 
          className="upload-products-textarea"
          placeholder="Speciality" 
          value={speciality} 
          onChange={(e) => setSpeciality(e.target.value)} 
        />
        <textarea 
          className="upload-products-textarea"
          placeholder="Treatments" 
          value={treatments} 
          onChange={(e) => setTreatments(e.target.value)} 
        />
        <input 
          className="upload-products-input"
          type="text" 
          placeholder="availability eg: 2024-12-20" 
          value={availability} 
          onChange={(e) => setAvailability(e.target.value)} 
        />
        <input 
          className="upload-products-input"
          type="number" 
          placeholder="experience" 
          value={experience} 
          onChange={(e) => setExperience(e.target.value)} 
        />
        <div className="upload-products-button-container">
          <button className="upload-back-button" onClick={() => navigate("/")}>Go Back</button>
          <button className="upload-availability-button" type="submit" onClick={handleSubmit}>Upload</button>
        </div>
      </form>
    </div>
  )
}