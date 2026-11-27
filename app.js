  // Import the functions you need from the SDKs you need
  import { initializeApp } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-app.js";
  // TODO: Add SDKs for Firebase products that you want to use
  // https://firebase.google.com/docs/web/setup#available-libraries

  // Your web app's Firebase configuration
  const firebaseConfig = {
    apiKey: "AIzaSyCbckP_imPgs3WUIvlQMETqGQWwSYagaLg",
    authDomain: "test26-11a.firebaseapp.com",
    projectId: "test26-11a",
    storageBucket: "test26-11a.firebasestorage.app",
    messagingSenderId: "177018862224",
    appId: "1:177018862224:web:67df8016d0e567ba4b3615"
  };

  // Initialize Firebase
  const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

const sendBtn = document.getElementById("sendBtn");
const nickname = document.getElementById("nickname");
const message = document.getElementById("message");
const chatArea = document.getElementById("chatArea");

sendBtn.addEventListener("click", async () => {

    const name = nickname.value.trim();
    const text = message.value.trim();

    if (!name || !text) {
        alert("ニックネームとメッセージを入力してください");
        return;
    }

    await addDoc(collection(db, "messages"), {
        nickname: name,
        message: text,
        createdAt: serverTimestamp()
    });

    message.value = "";
});

const q = query(
    collection(db, "messages"),
    orderBy("createdAt", "asc")
);

onSnapshot(q, (snapshot) => {

    chatArea.innerHTML = "";

    snapshot.forEach((doc) => {

        const data = doc.data();

        let dateText = "";

        if (data.createdAt) {
            dateText =
                data.createdAt.toDate().toLocaleString("ja-JP");
        }

        chatArea.innerHTML += `
            <div class="message">
                <div class="name">${escapeHtml(data.nickname)}</div>
                <div>${escapeHtml(data.message)}</div>
                <div class="time">${dateText}</div>
            </div>
        `;
    });

    chatArea.scrollTop = chatArea.scrollHeight;
});

function escapeHtml(str) {
    return str
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#039;");
}