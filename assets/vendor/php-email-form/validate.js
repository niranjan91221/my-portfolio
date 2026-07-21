// (function () {
//     "use strict";

//     emailjs.init({
//         publicKey: "qx53iCuS_LXY9w0pw"
//     });

//     const form = document.querySelector(".php-email-form");

//     form.addEventListener("submit", function (e) {

//         e.preventDefault();

//         emailjs.send(
//             "YOUR_SERVICE_ID",
//             "YOUR_TEMPLATE_ID",
//             {
//                 name: document.getElementById("name-field").value,
//                 email: document.getElementById("email-field").value,
//                 subject: document.getElementById("subject-field").value,
//                 message: document.getElementById("message-field").value,
//             }
//         )
//         .then(function () {
//             alert("Message sent successfully!");

//             form.reset();
//         })
//         .catch(function (error) {
//             console.log(error);

//             alert("Failed to send message.");
//         });

//     });

// })();