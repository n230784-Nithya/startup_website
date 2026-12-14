

const form = document.getElementById("bookingForm");

form.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("name").value;

    alert(
        "Thank you, " + name +
        "! Your request has been received in this demo. " +
        "Please connect a booking service to receive real enquiries."
    );
    form.reset();

});