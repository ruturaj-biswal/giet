import { useState } from "react";
import "./AdminDashboard.css";

function AdminDashboard() {

    const stats = [
        { title: "Total Pets", value: 128, icon: "🐶" },
        { title: "Registered Users", value: 340, icon: "👤" },
        { title: "Appointments", value: 76, icon: "📅" },
        { title: "Adoption Requests", value: 22, icon: "❤️" }
    ];

    const recentAdoptions = [
        { id: 1, pet: "Bruno", user: "Rahul", status: "Pending" },
        { id: 2, pet: "Kitty", user: "Priya", status: "Approved" },
        { id: 3, pet: "Rocky", user: "Amit", status: "Pending" }
    ];

    const recentAppointments = [
        { id: 1, pet: "Luna", doctor: "Dr. Sharma", date: "12 June" },
        { id: 2, pet: "Rocky", doctor: "Dr. Mehta", date: "14 June" }
    ];

    const [adoptions, setAdoptions] = useState(recentAdoptions);

    const approveAdoption = (id) => {
        const updated = adoptions.map((item) =>
            item.id === id ? {...item, status: "Approved" } : item
        );
        setAdoptions(updated);
    };

    return ( <
        div className = "admin-container" >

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
        div className = "admin-header" >
        <
        h1 > ⚙️Admin Dashboard < /h1> <
        p > Manage your pet medical platform < /p> <
        /div>

        { /* STATS */ }

        <
        div className = "stats-grid" >

        {
            stats.map((stat, index) => ( <
                div className = "stat-card"
                key = { index } >
                <
                div className = "stat-icon" > { stat.icon } < /div> <
                h2 > { stat.value } < /h2> <
                p > { stat.title } < /p> <
                /div>
            ))
        }

        <
        /div>

        { /* ADOPTION REQUESTS */ }

        <
        div className = "dashboard-section" >

        <
        h2 > 🐾Adoption Requests < /h2>

        <
        table className = "admin-table" >
        <
        thead >
        <
        tr >
        <
        th > Pet < /th> <
        th > User < /th> <
        th > Status < /th> <
        th > Action < /th> <
        /tr> <
        /thead>

        <
        tbody > {
            adoptions.map((item) => ( <
                tr key = { item.id } >
                <
                td > { item.pet } < /td> <
                td > { item.user } < /td> <
                td > { item.status } < /td> <
                td > {
                    item.status === "Pending" && ( <
                        button className = "approve-btn"
                        onClick = {
                            () => approveAdoption(item.id) } >
                        Approve <
                        /button>
                    )
                } <
                /td> <
                /tr>
            ))
        } <
        /tbody> <
        /table>

        <
        /div>

        { /* APPOINTMENTS */ }

        <
        div className = "dashboard-section" >

        <
        h2 > 📅Recent Appointments < /h2>

        <
        table className = "admin-table" >
        <
        thead >
        <
        tr >
        <
        th > Pet < /th> <
        th > Doctor < /th> <
        th > Date < /th> <
        /tr> <
        /thead>

        <
        tbody > {
            recentAppointments.map((item) => ( <
                tr key = { item.id } >
                <
                td > { item.pet } < /td> <
                td > { item.doctor } < /td> <
                td > { item.date } < /td> <
                /tr>
            ))
        } <
        /tbody> <
        /table>

        <
        /div>

        <
        /div>
    );
}

export default AdminDashboard;