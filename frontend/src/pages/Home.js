import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Home.css";


const features = [{
        icon: "🩺",
        title: "Vet Appointments",
        desc: "Book trusted veterinarians with real-time availability.",
        color: "#e76f51",
        link: "/appointments"
    },

    {
        icon: "📋",
        title: "Medical Records",
        desc: "Secure access to your pet treatment history.",
        color: "#2a9d8f",
        link: "/records"
    },

    {
        icon: "📹",
        title: "Video Consultation",
        desc: "Connect with certified veterinarians through secure video calls for instant pet care advice.",
        color: "#3a86ff",
        link: "/video-consultation"
    },

    {
        icon: "🤖",
        title: "AI Symptom Checker",
        desc: "Describe your pet symptoms and get instant health advice.",
        color: "#27ae60",
        link: "/ai-checker",
    },
    {
        icon: "🐶",
        title: "Pet Profiles",
        desc: "Manage all your pets in one beautifully organized dashboard.",
        color: "#f4a261",
        link: "/pets"
    },

    {
        icon: "🚑",
        title: "Emergency Vet",
        desc: "Locate the nearest open veterinary clinic instantly.",
        color: "#e63946",
        link: "/emergency"
    },
    {
        icon: "💬",
        title: "Pet Owners Community",
        desc: "Chat with other pet owners and share experiences.",
        color: "#2ecc71",
        link: "/community-chat"
    },
    {
        icon: "💊",
        title: "Vaccination Reminder",
        desc: "Get reminders so your pet never misses a vaccine.",
        color: "#6a4c93",
        link: "/vaccination"
    },

    {
        icon: "👨‍⚕️",
        title: "Vet Profiles",
        desc: "Browse experienced veterinarians and specialists.",
        color: "#43aa8b",
        link: "/vets"
    },

    {
        icon: "📄",
        title: "Medical Reports",
        desc: "Upload and manage pet medical reports securely.",
        color: "#577590",
        link: "/medical-reports"
    },

    {
        icon: "📍",
        title: "Nearby Clinics",
        desc: "Find veterinary clinics and hospitals near your location instantly.",
        color: "#f94144",
        link: "/nearby-clinics"
    },

    {
        icon: "💬",
        title: "Chat with Vet",
        desc: "Consult veterinary experts instantly via chat.",
        color: "#4cc9f0",
        link: "/chat"
    },

    {
        icon: "🐾",
        title: "Pet Care Tips",
        desc: "Learn nutrition, grooming, and health care tips for your pets.",
        color: "#90be6d",
        link: "/pet-care-tips"
    },

    {
        icon: "🐶",
        title: "Pet Adoption",
        desc: "Find loving homes for pets and adopt your new companion.",
        color: "#ffb703",
        link: "/adoption"
    },

    {
        icon: "📊",
        title: "Admin Dashboard",
        desc: "Admins can manage pets, doctors, appointments, and analytics.",
        color: "#8e44ad",
        link: "/admin"
    }
];

function AnimatedCounter({ target, suffix = "" }) {

    const [count, setCount] = useState(0);
    const ref = useRef(null);
    const started = useRef(false);

    useEffect(() => {

        const observer = new IntersectionObserver(([entry]) => {
            if (entry.isIntersecting && !started.current) {

                started.current = true;
                let start = 0;
                const duration = 1800;

                const step = (timestamp) => {
                    if (!start) start = timestamp;

                    const progress = Math.min((timestamp - start) / duration, 1);
                    const ease = 1 - Math.pow(1 - progress, 3);

                    setCount(Math.floor(ease * target));

                    if (progress < 1) requestAnimationFrame(step);
                };

                requestAnimationFrame(step);

            }
        }, { threshold: 0.5 });

        if (ref.current) observer.observe(ref.current);

        return () => observer.disconnect();

    }, [target]);

    return ( <
        span ref = { ref } > { count.toLocaleString() } { suffix } <
        /span>
    );

}

function Home() {

    const navigate = useNavigate();

    const [scrolled, setScrolled] = useState(false);
    const [activeCard, setActiveCard] = useState(null);

    useEffect(() => {

        const handleScroll = () => setScrolled(window.scrollY > 60);

        window.addEventListener("scroll", handleScroll);

        return () => window.removeEventListener("scroll", handleScroll);

    }, []);

    return (

        <
        div className = "home-container" >

        { /* VIDEO BACKGROUND */ }

        <
        video autoPlay muted loop playsInline className = "video-bg" >
        <
        source src = "/video/pet-bgg.mp4"
        type = "video/mp4" / >
        <
        /video>

        <
        div className = "overlay" > < /div>

        { /* NAVBAR */ }

        <
        nav className = { "navbar" + (scrolled ? " navbar-scrolled" : "") } >

        <
        div className = "nav-logo" >
        <
        span className = "logo-paw" > 🐾 < /span> <
        span className = "logo-text" > PetCare < /span> < /
        div >

        <
        div className = "nav-links" >
        <
        a href = "#services" > Services < /a> <
        a href = "#contact" > Contact < /a> < /
        div >

        <
        button className = "nav-cta" > Get Started < /button>

        <
        /nav>

        { /* HERO */ }

        <
        section className = "hero" >

        <
        div className = "hero-badge" >
        <
        span className = "badge-dot" > < /span>
        Trusted by 50, 000 + pet owners <
        /div>

        <
        h1 className = "hero-title" >
        Modern Healthcare < br / >
        <
        span className = "gradient-text" >
        for your Pets < /span> < /
        h1 >

        <
        p className = "hero-sub" >
        One seamless platform
        for veterinary appointments,
        AI health insights, and your pet 's complete medical journey. < /
        p >

        <
        div className = "hero-buttons" >

        <
        button className = "btn-primary" >
        <
        span > Add Your Pet < /span> < /
        button >

        <
        button className = "btn-secondary" >
        Book Appointment <
        /button>

        <
        /div>

        <
        /section>

        { /* FEATURES */ }

        <
        section className = "features"
        id = "services" >

        <
        div className = "section-header" >

        <
        span className = "section-tag" > What We Offer < /span>

        <
        h2 >
        Everything your pet needs < br / >
        <
        em > all in one place < /em> < /
        h2 >

        <
        /div>

        <
        div className = "feature-grid" >

        {
            features.map((f, i) => (

                <
                div key = { i }
                className = { "feature-card" + (activeCard === i ? " active" : "") }
                style = {
                    { "--accent": f.color, cursor: f.link ? "pointer" : "default" }
                }
                onMouseEnter = {
                    () => setActiveCard(i)
                }
                onMouseLeave = {
                    () => setActiveCard(null)
                }
                onClick = {
                    () => f.link && navigate(f.link)
                } >

                <
                div className = "card-icon" > { f.icon } < /div>

                <
                h3 > { f.title } < /h3>

                <
                p > { f.desc } < /p>

                <
                /div>

            ))
        }

        <
        /div>

        <
        /section>

        { /* STATS */ }

        <
        section className = "stats-bar" >

        <
        div className = "stat-item" >
        <
        div className = "stat-number" >
        <
        AnimatedCounter target = { 50000 }
        suffix = "+" / >
        <
        /div> <
        div className = "stat-label" > Happy Pets < /div> < /
        div >

        <
        div className = "stat-item" >
        <
        div className = "stat-number" >
        <
        AnimatedCounter target = { 1200 }
        suffix = "+" / >
        <
        /div> <
        div className = "stat-label" > Verified Vets < /div> < /
        div >

        <
        div className = "stat-item" >
        <
        div className = "stat-number" >
        <
        AnimatedCounter target = { 98 }
        suffix = "%" / >
        <
        /div> <
        div className = "stat-label" > Satisfaction Rate < /div> < /
        div >

        <
        /section>

        { /* FOOTER */ }

        <
        footer className = "footer"
        id = "contact" >

        <
        div className = "footer-inner" >

        <
        div className = "footer-brand" >
        <
        span > 🐾PetCare Medical < /span> <
        p > Compassionate care powered by technology. < /p> < /
        div >

        <
        div className = "footer-links" >
        <
        a href = "#" > Privacy Policy < /a> <
        a href = "#" > Terms of Service < /a> <
        a href = "#" > Support < /a> < /
        div >

        <
        /div>

        <
        div className = "footer-bottom" >
        <
        p > ©2026 PetCare Medical Platform.All rights reserved. < /p> < /
        div >

        <
        /footer>

        <
        /div>

    );

}

export default Home;