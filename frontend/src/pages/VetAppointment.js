import { useState } from "react";
import "./VetAppointment.css";

function VetAppointment() {

    const doctors = [
        { id: 1, name: "Dr John", specialization: "Pet Surgery" },
        { id: 2, name: "Dr Lisa", specialization: "Skin Specialist" },
        { id: 3, name: "Dr Alex", specialization: "General Vet" }
    ];

    const [form, setForm] = useState({
        pet: "",
        doctor: "",
        date: "",
        time: "",
        email: ""
    });

    const handleChange = (e) => {
        setForm({...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = async(e) => {

        e.preventDefault();

        const res = await fetch("http://127.0.0.1:5000/book-appointment", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(form)
        });

        const data = await res.json();

        alert(data.message);

        setForm({
            pet: "",
            doctor: "",
            date: "",
            time: "",
            email: ""
        });

    };

    return (

        <
        div className = "appointment-container" >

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
        div className = "page-header" >
        <
        h1 > 🩺Vet Appointments < /h1> <
        p > Book trusted veterinarians
        for your pet < /p> <
        /div>

        <
        div className = "form-card" >

        <
        h2 > Book Appointment < /h2>

        <
        form onSubmit = { handleSubmit } >

        <
        input name = "pet"
        placeholder = "Pet Name"
        value = { form.pet }
        onChange = { handleChange }
        required /
        >

        <
        input name = "email"
        type = "email"
        placeholder = "Your Email"
        value = { form.email }
        onChange = { handleChange }
        required /
        >

        <
        select name = "doctor"
        value = { form.doctor }
        onChange = { handleChange }
        required >

        <
        option value = "" > Select Doctor < /option>

        {
            doctors.map(d => ( <
                option key = { d.id }
                value = { d.name } > { d.name }({ d.specialization }) <
                /option>
            ))
        }

        <
        /select>

        <
        input type = "date"
        name = "date"
        value = { form.date }
        onChange = { handleChange }
        required /
        >

        <
        select name = "time"
        value = { form.time }
        onChange = { handleChange }
        required >

        <
        option value = "" > Select Time < /option> <
        option > 09: 00 AM < /option> <
        option > 10: 30 AM < /option> <
        option > 12: 00 PM < /option> <
        option > 02: 00 PM < /option> <
        option > 04: 00 PM < /option>

        <
        /select>

        <
        button type = "submit" > Book Appointment < /button>

        <
        /form>

        <
        /div>

        <
        /div>

    );

}

export default VetAppointment;