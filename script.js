const medicines = [
{
name:"Paracetamol 650",
pharmacy:"Apollo Pharmacy",
price:"₹35",
location:"Hyderabad",
phone:"9876543210",
status:"Available"
},
{
name:"Dolo 650",
pharmacy:"MedPlus",
price:"₹32",
location:"Madanapalle",
phone:"9876500001",
status:"Available"
},
{
name:"Azithromycin 500",
pharmacy:"Care Pharmacy",
price:"₹120",
location:"Guntur",
phone:"9876500002",
status:"Out of Stock"
},
{
name:"Amoxicillin 500",
pharmacy:"Apollo Pharmacy",
price:"₹95",
location:"Tirupati",
phone:"9876500003",
status:"Available"
},
{
name:"Cetirizine",
pharmacy:"Wellness Pharmacy",
price:"₹45",
location:"Nellore",
phone:"9876500004",
status:"Available"
},
{
name:"Omeprazole",
pharmacy:"Health Plus",
price:"₹75",
location:"Kurnool",
phone:"9876500005",
status:"Out of Stock"
},
{
name:"Vitamin C",
pharmacy:"Life Care",
price:"₹60",
location:"Kadapa",
phone:"9876500006",
status:"Available"
},
{
name:"Ibuprofen",
pharmacy:"Apollo Pharmacy",
price:"₹40",
location:"Anantapur",
phone:"9876500007",
status:"Available"
}
];

const container = document.getElementById("medicineContainer");

function displayMedicines(data){

container.innerHTML="";

data.forEach((item)=>{

container.innerHTML+=`

<div class="medicine-card">

<h3>${item.name}</h3>

<p><b>🏥 Pharmacy :</b> ${item.pharmacy}</p>

<p><b>💰 Price :</b> ${item.price}</p>

<p><b>📍 Location :</b> ${item.location}</p>

<p><b>📞 Phone :</b> ${item.phone}</p>

<p class="${item.status=="Available"?"available":"out"}">

${item.status}

</p>

<button onclick="viewMedicine('${item.name}')">

View Details

</button>

</div>

`;

});

}

displayMedicines(medicines);

// Search

function searchMedicine(){

let value=document.getElementById("searchInput").value.toLowerCase();

let result=medicines.filter((item)=>

item.name.toLowerCase().includes(value)

||

item.location.toLowerCase().includes(value)

||

item.pharmacy.toLowerCase().includes(value)

);

displayMedicines(result);

}

// View Details

function viewMedicine(name){

let med=medicines.find(m=>m.name===name);

alert(

"Medicine : "+med.name+

"\n\nPharmacy : "+med.pharmacy+

"\nPrice : "+med.price+

"\nLocation : "+med.location+

"\nPhone : "+med.phone+

"\nStatus : "+med.status

);

}

// Request Form

const form=document.getElementById("requestForm");

form.addEventListener("submit",function(e){

e.preventDefault();

alert("✅ Your medicine request has been submitted successfully!");

form.reset();

});