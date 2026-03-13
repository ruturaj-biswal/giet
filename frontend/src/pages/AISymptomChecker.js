import { useState } from "react";
import "./AISymptomChecker.css";

function AISymptomChecker() {

    const [messages, setMessages] = useState([{
        sender: "bot",
        text: "Hello 👋 I'm your AI Pet Health Assistant. Tell me your pet symptoms."
    }]);

    const [input, setInput] = useState("");

    const checkSymptoms = (text) => {

        const msg = text.toLowerCase();

        if (msg.includes("vomit") || msg.includes("vomiting"))
            return "Possible stomach infection. Keep your pet hydrated and visit a vet.";

        if (msg.includes("fever"))
            return "Your pet might have an infection. Please check temperature and consult a vet.";

        if (msg.includes("not eating") || msg.includes("loss of appetite"))
            return "Loss of appetite could indicate digestive issues or infection.";

        if (msg.includes("cough"))
            return "Coughing may be a respiratory infection.";

        if (msg.includes("injury"))
            return "Clean the wound and visit the nearest vet clinic immediately.";

        return "I recommend consulting a veterinarian for accurate diagnosis.";
    };

    const sendMessage = () => {

        if (input.trim() === "") return;

        const userMessage = {
            sender: "user",
            text: input
        };

        const botReply = {
            sender: "bot",
            text: checkSymptoms(input)
        };

        setMessages([...messages, userMessage, botReply]);
        setInput("");
    };

    return ( <
        div className = "ai-container" >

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
        div className = "chat-card" >

        <
        h1 > 🤖AI Pet Symptom Checker < /h1> <
        p > Describe your pet symptoms to get instant guidance < /p>

        <
        div className = "chat-box" >

        {
            messages.map((msg, index) => ( <
                div key = { index }
                className = { msg.sender === "user" ? "msg user" : "msg bot" } >
                { msg.text } <
                /div>
            ))
        }

        <
        /div>

        <
        div className = "chat-input" >

        <
        input type = "text"
        placeholder = "Enter pet symptoms..."
        value = { input }
        onChange = {
            (e) => setInput(e.target.value) }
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
    );
}

export default AISymptomChecker;