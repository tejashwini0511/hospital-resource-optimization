import { Routes, Route, BrowserRouter as Router } from "react-router-dom";
import { Home } from "../home/home";
import Login from "../login_and_signup/login";
import Signup from "../login_and_signup/signup";
import { PageNotFound } from "../404/404";
import { Availability } from "../Availability/Availability";
import { Navbar } from "../navbar/navbar";
import { Footer } from "../footer/footer";
import { BookMedicine } from "../book_medicine/BookMedicine";
import { BookAppoinment } from "../book_appoinment/book_appoinment";
import { MedicinePrediction } from "../predic/predic";
import VideoCallIntegration from "../book_appoinment/videocallIntegration";
import { MyMeetings } from "../mymeeting/MyMeetings";
import { AddAvailability } from "../AddAvailability/add-availability";
    
export const AppRoutes = () => {
  return (
  <Router>
    <Navbar/>
    <Routes>
      <Route path="/" element={<Home/>} />
      <Route path="/home" element={<Home/>} />
      <Route path="/login" element={<Login/>} />
      <Route exact path='/signup' element={<Signup/>}/>
      <Route path="/doctors-availability" element={<Availability /> } />
      <Route path="/medicine-prediction" element={<MedicinePrediction/>} />
      <Route path="/book-medicine" element={<BookMedicine/>} />
      <Route path="/book-appointment" element={<BookAppoinment/>} />
      <Route path="/meeting/:roomId" element={<VideoCallIntegration/>} />
      <Route path="/my-meetings" element={<MyMeetings/>} />
      <Route path="/add-availability" element={<AddAvailability />} />
      <Route path="*" element={<PageNotFound/>} />
    </Routes>
    <Footer/>
  </Router>
  );
};