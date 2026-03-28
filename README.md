# Kidney for Tyrone Chambers

Helping find a life-saving kidney donor through technology, awareness, and community support.

---

## 🌐 Live Purpose

This project is a modern, responsive website built to help **Tyrone Chambers** find a living kidney donor.
It combines storytelling, donor education, and technology to increase visibility and connect potential donors with the proper medical channels.

---

## ❤️ Features

* 🎯 **Clear Call-to-Action** – Encourages visitors to become a donor
* 📖 **Personal Story Section** – Builds emotional connection
* 🧠 **Kidney Donation Education** – Explains process, safety, and impact
* 📝 **Donor Interest Form** – Captures potential donor information
* 🔗 **Hospital Intake Integration** – Direct link to official screening
* 📊 **Admin Dashboard** – View donor submissions in real time
* 📣 **Social Sharing Tools** – Spread awareness بسهولة
* 🎬 **Video Hero Section** – High-impact storytelling
* 🔍 **SEO Optimized** – Designed to rank on search engines

---

## 🖼️ Screenshots

> Add your screenshots inside a `/screenshots` folder and update paths below

### 🏠 Homepage

![Homepage](screenshots/homepage.png)

### ❤️ About Section

![About](screenshots/about.png)

### 📝 Donor Form

![Form](screenshots/form.png)

### 📊 Admin Dashboard

![Dashboard](screenshots/dashboard.png)

---

## 🛠️ Tech Stack

* **Frontend:** HTML, CSS, JavaScript
* **Backend (optional):** Firebase (Firestore)
* **Hosting:** Netlify / Vercel
* **Design:** Custom CSS (responsive layout)

---

## 🚀 Getting Started

### 1. Clone the Repository

```bash
git clone https://github.com/YOUR_USERNAME/kidney-for-tyrone.git
cd kidney-for-tyrone
```

---

### 2. Project Structure

```
kidney-for-tyrone/
│── index.html
│── styles.css
│── script.js
│── admin.html
│── /images
│── /screenshots
```

---

### 3. Run Locally

Simply open:

```bash
index.html
```

in your browser.

---

## 🔥 Firebase Setup (Optional – For Donor Tracking)

### 1. Create Project

Go to Firebase Console and create a new project.

---

### 2. Enable Firestore Database

* Go to **Build → Firestore Database**
* Click **Create Database**
* Start in test mode

---

### 3. Add Firebase Config

Update your `script.js`:

```javascript
const firebaseConfig = {
  apiKey: "YOUR_KEY",
  authDomain: "YOUR_PROJECT.firebaseapp.com",
  projectId: "YOUR_PROJECT",
};

firebase.initializeApp(firebaseConfig);
const db = firebase.firestore();
```

---

### 4. Deploy

Use one of the following:

* Drag & drop folder into Netlify
* Or deploy with Vercel

---

## 📊 Admin Dashboard

Access:

```
/admin.html
```

Features:

* View all donor submissions
* Real-time updates via Firestore

---

## 🔗 Hospital Integration

Replace this placeholder link in `index.html`:

```html
https://[TRANSPLANT-CENTER-LINK]
```

With the official transplant donor intake page.

---

## 🔍 SEO Optimization

This project includes:

* Meta tags
* Open Graph tags (social previews)
* Keyword targeting for:

  * Kidney donor
  * Organ donation
  * Living donor

---

## ⚠️ Disclaimer

This website is for awareness purposes only.

* All medical evaluations are handled by licensed professionals
* No financial compensation is involved in organ donation
* Always consult a certified transplant center

---

## 🤝 Contributing

If you'd like to improve this project:

1. Fork the repo
2. Create a new branch
3. Submit a pull request

---

## 📣 Support

The best way to help is to:

* Share the website
* Spread awareness
* Encourage others to learn about living donation

---

## 💬 Final Note

One share. One decision. One donor.

That’s all it takes to save a life.

---

## 📌 License

This project is open-source and available under the MIT License.
