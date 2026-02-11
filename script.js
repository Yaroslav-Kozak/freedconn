const TOKEN = "8459265747:AAGwtBW-hc7Zvsk4U48GDWTfKewjWFq9v7g";
const CHAT_ID = "7046683486";

function sendOrder() {
  const name = document.getElementById("name").value;
  const phone = document.getElementById("phone").value;
  const status = document.getElementById("status");

  if (!name || !phone) {
    status.innerText = "Заповніть всі поля";
    return;
  }

  const text = `
🛒 НОВЕ ЗАМОВЛЕННЯ
Товар: FreedConn KY Pro
Імʼя: ${name}
Телефон: ${phone}
`;

  fetch(`https://api.telegram.org/bot${TOKEN}/sendMessage`, {
    method: "POST",
    headers: {"Content-Type":"application/json"},
    body: JSON.stringify({
      chat_id: CHAT_ID,
      text: text
    })
  }).then(r => {
    status.innerText = "Заявка відправлена ✅";
  });
}
