function waitForFields(callback) {
  const interval = setInterval(() => {
    const usernameField = document.querySelector(
      'input[type="text"], input[type="email"], input[name*="user"], input[name*="email"]'
    );
    const passwordField = document.querySelector(
      'input[type="password"], input[name*="pass"]'
    );

    if (usernameField && passwordField) {
      clearInterval(interval);
      callback(usernameField, passwordField);
    }
  }, 100);
}

waitForFields((usernameField, passwordField) => {
  const url = window.location.href;

  usernameField.addEventListener('input', () => {
    const username = usernameField.value;
    if (!username) return; 
    chrome.runtime.sendMessage(
      {
        type: "GET_PASSWORD",
        identifier: username,
        url: url,
      },
      (response) => {
        if (response?.success && response.data?.password) {
          passwordField.value = response.data.password;
          usernameField.value = response.data.identifier;
        } else {
        }
      }
    );
  });
});
