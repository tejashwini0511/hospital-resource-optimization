import { useNavigate } from 'react-router-dom';
import './back.css';

export const BackButton = () => {

  const navigate = useNavigate();

  return (
    <div onClick={()=> navigate('/home')} className="back-button">
      <div className="back-button-style">←</div>
    </div>
  )
}