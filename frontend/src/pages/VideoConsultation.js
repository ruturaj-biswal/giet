import React, { useState } from "react";
import "./VideoConsultation.css";

function VideoConsultation() {

    const [vets] = useState([{
            id: 1,
            name: "Dr. Ananya Sharma",
            specialization: "Pet Surgery",
            experience: "10 years",
            contact: "vet-ananya",
            image: "https://randomuser.me/api/portraits/women/44.jpg",
        },
        {
            id: 2,
            name: "Dr. Rajiv Mehta",
            specialization: "Skin Specialist",
            experience: "7 years",
            contact: "vet-rajiv",
            image: "https://randomuser.me/api/portraits/men/32.jpg",
        },
        {
            id: 3,
            name: "Dr. Sneha Patil",
            specialization: "General Veterinarian",
            experience: "8 years",
            contact: "vet-sneha",
            image: "https://randomuser.me/api/portraits/women/68.jpg",
        },
    ]);

    const startVideoCall = (room) => {

        const meetingURL = `https://meet.jit.si/${room}`;

        window.open(meetingURL, "_blank");

    };

    return (

        <
        div className = "video-consultation-container" >

        { /* BACKGROUND VIDEO */ }

        <
        video autoPlay muted loop playsInline className = "video-bg" >
        <
        source src = "/video/bggg.mp4"
        type = "video/mp4" / >
        <
        /video>

        <
        div className = "overlay" > < /div>


        { /* HEADER */ }

        <
        div className = "vc-header" >

        <
        h1 > 📹Veterinary Video Consultation < /h1>

        <
        p > Connect instantly with certified veterinarians
        for your pet < /p>

        <
        /div>


        { /* DOCTOR LIST */ }

        <
        div className = "doctor-list" >

        {
            vets.map((doc) => (

                <
                div className = "doctor-card"
                key = { doc.id } >

                <
                img src = { doc.image }
                alt = { doc.name }
                className = "doctor-image" /
                >

                <
                h3 > { doc.name } < /h3>

                <
                p > < strong > Specialization: < /strong> {doc.specialization}</p >

                <
                p > < strong > Experience: < /strong> {doc.experience}</p >

                <
                button className = "video-call-btn"
                onClick = {
                    () => startVideoCall(doc.contact) } >
                🎥Start Video Call <
                /button>

                <
                /div>

            ))
        }

        <
        /div>

        <
        /div>

    );
}

export default VideoConsultation;