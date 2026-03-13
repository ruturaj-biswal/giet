import { useState, useEffect } from "react";
import "./MedicalRecords.css";

function MedicalRecords() {

    const [records, setRecords] = useState([]);

    const [form, setForm] = useState({
        pet: "",
        diagnosis: "",
        medicine: "",
        date: "",
        notes: ""
    });


    // LOAD DATA FROM LOCAL STORAGE

    useEffect(() => {

        const savedRecords = localStorage.getItem("petRecords");

        if (savedRecords) {
            setRecords(JSON.parse(savedRecords));
        }

    }, []);


    // SAVE DATA TO LOCAL STORAGE

    useEffect(() => {

        localStorage.setItem("petRecords", JSON.stringify(records));

    }, [records]);



    const handleChange = (e) => {
        setForm({...form, [e.target.name]: e.target.value });
    };



    const handleSubmit = (e) => {

        e.preventDefault();

        const newRecord = {
            id: Date.now(),
            ...form
        };

        setRecords([...records, newRecord]);

        setForm({
            pet: "",
            diagnosis: "",
            medicine: "",
            date: "",
            notes: ""
        });

    };



    const deleteRecord = (id) => {

        const updated = records.filter(r => r.id !== id);

        setRecords(updated);

    };



    return (

        <
        div className = "records-container" >

        { /* VIDEO BACKGROUND */ }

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
        div className = "page-header" >

        <
        h1 > 📋Pet Medical Records < /h1>

        <
        p > Track your pet health history < /p>

        <
        /div>


        { /* FORM */ }

        <
        div className = "form-card" >

        <
        h2 > Add Medical Record < /h2>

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
        input name = "diagnosis"
        placeholder = "Diagnosis"
        value = { form.diagnosis }
        onChange = { handleChange }
        required /
        >

        <
        input name = "medicine"
        placeholder = "Medicine / Treatment"
        value = { form.medicine }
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
        textarea name = "notes"
        placeholder = "Additional Notes"
        value = { form.notes }
        onChange = { handleChange }
        />

        <
        button type = "submit" > Save Record < /button>

        <
        /form>

        <
        /div>



        { /* RECORD LIST */ }

        <
        div className = "records-grid" >

        {
            records.length === 0 && (

                <
                p style = {
                    { textAlign: "center", color: "#aaa" } } >
                No medical records yet <
                /p>

            )
        }

        {
            records.map((r) => (

                <
                div className = "record-card"
                key = { r.id } >

                <
                h3 > 🐾{ r.pet } < /h3>

                <
                p > < b > Diagnosis: < /b> {r.diagnosis}</p >

                <
                p > < b > Medicine: < /b> {r.medicine}</p >

                <
                p > < b > Date: < /b> {r.date}</p >

                { r.notes && < p > < b > Notes: < /b> {r.notes}</p > }

                <
                button className = "delete-btn"
                onClick = {
                    () => deleteRecord(r.id) } >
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

export default MedicalRecords;