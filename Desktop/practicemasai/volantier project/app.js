import { auth, db } from "./firebase-config.js";
import { signInWithPopup, GoogleAuthProvider, signOut, onAuthStateChanged } from "https://www.gstatic.com/firebasejs/11.0.1/firebase-auth.js";
import { collection, getDocs } from "https://www.gstatic.com/firebasejs/11.0.1/firebase-firestore.js";

const loginBtn = document.getElementById("loginBtn");
const logoutBtn = document.getElementById("logoutBtn");
const opportunitiesSection = document.getElementById("opportunities");

const provider = new GoogleAuthProvider();

// Login
loginBtn.addEventListener("click", async () => {
  try {
    await signInWithPopup(auth, provider);
  } catch (error) {
    console.error("Login error:", error);
  }
});

// Logout
logoutBtn.addEventListener("click", async () => {
  await signOut(auth);
});

// Auth state listener
onAuthStateChanged(auth, (user) => {
  if (user) {
    loginBtn.style.display = "none";
    logoutBtn.style.display = "inline-block";
    loadOpportunities();
  } else {
    loginBtn.style.display = "inline-block";
    logoutBtn.style.display = "none";
    opportunitiesSection.innerHTML = "<p>Please log in to view opportunities.</p>";
  }
});

// Load opportunities from Firestore
async function loadOpportunities() {
  opportunitiesSection.innerHTML = "<p>Loading...</p>";
  try {
    const querySnapshot = await getDocs(collection(db, "opportunities"));
    opportunitiesSection.innerHTML = "";
    querySnapshot.forEach((doc) => {
      const opp = doc.data();
      const card = document.createElement("div");
      card.className = "card";
      card.innerHTML = `<h3>${opp.title}</h3><p>${opp.description}</p>`;
      opportunitiesSection.appendChild(card);
    });
  } catch (error) {
    console.error("Error loading opportunities:", error);
  }
}
