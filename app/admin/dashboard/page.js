"use client";
import { useEffect, useState } from "react";

export default function Dashboard() {
const [donors, setDonors] = useState([]);


useEffect(() => {

const token = req.cookies.get("token")?.value;

console.log("TOKEN=");
console.log(token);
alert(token);

fetch("/api/admin/donors", {
headers: {
//Authorization: "Bearer " + localStorage.getItem("token")
Authorization: "Bearer " + token
}
})
.then(res => res.json())
.then(setDonors);
}, []);


return (
<div>
<h2>All Donors</h2>
{donors.map(d => (
<div key={d._id}>
{d.name} – {d.bloodGroup} – {d.mobile}
</div>
))}
</div>
);
}