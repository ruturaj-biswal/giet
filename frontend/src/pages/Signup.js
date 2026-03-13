import { useState, useEffect, useRef } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";
import "./Login.css";

function Signup() {

    const navigate = useNavigate();
    const videoRef = useRef(null);

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        if (videoRef.current) {
            videoRef.current.load();
            videoRef.current.play().catch(() => {});
        }
    }, []);

    const handleSignup = async(e) => {

        e.preventDefault();
        setLoading(true);

        try {

            const res = await axios.post("http://127.0.0.1:5000/signup", {
                name,
                email,
                password
            });

            alert(res.data.message);

            navigate("/");

        } catch (err) {

            alert("Signup failed. User may already exist.");

        } finally {

            setLoading(false);

        }

    };

    return (

        <
        div className = "login-container" >

        <
        video ref = { videoRef }
        autoPlay muted loop playsInline className = "video-bg" >
        <
        source src = "/video/pet-bg.mp4"
        type = "video/mp4" / >
        <
        /video>

        <
        div className = "overlay" > < /div>

        <
        div className = "brand-mark" >
        <
        span className = "brand-paw" > 🐾 < /span> <
        span className = "brand-name" > PetCare < /span> <
        /div>

        <
        div className = "login-card" >

        <
        div className = "card-header" >
        <
        div className = "card-icon-wrap" > 🐾 < /div> <
        h1 className = "title" > Create Account < /h1> <
        p className = "subtitle" > Join PetCare today < /p> <
        /div>

        <
        form onSubmit = { handleSignup }
        className = "login-form" >

        <
        div className = "input-group" >
        <
        label className = "input-label" > Full Name < /label> <
        div className = "input-wrapper" >
        <
        input type = "text"
        className = "input-field"
        placeholder = "Enter your name"
        value = { name }
        onChange = {
            (e) => setName(e.target.value) }
        required /
        >
        <
        /div> <
        /div>

        <
        div className = "input-group" >
        <
        label className = "input-label" > Email < /label> <
        div className = "input-wrapper" >
        <
        input type = "email"
        className = "input-field"
        placeholder = "you@example.com"
        value = { email }
        onChange = {
            (e) => setEmail(e.target.value) }
        required /
        >
        <
        /div> <
        /div>

        <
        div className = "input-group" >
        <
        label className = "input-label" > Password < /label> <
        div className = "input-wrapper" >
        <
        input type = "password"
        className = "input-field"
        placeholder = "Create password"
        value = { password }
        onChange = {
            (e) => setPassword(e.target.value) }
        required /
        >
        <
        /div> <
        /div>

        <
        button type = "submit"
        className = "login-btn"
        disabled = { loading } >
        { loading ? "Creating Account..." : "Sign Up" } <
        /button>

        <
        /form>

        <
        div className = "divider" >
        <
        span > < /span> <
        p > Already have an account ? < /p> <
        span > < /span> <
        /div>

        <
        Link to = "/" >
        <
        button className = "signup-btn" >
        Back to Login <
        /button> <
        /Link>

        <
        /div>

        <
        /div>

    );
}

export default Signup;