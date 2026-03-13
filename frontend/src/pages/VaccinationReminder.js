import { useState, useEffect } from "react";
import "./VaccinationReminder.css";

function VaccinationReminder() {

    const [reminders, setReminders] = useState([]);

    const [form, setForm] = useState({
        pet: "",
        vaccine: "",
        date: ""
    });

    // Load reminders from localStorage
    useEffect(() => {
        const saved = localStorage.getItem("vaccinations");

        if (saved) {
            setReminders(JSON.parse(saved));
        }
    }, []);

    // Save reminders
    useEffect(() => {
        localStorage.setItem("vaccinations", JSON.stringify(reminders));
    }, [reminders]);

    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = (e) => {

        e.preventDefault();

        const newReminder = {
            id: Date.now(),
            pet: form.pet,
            vaccine: form.vaccine,
            date: form.date
        };

        setReminders([...reminders, newReminder]);

        setForm({
            pet: "",
            vaccine: "",
            date: ""
        });
    };

    const deleteReminder = (id) => {
        setReminders(reminders.filter(r => r.id !== id));
    };

    return (

        <
        div className = "vaccine-container" >

        { /* Background Video */ }

        <
        video autoPlay muted loop playsInline className = "video-bg" >
        <
        source src = "/video/bggg.mp4"
        type = "video/mp4" / >
        <
        /video>

        <
        div className = "overlay" > < /div>

        { /* Header */ }

        <
        div className = "page-header" >
        <
        h1 > 💉Vaccination Reminder < /h1> <
        p > Never miss your pet vaccination schedule < /p> <
        /div>

        { /* Form */ }

        <
        div className = "form-card" >

        <
        h2 > Add Reminder < /h2>

        <
        form onSubmit = { handleSubmit } >

        <
        input type = "text"
        name = "pet"
        placeholder = "Pet Name"
        value = { form.pet }
        onChange = { handleChange }
        required /
        >

        <
        input type = "text"
        name = "vaccine"
        placeholder = "Vaccine Name"
        value = { form.vaccine }
        onChange = { handleChange }
        required /
        >

        <
        input type = "date"
        name = "date"
        value = { form.date }
        onChange = { handleChange }
        required /
        >

        <
        button type = "submit" >
        Add Reminder <
        /button>

        <
        /form>

        <
        /div>

        { /* Reminder List */ }

        <
        div className = "reminder-grid" >

        {
            reminders.map((r) => (

                <
                div className = "reminder-card"
                key = { r.id } >

                <
                h3 > 🐾{ r.pet } < /h3>

                <
                p > < b > Vaccine: < /b> {r.vaccine}</p >

                <
                p > < b > Date: < /b> {r.date}</p >

                <
                button className = "delete-btn"
                onClick = {
                    () => deleteReminder(r.id) } >
                Delete <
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

export default VaccinationReminder;