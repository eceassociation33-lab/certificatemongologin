
fetch('http://localhost:3000/api/send-email', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
        to: "test@example.com",
        subject: "Test",
        body: "Test body",
        attachment: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNkYAAAAAYAAjCB0C8AAAAASUVORK5CYII=",
        senderEmail: "test@gmail.com",
        senderPassword: "testpassword",
        senderHost: "smtp.gmail.com",
        senderPort: 465,
        senderSecure: true
    })
}).then(res => res.json()).then(console.log).catch(console.error);
