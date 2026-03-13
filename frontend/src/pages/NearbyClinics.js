import { useState } from "react";
import "./NearbyClinics.css";

function NearbyClinics() {

    const [location, setLocation] = useState(null);

    const clinics = [{
            id: 1,
            name: "PetCare Veterinary Clinic",
            address: "City Center Road",
            phone: "+917809995673",
            distance: "1.2 km"
        },
        {
            id: 2,
            name: "Animal Health Hospital",
            address: "Main Market Street",
            phone: "+917656003621",
            distance: "2.4 km"
        },
        {
            id: 3,
            name: "24x7 Pet Emergency Care",
            address: "Highway Road",
            phone: "+918917404308",
            distance: "3.1 km"
        }
    ];

    const detectLocation = () => {

        if (!navigator.geolocation) {
            alert("Geolocation not supported");
            return;
        }

        navigator.geolocation.getCurrentPosition((position) => {

            const lat = position.coords.latitude;
            const lon = position.coords.longitude;

            setLocation(`Lat: ${lat.toFixed(3)}, Lon: ${lon.toFixed(3)}`);

        });

    };

    return (

        <
        div className = "clinic-container" >

        { /* VIDEO BACKGROUND */ } <
        video autoPlay muted loop playsInline className = "video-bg" >
        <
        source src = "/video/bggg.mp4"
        type = "video/mp4" / >
        <
        /video>

        <
        div className = "overlay" > < /div>

        { /* HEADER */ } <
        div className = "page-header" >

        <
        h1 > 📍Nearby Veterinary Clinics < /h1> <
        p > Find trusted clinics near your location < /p>

        <
        button className = "location-btn"
        onClick = { detectLocation } >
        Detect My Location <
        /button>

        {
            location && < p className = "location-text" > { location } < /p>}

            <
            /div>

            { /* CLINICS */ } <
            div className = "clinic-grid" >

                {
                    clinics.map((clinic) => (

                        <
                        div className = "clinic-card"
                        key = { clinic.id } >

                        <
                        h3 > 🏥{ clinic.name } < /h3>

                        <
                        p > < b > Address: < /b> {clinic.address}</p >
                        <
                        p > < b > Distance: < /b> {clinic.distance}</p >

                        <
                        div className = "clinic-actions" >

                        <
                        a href = { `tel:${clinic.phone}` }
                        className = "call-btn" >
                        📞Call <
                        /a>

                        <
                        a href = { `https://www.google.com/maps/search/${clinic.name}` }
                        target = "_blank"
                        rel = "noreferrer"
                        className = "map-btn" >
                        🗺Open Map <
                        /a>

                        <
                        /div>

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

    export default NearbyClinics;