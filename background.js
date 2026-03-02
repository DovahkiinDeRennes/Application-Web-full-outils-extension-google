async function getPassword(username) {
    const token = 'MON_TOKEN_SECRET';
    const url = `http://127.0.0.1:8000/api/password?user=${encodeURIComponent(username)}`;
    
    const response = await fetch(url, {
        headers: {
            'X-API-TOKEN': token
        }
    });
    if (!response.ok) {
        console.error("Erreur API:", response.statusText);
        return null;
    }
    const data = await response.json();
    return data.password;
}

// Exemple : message depuis content.js
chrome.runtime.onMessage.addListener((msg, sender, sendResponse) => {
    if (msg.action === "get_password") {
        getPassword(msg.username).then(password => sendResponse({password}));
        return true; // pour indiquer réponse asynchrone
    }
});