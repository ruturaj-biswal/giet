import { useState } from "react";
import "./PetCareTips.css";

function PetCareTips() {

    const [search, setSearch] = useState("");
    const [category, setCategory] = useState("All");

    const tips = [{
            id: 1,
            title: "Balanced Diet",
            category: "General",
            icon: "🥗",
            text: "Provide balanced food with proteins, vitamins and minerals."
        },
        {
            id: 2,
            title: "Regular Vet Checkups",
            category: "General",
            icon: "🩺",
            text: "Visit your vet regularly to monitor pet health."
        },
        {
            id: 3,
            title: "Dog Daily Exercise",
            category: "Dog",
            icon: "🐕",
            text: "Dogs need daily walks and exercise."
        },
        {
            id: 4,
            title: "Cat Grooming",
            category: "Cat",
            icon: "🐱",
            text: "Brush cats regularly to prevent hairballs."
        },
        {
            id: 5,
            title: "Clean Water",
            category: "General",
            icon: "💧",
            text: "Always provide fresh drinking water."
        },
        {
            id: 6,
            title: "Vaccination",
            category: "General",
            icon: "💉",
            text: "Keep vaccinations updated."
        }
    ];

    const filteredTips = tips.filter((tip) => {
        const matchSearch =
            tip.title.toLowerCase().includes(search.toLowerCase());

        const matchCategory =
            category === "All" || tip.category === category;

        return matchSearch && matchCategory;
    });

    return ( <
        div className = "tips-container" >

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
        div className = "tips-header" >
        <
        h1 > 🐾Pet Care Tips < /h1> <
        p > Learn how to keep your pets healthy and happy < /p> <
        /div>

        { /* SEARCH + FILTER */ } <
        div className = "tips-controls" >

        <
        input type = "text"
        placeholder = "Search tips..."
        value = { search }
        onChange = {
            (e) => setSearch(e.target.value) }
        />

        <
        select value = { category }
        onChange = {
            (e) => setCategory(e.target.value) } >
        <
        option value = "All" > All < /option> <
        option value = "Dog" > Dog < /option> <
        option value = "Cat" > Cat < /option> <
        option value = "General" > General < /option> <
        /select>

        <
        /div>

        { /* TIPS GRID */ } <
        div className = "tips-grid" >

        {
            filteredTips.map((tip) => ( <
                div className = "tip-card"
                key = { tip.id } >

                <
                div className = "tip-icon" > { tip.icon } < /div>

                <
                h3 > { tip.title } < /h3>

                <
                p > { tip.text } < /p>

                <
                span className = "tip-category" > { tip.category } <
                /span>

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

export default PetCareTips;