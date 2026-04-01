import React, { useState } from 'react';
import "./book_appoinment.css";
import { JitsiMeeting } from '@jitsi/react-sdk';
import { useParams, useNavigate } from 'react-router-dom';

const VideoCallIntegration = () => {

    const navigate = useNavigate();
    const { roomId } = useParams();
    const userName = localStorage.getItem("userName");

    return (
        <div className="video-call-container">
            <div onClick={() => navigate('/book-appointment')} className="meeting-title-container">
                <h1 className="meeting-title"> ← Back</h1>
            </div>
            <JitsiMeeting
                domain="meet.jit.si"
                roomName={roomId}
                configOverwrite={{
                    startWithAudioMuted: true,
                    disableModeratorIndicator: true,
                    startScreenSharing: true,
                    enableEmailInStats: false
                }}
                interfaceConfigOverwrite={{
                    DISABLE_JOIN_LEAVE_NOTIFICATIONS: true
                }}
                userInfo={{
                    displayName: userName
                }}
                
                getIFrameRef={(iframeRef) => { 
                    iframeRef.style.height = '100%'; 
                    iframeRef.style.width = '100%'; 
                    iframeRef.style.padding = '5px';
                }}
            />
        </div>
        // <div>
        //     <button 
        //     // onClick={startVideoCall} 
        //     onClick={() => setIframeRef(true)}
        //     className="video-call-btn">
        //         Start Call
        //     </button>

        //     {iframeRef && (
        //     <JitsiMeeting
        //         domain = { "meet.jit.si" }
        //         roomName = {`call-${participantName.replace(/\s+/g, '-')}-${Date.now()}`}
        //         configOverwrite = {{
        //             startWithAudioMuted: true,
        //             disableModeratorIndicator: true,
        //             startScreenSharing: true,
        //             enableEmailInStats: false
        //         }}
        //         interfaceConfigOverwrite = {{
        //             DISABLE_JOIN_LEAVE_NOTIFICATIONS: true
        //         }}
        //         userInfo = {{
        //             displayName: 'YOUR_USERNAME'
        //         }}
        //         onApiReady = { (externalApi) => {
        //             // here you can attach custom event listeners to the Jitsi Meet External API
        //             // you can also store it locally to execute commands
        //         } }
        //         getIFrameRef = { (iframeRef) => { iframeRef.style.height = '400px'; } }
        //     />
        //     )}
        // </div>
    );
};

export default VideoCallIntegration;



// const startVideoCall = () => {
//     // Create room ID using participant name and timestamp
//     const roomId = `call-${participantName.replace(/\s+/g, '-')}-${Date.now()}`;
//     const domain = 'meet.jit.si';
    
//     // Open Jitsi Meet in a new window
//     window.open(`https://${domain}/${roomId}`, '_blank');

//     // Initialize Jitsi Meet API
//     const api = new JitsiMeetExternalAPI("8x8.vc", {
//         roomName: roomId,
//         parentNode: document.querySelector('#jaas-container'),
//         userInfo: {
//             displayName: participantName // Optional: Set display name
//         },
//         configOverwrite: {
//             startWithAudioMuted: true, // Start with audio muted
//             startWithVideoMuted: true, // Start with video muted
//             enableWelcomePage: false, // Disable welcome page
//             disableAudio: true, // Disable audio to avoid prompt
//             disableVideo: true // Disable video to avoid prompt
//         }
//     });

//     console.log(api.getIFrame(),"poiuytrewq")

//     api.addEventListener('videoConferenceJoined', () => {
//         console.log('Video conference joined.');
//     });

//     api.addEventListener('readyToClose', () => {
//         console.log('Meeting is ready to close.');
//         alert('Meeting has ended.');
//         newWindow.close(); // Close the new window when the meeting ends
//     });

//     // Listen for the video conference left event
//     api.addEventListener('videoConferenceLeft', () => {
//         console.log('Meeting has ended.');
//         // You can add additional logic here, such as closing the window or updating the UI
//         alert('Meeting has ended.');
//         newWindow.close(); // Optional: Close the new window when the meeting ends
//     });
// };