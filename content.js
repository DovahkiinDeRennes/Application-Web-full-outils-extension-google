document.addEventListener("DOMContentLoaded", () => {
    const usernameField = document.querySelector('input[type="text"], input[name*="user"]');
    const passwordField = document.querySelector('input[type="password"]');

    if (usernameField && passwordField) {
        const username = usernameField.value || "john"; // ou récupérer dynamiquement
        chrome.runtime.sendMessage({action: "get_password", username}, (response) => {
            if (response && response.password) {
                passwordField.value = response.password;
            }
        });
    }
});