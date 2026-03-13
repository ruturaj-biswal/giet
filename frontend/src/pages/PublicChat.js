import { useState, useEffect } from "react";
import io from "socket.io-client";
import "./PublicChat.css";

const socket = io("http://localhost:5001");

function PublicChat() {

    const [name, setName] = useState("");
    const [joined, setJoined] = useState(false);
    const [message, setMessage] = useState("");
    const [messages, setMessages] = useState([]);

    useEffect(() => {

        socket.on("message", (data) => {
            setMessages(prev => [...prev, data]);
        });

    }, []);

    const joinChat = () => {
        if (name.trim() === "") return;
        setJoined(true);
    };

    const sendMessage = () => {

        if (message.trim() === "") return;

        const msg = {
            user: name,
            text: message
        };

        socket.send(msg);

        setMessage("");

    };

    return (

        <
        div className = "chat-container" >

        <
        video autoPlay muted loop playsInline className = "video-bg" >
        <
        source src = "/video/bggg.mp4"
        type = "video/mp4" / >
        <
        /video>

        <
        div className = "overlay" > < /div>

        {
            !joined ? (

                <
                div className = "join-card" >

                <
                h1 > 🐾Pet Owners Public Chat < /h1>

                <
                input placeholder = "Enter your name"
                value = { name }
                onChange = {
                    (e) => setName(e.target.value) }
                />

                <
                button onClick = { joinChat } >
                Join Chat <
                /button>

                <
                /div>

            ) : (

                <
                div className = "chat-card" >

                <
                h2 > 🐶Pet Owners Community Chat < /h2>

                <
                div className = "chat-box" >

                {
                    messages.map((msg, index) => ( <
                        div key = { index }
                        className = "msg" >
                        <
                        b > { msg.user } < /b>: {msg.text} <
                        /div>
                    ))
                }

                <
                /div>

                <
                div className = "chat-input" >

                <
                input value = { message }
                onChange = {
                    (e) => setMessage(e.target.value) }
                placeholder = "Type message..." /
                >

                <
                button onClick = { sendMessage } >
                Send <
                /button>

                <
                /div>

                <
                /div>

            )
        }

        <
        /div>

    );

}

export default PublicChat;