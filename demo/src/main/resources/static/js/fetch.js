// retrieving the token required for API calls
const token = document.querySelector('meta[name="_csrf"]')?.getAttribute('content');
const header = document.querySelector('meta[name="_csrf_header"]')?.getAttribute('content');

// a reusable function for making an API call
async function apiFetch(url, method = "GET", data = null, responseType = "text") {
    const options = {
        method: method,
        credentials: "same-origin",
        headers: {}
    };

    if (token && header) {
        options.headers[header] = token;
    }

    if (data !== null) {
        options.headers["Content-Type"] = "application/json";
        options.body = JSON.stringify(data);
    }

    const response = await fetch(url, options);
    let result;

    if(responseType === "json") {
        result = await response.json();
    } else if (responseType === "blob"){
        result = await response.blob();
    } else {
        result = await response.text();
    }

    return {
        ok: response.ok,
        status: response.status,
        result: result
    };
}