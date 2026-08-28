// ===============================
// Welcome Message
// ===============================

window.onload = function () {
    console.log("Welcome to WanderNest 🌍");
};

// ===============================
// Book Package
// ===============================

function bookPackage(packageName) {
    alert("🎉 You selected the " + packageName + "!\n\nOur travel expert will contact you shortly.");
}

// ===============================
// Contact Form
// ===============================

const contactForm = document.getElementById("contactForm");

if(contactForm){

contactForm.addEventListener("submit",function(e){

e.preventDefault();

let name=document.getElementById("name").value.trim();

let email=document.getElementById("email").value.trim();

let subject=document.getElementById("subject").value.trim();

let message=document.getElementById("message").value.trim();

if(name=="" || email=="" || subject=="" || message==""){

alert("Please fill all fields.");

return;

}

alert("✅ Thank you, "+name+"!\n\nYour message has been sent successfully.");

this.reset();

});

}

// ===============================
// Destination Search
// ===============================

const search=document.getElementById("searchInput");

if(search){

search.addEventListener("keyup",function(){

let value=this.value.toLowerCase();

let cards=document.querySelectorAll(".card");

cards.forEach(function(card){

let title=card.querySelector("h3").innerText.toLowerCase();

if(title.includes(value)){

card.style.display="block";

}

else{

card.style.display="none";

}

});

});

}

// ===============================
// Scroll to Top Button
// ===============================

const topBtn=document.createElement("button");

topBtn.innerHTML="⬆";

topBtn.id="topBtn";

document.body.appendChild(topBtn);

topBtn.style.position="fixed";
topBtn.style.bottom="25px";
topBtn.style.right="25px";
topBtn.style.width="50px";
topBtn.style.height="50px";
topBtn.style.border="none";
topBtn.style.borderRadius="50%";
topBtn.style.background="#0ea5e9";
topBtn.style.color="white";
topBtn.style.fontSize="20px";
topBtn.style.cursor="pointer";
topBtn.style.display="none";

window.addEventListener("scroll",function(){

if(window.scrollY>300){

topBtn.style.display="block";

}
else{

topBtn.style.display="none";

}

});

topBtn.onclick=function(){

window.scrollTo({

top:0,

behavior:"smooth"

});

};