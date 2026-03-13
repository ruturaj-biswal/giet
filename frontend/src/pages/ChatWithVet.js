import { useState, useEffect } from "react";
import "./ChatWithVet.css";

function ChatWithVet() {

    const vets = [
        { id: 1, name: "Dr. John Smith", specialization: "Pet Surgery" },
        { id: 2, name: "Dr. Lisa Brown", specialization: "Skin Specialist" },
        { id: 3, name: "Dr. Alex Green", specialization: "General Vet" }
    ];

    const [selectedVet, setSelectedVet] = useState(vets[0]);
    const [message, setMessage] = useState("");
    const [messages, setMessages] = useState([]);

    useEffect(() => {

        const saved = localStorage.getItem("vet_chat");

        if (saved) {
            setMessages(JSON.parse(saved));
        }

    }, []);

    useEffect(() => {
        localStorage.setItem("vet_chat", JSON.stringify(messages));
    }, [messages]);

    const sendMessage = () => {

        if (message.trim() === "") return;

        const newMessage = {
            id: Date.now(),
            sender: "user",
            text: message,
            vet: selectedVet.name
        };

        setMessages([...messages, newMessage]);
        setMessage("");

        setTimeout(() => {

            const reply = {
                id: Date.now() + 1,
                sender: "vet",
                text: "Thanks for contacting. Please describe your pet symptoms clearly.",
                vet: selectedVet.name
            };

            setMessages((prev) => [...prev, reply]);

        }, 1200);

    };

    const vetMessages = messages.filter(
        (msg) => msg.vet === selectedVet.name
    );

    return (

        <
        div className = "chat-container" >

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
        div className = "chat-header" >
        <
        h1 > 💬Chat with Vet < /h1> <
        p > Consult veterinary experts instantly < /p> <
        /div>

        <
        div className = "chat-layout" >

        { /* VET LIST */ } <
        div className = "vet-list" >

        <
        h3 > Available Vets < /h3>

        {
            vets.map((vet) => (

                <
                div key = { vet.id }
                className = { `vet-item ${selectedVet.id === vet.id ? "active" : ""}` }
                onClick = {
                    () => setSelectedVet(vet) } >
                🧑‍⚕️{ vet.name } <
                span > { vet.specialization } < /span> <
                /div>

            ))
        }

        <
        /div>

        { /* CHAT BOX */ } <
        div className = "chat-box" >

        <
        div className = "chat-messages" >

        {
            vetMessages.map((msg) => (

                <
                div key = { msg.id }
                className = { `chat-bubble ${msg.sender === "user" ? "user" : "vet"}` } >
                { msg.text } <
                /div>

            ))
        }

        <
        /div>

        { /* INPUT */ } <
        div className = "chat-input" >

        <
        input type = "text"
        placeholder = "Type your message..."
        value = { message }
        onChange = {
            (e) => setMessage(e.target.value) }
        />

        <
        button onClick = { sendMessage } >
        Send <
        /button>

        <
        /div>

        <
        /div>

        <
        /div>

        <
        /div>

    );

}

export default ChatWithVet;