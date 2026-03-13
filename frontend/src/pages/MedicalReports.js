import { useState, useEffect } from "react";
import "./MedicalReports.css";

function MedicalReports() {

    const [reports, setReports] = useState([]);

    const [form, setForm] = useState({
        pet: "",
        diagnosis: "",
        file: ""
    });

    useEffect(() => {

        const savedReports = localStorage.getItem("medical_reports");

        if (savedReports) {
            setReports(JSON.parse(savedReports));
        }

    }, []);

    useEffect(() => {
        localStorage.setItem("medical_reports", JSON.stringify(reports));
    }, [reports]);

    const handleChange = (e) => {

        if (e.target.name === "file") {

            const file = e.target.files[0];

            const reader = new FileReader();

            reader.onloadend = () => {

                setForm({
                    ...form,
                    file: reader.result
                });

            };

            if (file) {
                reader.readAsDataURL(file);
            }

        } else {

            setForm({
                ...form,
                [e.target.name]: e.target.value
            });

        }

    };

    const handleSubmit = (e) => {

        e.preventDefault();

        const newReport = {
            id: Date.now(),
            pet: form.pet,
            diagnosis: form.diagnosis,
            file: form.file
        };

        setReports([...reports, newReport]);

        setForm({
            pet: "",
            diagnosis: "",
            file: ""
        });

    };

    const deleteReport = (id) => {
        setReports(reports.filter((r) => r.id !== id));
    };

    return (

        <
        div className = "report-container" >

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
        h1 > 📄Pet Medical Reports < /h1> <
        p > Store and access your pet medical history < /p> <
        /div>

        { /* FORM */ } <
        div className = "form-card" >

        <
        h2 > Upload Medical Report < /h2>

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
        name = "diagnosis"
        placeholder = "Diagnosis / Treatment"
        value = { form.diagnosis }
        onChange = { handleChange }
        required /
        >

        <
        input type = "file"
        name = "file"
        accept = "image/*,.pdf"
        onChange = { handleChange }
        required /
        >

        <
        button type = "submit" >
        Upload Report <
        /button>

        <
        /form>

        <
        /div>

        { /* REPORT LIST */ } <
        div className = "report-grid" >

        {
            reports.map((report) => (

                <
                div className = "report-card"
                key = { report.id } >

                <
                h3 > 🐾{ report.pet } < /h3>

                <
                p > < b > Diagnosis: < /b> {report.diagnosis}</p >

                <
                div className = "report-actions" >

                <
                a href = { report.file }
                target = "_blank"
                rel = "noreferrer"
                className = "view-btn" >
                View <
                /a>

                <
                a href = { report.file }
                download className = "download-btn" >
                Download <
                /a>

                <
                button className = "delete-btn"
                onClick = {
                    () => deleteReport(report.id) } >
                Delete <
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

export default MedicalReports;