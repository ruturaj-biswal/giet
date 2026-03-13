import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./VetProfiles.css";

function VetProfiles() {

    const navigate = useNavigate();

    const [search, setSearch] = useState("");
    const [filter, setFilter] = useState("All");

    const vets = [{
            id: 1,
            name: "Dr. John Smith",
            specialization: "Pet Surgery",
            experience: "10 Years",
            clinic: "City Pet Hospital",
            phone: "+917809995673",
            image: "https://randomuser.me/api/portraits/men/32.jpg"
        },
        {
            id: 2,
            name: "Dr. Lisa Brown",
            specialization: "Skin Specialist",
            experience: "7 Years",
            clinic: "Animal Care Clinic",
            phone: "+917656003621",
            image: "https://randomuser.me/api/portraits/women/44.jpg"
        },
        {
            id: 3,
            name: "Dr. Alex Green",
            specialization: "General Vet",
            experience: "8 Years",
            clinic: "Pet Wellness Center",
            phone: "+918917404308",
            image: "https://randomuser.me/api/portraits/men/65.jpg"
        }
    ];

    const filteredVets = vets.filter((vet) => {

        const matchSearch =
            vet.name.toLowerCase().includes(search.toLowerCase());

        const matchFilter =
            filter === "All" || vet.specialization === filter;

        return matchSearch && matchFilter;

    });

    return (

        <
        div className = "vet-container" >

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
        h1 > 👨‍⚕️Veterinary Specialists < /h1> <
        p > Choose trusted professionals
        for your pet < /p> <
        /div>

        { /* SEARCH + FILTER */ } <
        div className = "vet-controls" >

        <
        input type = "text"
        placeholder = "Search doctor..."
        value = { search }
        onChange = {
            (e) => setSearch(e.target.value) }
        />

        <
        select value = { filter }
        onChange = {
            (e) => setFilter(e.target.value) } >
        <
        option > All < /option> <
        option > Pet Surgery < /option> <
        option > Skin Specialist < /option> <
        option > General Vet < /option> <
        /select>

        <
        /div>

        { /* VET CARDS */ } <
        div className = "vet-grid" >

        {
            filteredVets.map((vet) => (

                <
                div className = "vet-card"
                key = { vet.id } >

                <
                img src = { vet.image }
                alt = { vet.name }
                className = "vet-img" /
                >

                <
                h3 > { vet.name } < /h3>

                <
                p > < b > Specialization: < /b> {vet.specialization}</p >
                <
                p > < b > Experience: < /b> {vet.experience}</p >
                <
                p > < b > Clinic: < /b> {vet.clinic}</p >

                <
                div className = "vet-actions" >

                <
                a href = { `tel:${vet.phone}` }
                className = "call-btn" >
                📞Call <
                /a>

                <
                a href = { `https://www.google.com/maps/search/${vet.clinic}` }
                target = "_blank"
                rel = "noreferrer"
                className = "map-btn" >
                🗺Map <
                /a>

                <
                button className = "book-btn"
                onClick = {
                    () => navigate("/appointments") } >
                Book <
                /button>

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

export default VetProfiles;