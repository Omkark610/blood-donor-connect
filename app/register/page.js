"use client";
import { useState } from "react";
import "./register.css";


export default function Register() {
const [form, setForm] = useState({});


const submit = async () => {
await fetch("/api/donors", {
method: "POST",
body: JSON.stringify(form),
});
alert("Donor Registered Successfully, Thank you for Registering.");
};


return (
<div className="container">
<div className="card">
<h2>Blood Donor Registration</h2>


<input placeholder="Name" onChange={e=>setForm({...form,name:e.target.value})} />
<input placeholder="Mobile" onChange={e=>setForm({...form,mobile:e.target.value})} />
<input placeholder="Location" onChange={e=>setForm({...form,location:e.target.value})} />
<input placeholder="Blood Group" onChange={e=>setForm({...form,bloodGroup:e.target.value})} />
<input placeholder="Email (optional)" onChange={e=>setForm({...form,email:e.target.value})} />

<h3 className="h3-cust">Last Donated:</h3>
<input type="date" onChange={e=>setForm({...form,lastDonated:e.target.value})} />


<button onClick={submit}>Register</button>
</div>
</div>
);
}
