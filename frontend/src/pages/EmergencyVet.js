import { useState } from "react";
import "./EmergencyVet.css";

function EmergencyVet() {

    const [location, setLocation] = useState(null);

    const vets = [{
            id: 1,
            name: "PetCare Emergency Clinic",
            distance: "1.2 km",
            phone: "+917809995673",
            address: "City Center Road"
        },
        {
            id: 2,
            name: "Animal Rescue Hospital",
            distance: "2.5 km",
            phone: "+917656003621",
            address: "Main Market Street"
        },
        {
            id: 3,
            name: "24x7 Vet Emergency",
            distance: "3.1 km",
            phone: "+918917404308",
            address: "Highway Road"
        }
    ];

    const getLocation = () => {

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
        div className = "emergency-container" >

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
        h1 > 🚑Emergency Vet Finder < /h1> <
        p > Find nearby veterinary clinics instantly < /p>

        <
        button className = "location-btn"
        onClick = { getLocation } > 📍Detect My Location <
        /button>

        {
            location && < p className = "location-text" > { location } < /p>}

            <
            /div>

            { /* VET LIST */ } <
            div className = "vet-grid" >

                {
                    vets.map((vet) => (

                        <
                        div className = "vet-card"
                        key = { vet.id } >

                        <
                        h3 > { vet.name } < /h3>

                        <
                        p > < b > Distance: < /b> {vet.distance}</p >
                        <
                        p > < b > Address: < /b> {vet.address}</p >

                        <
                        div className = "vet-actions" >

                        <
                        a href = { `tel:${vet.phone}` }
                        className = "call-btn" >
                        📞Call <
                        /a>

                        <
                        a href = { `https://www.google.com/maps/search/${vet.name}` }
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

    export default EmergencyVet;