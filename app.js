<script>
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