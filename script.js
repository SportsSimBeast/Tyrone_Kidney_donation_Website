function openForm() {
    document.getElementById("donorForm").style.display = "block";
}


// Step B: Firebase Config (replace with your keys)
const firebaseConfig = {
  apiKey: "YOUR_KEY",
  authDomain: "YOUR_PROJECT.firebaseapp.com",
  projectId: "YOUR_PROJECT",
};

firebase.initializeApp(firebaseConfig);
const db = firebase.firestore();

function submitForm() {
    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const phone = document.getElementById("phone").value;

    db.collection("donors").add({
        name,
        email,
        phone,
        timestamp: new Date()
    }).then(() => {
        alert("Thank you! We will contact you soon.");
    });
}

function shareFacebook() {
    window.open("https://www.facebook.com/sharer/sharer.php?u=" + window.location.href);
}

function shareTwitter() {
    window.open("https://twitter.com/intent/tweet?text=Help save Tyrone Chambers! " + window.location.href);
}

function copyLink() {
    navigator.clipboard.writeText(window.location.href);
    alert("Link copied!");
}