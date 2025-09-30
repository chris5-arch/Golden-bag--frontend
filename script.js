// Import Firebase
import { initializeApp } from "https://www.gstatic.com/firebasejs/12.3.0/firebase-app.js";
import { getFirestore, doc, getDoc } from "https://www.gstatic.com/firebasejs/12.3.0/firebase-firestore.js";

// Config
const firebaseConfig = {
  apiKey: "AIzaSyDiu7YFxgqa1zgPjVYfVPidHDE2kQBpUXM",
  authDomain: "golden-bag-603e4.firebaseapp.com",
  projectId: "golden-bag-603e4",
  storageBucket: "golden-bag-603e4.firebasestorage.app",
  messagingSenderId: "339793368421",
  appId: "1:339793368421:web:959d67b4bf0a2644be3d8c",
  measurementId: "G-XMBPMM7ZNW"
};

// Init
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

// Load data
async function loadSettings() {
  const snap = await getDoc(doc(db, "settings", "main"));
  if (snap.exists()) {
    const data = snap.data();

    const launchTime = data.launch || "Coming Soon";
    const ca = data.ca || "Coming Soon";
    const buyLink = data.buy || "#";
    const tg = data.tg || "#";
    const tw = data.tw || "#";

    document.getElementById("contract-address").innerText = ca;
    document.getElementById("buy-button").href = buyLink;
    document.getElementById("telegram-link").href = tg;
    document.getElementById("twitter-link").href = tw;

    // Countdown
    if (launchTime !== "Coming Soon") {
      let countdownDate = new Date(launchTime).getTime();
      let timerInterval = setInterval(() => {
        let now = new Date().getTime();
        let distance = countdownDate - now;
        let timerEl = document.getElementById("launch-timer");

        if (distance < 0) {
          clearInterval(timerInterval);
          timerEl.innerText = "Launched!";
          document.getElementById("buy-button").style.display = "inline-block";
        } else {
          let days = Math.floor(distance / (1000 * 60 * 60 * 24));
          let hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
          let minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
          let seconds = Math.floor((distance % (1000 * 60)) / 1000);
          timerEl.innerText = `${days}d ${hours}h ${minutes}m ${seconds}s`;
        }
      }, 1000);
    }
  }
}
loadSettings();

// Copy CA
document.getElementById("copy-ca").addEventListener("click", () => {
  const ca = document.getElementById("contract-address").innerText;
  navigator.clipboard.writeText(ca);
  alert("CA copied: " + ca);
});
tyle.display = "none";

  countdownInterval = setInterval(() => {
    const now = Date.now();
    const dist = target - now;
    if (dist <= 0) {
      clearInterval(countdownInterval);
      timerEl.innerText = "Launched!";
      buyBtn.style.display = "inline-block";
      return;
    }
    const days = Math.floor(dist / (1000*60*60*24));
    const hours = Math.floor((dist % (1000*60*60*24)) / (1000*60*60));
    const minutes = Math.floor((dist % (1000*60*60)) / (1000*60));
    const seconds = Math.floor((dist % (1000*60)) / 1000);
    timerEl.innerText = `${days}d ${hours}h ${minutes}m ${seconds}s`;
  }, 1000);
}

// Copy CA button
document.getElementById("copy-ca").addEventListener("click", () => {
  const caText = document.getElementById('contract-address').innerText;
  navigator.clipboard.writeText(caText).then(() => {
    alert("CA copied: " + caText);
  });
});
