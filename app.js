// Import Firebase modules
import { initializeApp } from "https://www.gstatic.com/firebasejs/12.6.0/firebase-app.js";
import { getDatabase, ref, set } from "https://www.gstatic.com/firebasejs/12.6.0/firebase-database.js";

// 🔥 Firebase configuration 
const firebaseConfig = {
  apiKey: "AIzaSyCaC_NXOTPJX8e1TCwwo6UeF6DTuNY_FpA",
  authDomain: "fir-register-47886.firebaseapp.com",
  projectId: "fir-register-47886",
  storageBucket: "fir-register-47886.firebasestorage.app",
  messagingSenderId: "224810032318",
  appId: "1:224810032318:web:15cbb64fe34c75f7ea92ef",
  measurementId: "G-S6XBYDMB1V"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const database = getDatabase(app);

// ✅ Register function (accessible from HTML)
window.registerUser = function () {

  // Get input values
  const username = document.getElementById("username").value.trim();
  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value;
  const repassword = document.getElementById("Repassword").value;
  const msg = document.getElementById("msg");

  // Validation
  if (username === "" || email === "" || password === "" || repassword === "") {
    msg.style.color = "red";
    msg.innerText = "All fields are required!";
    return;
  }

  if (password !== repassword) {
    msg.style.color = "red";
    msg.innerText = "Passwords do not match!";
    return;
  }

  // Store data in Firebase Realtime Database
  set(ref(database, "users/" + username), {
    username: username,
    email: email,
    password: password
  })
  .then(() => {
    msg.style.color = "green";
    msg.innerText = "Registration successful!";

    // Clear inputs
    document.getElementById("username").value = "";
    document.getElementById("email").value = "";
    document.getElementById("password").value = "";
    document.getElementById("Repassword").value = "";
  })
  .catch((error) => {
    msg.style.color = "red";
    msg.innerText = error.message;
  });
};
