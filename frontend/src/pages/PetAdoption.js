import { useState } from "react";
import "./PetAdoption.css";

function PetAdoption() {

    const [search, setSearch] = useState("");
    const [typeFilter, setTypeFilter] = useState("All");

    const pets = [{
            id: 1,
            name: "Bruno",
            type: "Dog",
            breed: "Labrador",
            age: "2 Years",
            image: "https://images.unsplash.com/photo-1518717758536-85ae29035b6d"
        },
        {
            id: 2,
            name: "Kitty",
            type: "Cat",
            breed: "Persian",
            age: "1 Year",
            image: "https://images.unsplash.com/photo-1518791841217-8f162f1e1131"
        },
        {
            id: 3,
            name: "Rocky",
            type: "Dog",
            breed: "German Shepherd",
            age: "3 Years",
            image: "https://images.unsplash.com/photo-1558788353-f76d92427f16"
        },
        {
            id: 4,
            name: "Luna",
            type: "Cat",
            breed: "British Shorthair",
            age: "2 Years",
            image: "https://images.unsplash.com/photo-1574158622682-e40e69881006"
        }
    ];

    const filteredPets = pets.filter((pet) => {

        const matchSearch =
            pet.name.toLowerCase().includes(search.toLowerCase());

        const matchType =
            typeFilter === "All" || pet.type === typeFilter;

        return matchSearch && matchType;

    });

    const adoptPet = (name) => {
        alert("Adoption request sent for " + name + " 🐾");
    };

    const fallbackImage =
        "https://cdn-icons-png.flaticon.com/512/616/616408.png";

    return ( <
        div className = "adoption-container" >

        <
        video autoPlay muted loop playsInline className = "video-bg" >
        <
        source src = "/video/bggg.mp4"
        type = "video/mp4" / >
        <
        /video>

        <
        div className = "overlay" > < /div>

        <
        div className = "adoption-header" >
        <
        h1 > 🐶Pet Adoption < /h1> <
        p > Find your perfect furry friend < /p> <
        /div>

        <
        div className = "adoption-controls" >

        <
        input type = "text"
        placeholder = "Search pet..."
        value = { search }
        onChange = {
            (e) => setSearch(e.target.value) }
        />

        <
        select value = { typeFilter }
        onChange = {
            (e) => setTypeFilter(e.target.value) } >
        <
        option value = "All" > All < /option> <
        option value = "Dog" > Dog < /option> <
        option value = "Cat" > Cat < /option> <
        /select>

        <
        /div>

        <
        div className = "pet-grid" >

        {
            filteredPets.map((pet) => (

                <
                div className = "pet-card"
                key = { pet.id } >

                <
                img src = { pet.image }
                alt = { pet.name }
                className = "pet-img"
                onError = {
                    (e) => {
                        e.target.src = fallbackImage;
                    }
                }
                />

                <
                h3 > { pet.name } < /h3>

                <
                p > < b > Type: < /b> {pet.type}</p >
                <
                p > < b > Breed: < /b> {pet.breed}</p >
                <
                p > < b > Age: < /b> {pet.age}</p >

                <
                button className = "adopt-btn"
                onClick = {
                    () => adoptPet(pet.name) } >
                Adopt🐾 <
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

export default PetAdoption;