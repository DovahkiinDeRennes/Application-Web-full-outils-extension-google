chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
    if (message.type === "GET_PASSWORD") {
  
      fetch(`http://localhost:8000/api/password?url=${encodeURIComponent(message.url)}&identifier=${encodeURIComponent(message.identifier)}`, {
        method: "GET",
        credentials: "include",
        headers: {
          "X-API-TOKEN": "test"
        }
      })
        .then(res => res.json())
        .then(data => {
          sendResponse({ success: true, data });
        })
        .catch(error => {
          sendResponse({ success: false, error: error.toString() });
        });
  
      return true; 
    }
  });