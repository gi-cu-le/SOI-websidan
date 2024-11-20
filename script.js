// Hantera kontaktformulär
const contactForm = document.getElementById("contact-form");
contactForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const message = document.getElementById("message").value;

    console.log("Kontaktformulär skickat:");
    console.log(`Namn: ${name}, E-post: ${email}, Meddelande: ${message}`);
    alert("Tack för ditt meddelande!");
});

// Hantera bokningsformulär
const bookingForm = document.getElementById("booking-form");
bookingForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const serviceType = document.getElementById("service-type").value;
    const date = document.getElementById("date").value;
    const time = document.getElementById("time").value;

    console.log("Bokningsformulär skickat:");
    console.log(`Tjänst: ${serviceType}, Datum: ${date}, Tid: ${time}`);
    alert("Tack för din bokning!");
});
