import { useState, useEffect, useRef } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";
import "./Login.css";

function Login() {
    const navigate = useNavigate();
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [loading, setLoading] = useState(false);
    const [showPassword, setShowPassword] = useState(false);
    const videoRef = useRef(null);

    useEffect(() => {
        // Force video to play when component mounts (fixes blank on navigation)
        if (videoRef.current) {
            videoRef.current.load();
            videoRef.current.play().catch(() => {});
        }
        // Reset any body overflow that might have been set by other pages
        document.body.style.overflow = "";
        document.body.style.height = "";
    }, []);

    const handleLogin = async(e) => {
        e.preventDefault();
        setLoading(true);
        try {
            const res = await axios.post("http://127.0.0.1:5000/login", {
                email,
                password,
            });
            alert(res.data.message);
            navigate("/home");
        } catch (err) {
            alert("Invalid login credentials. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    return ( <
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
        span className = "brand-name" > PetCare < /span> < /
        div >

        <
        div className = "login-card" >

        <
        div className = "card-header" >
        <
        div className = "card-icon-wrap" > 🐾 < /div> <
        h1 className = "title" > Welcome Back < /h1> <
        p className = "subtitle" > Login to care
        for your pet < /p> < /
        div >

        <
        form onSubmit = { handleLogin }
        className = "login-form" >

        <
        div className = "input-group" >
        <
        label className = "input-label" > Email Address < /label> <
        div className = "input-wrapper" >
        <
        svg className = "input-icon"
        width = "18"
        height = "18"
        viewBox = "0 0 24 24"
        fill = "none"
        stroke = "currentColor"
        strokeWidth = "2" >
        <
        rect x = "2"
        y = "4"
        width = "20"
        height = "16"
        rx = "2" / >
        <
        path d = "m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" / >
        <
        /svg> <
        input type = "email"
        placeholder = "you@example.com"
        className = "input-field"
        value = { email }
        onChange = {
            (e) => setEmail(e.target.value)
        }
        required /
        >
        <
        /div> < /
        div >

        <
        div className = "input-group" >
        <
        label className = "input-label" > Password < /label> <
        div className = "input-wrapper" >
        <
        svg className = "input-icon"
        width = "18"
        height = "18"
        viewBox = "0 0 24 24"
        fill = "none"
        stroke = "currentColor"
        strokeWidth = "2" >
        <
        rect x = "3"
        y = "11"
        width = "18"
        height = "11"
        rx = "2"
        ry = "2" / >
        <
        path d = "M7 11V7a5 5 0 0 1 10 0v4" / >
        <
        /svg> <
        input type = { showPassword ? "text" : "password" }
        placeholder = "Enter your password"
        className = "input-field"
        value = { password }
        onChange = {
            (e) => setPassword(e.target.value)
        }
        required /
        >
        <
        button type = "button"
        className = "toggle-password"
        onClick = {
            () => setShowPassword(!showPassword)
        } > {
            showPassword ? ( <
                svg width = "16"
                height = "16"
                viewBox = "0 0 24 24"
                fill = "none"
                stroke = "currentColor"
                strokeWidth = "2" >
                <
                path d = "M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94" / >
                <
                path d = "M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19" / >
                <
                line x1 = "1"
                y1 = "1"
                x2 = "23"
                y2 = "23" / >
                <
                /svg>
            ) : ( <
                svg width = "16"
                height = "16"
                viewBox = "0 0 24 24"
                fill = "none"
                stroke = "currentColor"
                strokeWidth = "2" >
                <
                path d = "M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" / >
                <
                circle cx = "12"
                cy = "12"
                r = "3" / >
                <
                /svg>
            )
        } <
        /button> < /
        div > <
        /div>

        <
        div className = "form-meta" >
        <
        label className = "remember-label" >
        <
        input type = "checkbox"
        className = "remember-check" / >
        <
        span > Remember me < /span> < /
        label > <
        button type = "button"
        className = "forgot-link"
        onClick = {
            () => {}
        } > Forgot password ? < /button> < /
        div >

        <
        button type = "submit"
        className = "login-btn"
        disabled = { loading } > {
            loading ? ( <
                span className = "btn-loading" >
                <
                span className = "spinner" > < /span>
                Signing in ... <
                /span>
            ) : ( <
                span className = "btn-content" >
                Log In <
                svg width = "18"
                height = "18"
                viewBox = "0 0 24 24"
                fill = "none"
                stroke = "currentColor"
                strokeWidth = "2.5" >
                <
                path d = "M5 12h14M12 5l7 7-7 7" / >
                <
                /svg> < /
                span >
            )
        } <
        /button>

        <
        /form>

        <
        div className = "divider" >
        <
        span > < /span> <
        p > New to PetCare ? < /p> <
        span > < /span> < /
        div >

        <
        Link to = "/signup"
        className = "signup-link" >
        <
        button className = "signup-btn" >
        Create Free Account <
        /button> < /
        Link >

        <
        /div> < /
        div >
    );
}

export default Login;