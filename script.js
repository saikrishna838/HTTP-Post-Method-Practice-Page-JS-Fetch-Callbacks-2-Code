let requestBodyEl = document.getElementById("requestBody");
let requestStatusEl = document.getElementById("requestStatus");
let loadingEl = document.getElementById("loading");
let httpResponseEl = document.getElementById("httpResponse");
let sendPostRequestBtnEl = document.getElementById("sendPostRequestBtn");


function sendPostHttpRequest() {
    let requestUrl = "https://gorest.co.in/public-api/users";

    let requestBody = requestBodyEl.value;
    let options = {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
            Authorization: "Bearer a2decece90fcc11c9081b988d9bdfa8dfac91dc65166a9e992347996d3a56782",
        },
        body: requestBody
    };

    loadingEl.classList.remove("d-none");
    requestStatusEl.classList.add("d-none");


    fetch(requestUrl, options)
        .then(function(response) {
            return response.json();
        })
        .then(function(jsonData) {
            loadingEl.classList.add("d-none");
            requestStatusEl.classList.remove("d-none");


            let requestStatus = jsonData.code;
            let httpResponse = JSON.stringify(jsonData);
            requestStatusEl.textContent = requestStatus;
            httpResponseEl.textContent = httpResponse;
        });
}

sendPostRequestBtnEl.addEventListener("click", sendPostHttpRequest);