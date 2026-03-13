import { useState } from "react";
import "./PetProfile.css";

function PetProfile() {

    const [pets, setPets] = useState([{
        id: 1,
        pet_name: "Bruno",
        type: "Dog",
        breed: "Labrador",
        age: 3,
        weight: 20
    }]);

    const [form, setForm] = useState({
        pet_name: "",
        type: "",
        breed: "",
        age: "",
        weight: ""
    });

    const [editId, setEditId] = useState(null);

    const handleChange = (e) => {
        setForm({...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        if (editId) {
            setPets(
                pets.map(pet =>
                    pet.id === editId ? {...form, id: editId } : pet
                )
            );
            setEditId(null);
        } else {

            setPets([
                ...pets,
                {...form, id: Date.now() }
            ]);

        }

        setForm({
            pet_name: "",
            type: "",
            breed: "",
            age: "",
            weight: ""
        });

    };

    const handleEdit = (pet) => {
        setForm(pet);
        setEditId(pet.id);
    };

    const handleDelete = (id) => {
        setPets(pets.filter(pet => pet.id !== id));
    };

    return (

        <
        div className = "pet-container" >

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
        h1 > 🐾My Pet Profiles < /h1> <
        p > Manage all your pets in one dashboard < /p>

        <
        /div>

        { /* ADD PET FORM */ }

        <
        div className = "form-card" >

        <
        h2 > { editId ? "Edit Pet" : "Add New Pet" } < /h2>

        <
        form onSubmit = { handleSubmit } >

        <
        input name = "pet_name"
        placeholder = "Pet Name"
        value = { form.pet_name }
        onChange = { handleChange }
        required /
        >

        <
        input name = "type"
        placeholder = "Pet Type (Dog/Cat)"
        value = { form.type }
        onChange = { handleChange }
        required /
        >

        <
        input name = "breed"
        placeholder = "Breed"
        value = { form.breed }
        onChange = { handleChange }
        required /
        >

        <
        input name = "age"
        placeholder = "Age"
        type = "number"
        value = { form.age }
        onChange = { handleChange }
        required /
        >

        <
        input name = "weight"
        placeholder = "Weight (kg)"
        type = "number"
        value = { form.weight }
        onChange = { handleChange }
        required /
        >

        <
        button type = "submit" >

        { editId ? "Update Pet" : "Add Pet" }

        <
        /button>

        <
        /form>

        <
        /div>

        { /* PET CARDS */ }

        <
        div className = "pet-grid" >

        {
            pets.map((pet) => (

                <
                div className = "pet-card"
                key = { pet.id } >

                <
                h3 > 🐕{ pet.pet_name } < /h3>

                <
                p > < b > Type: < /b> {pet.type}</p >
                <
                p > < b > Breed: < /b> {pet.breed}</p >
                <
                p > < b > Age: < /b> {pet.age}</p >
                <
                p > < b > Weight: < /b> {pet.weight} kg</p >

                <
                div className = "pet-actions" >

                <
                button className = "edit-btn"
                onClick = {
                    () => handleEdit(pet) } >
                Edit <
                /button>

                <
                button className = "delete-btn"
                onClick = {
                    () => handleDelete(pet.id) } >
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

export default PetProfile;