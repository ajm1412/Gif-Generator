// 1
window.onload = (e) => {
    document.querySelector("#search").onclick = searchButtonClicked;
    document.querySelector("#prev").addEventListener("click", showPreviousPage);
    document.querySelector("#next").addEventListener("click", showNextPage);
}
// 2
let displayTerm = "";
let resultsPerPage = 10;
let results = [];
let currentPage = 1;

// 3
function searchButtonClicked(){
    console.log("searchButtonClicked() called");

    currentPage = 1;

    // 1
    const GIPHY_URL = "https://api.giphy.com/v1/gifs/search?";

    // 2
    let GIPHY_KEY = "5PuWjWVnwpHUQPZK866vd7wQ2qeCeqg7";

    // 3 
    let url = GIPHY_URL;
    url += "api_key=" + GIPHY_KEY;

    // 4
    let term = document.querySelector("#searchterm").value;
    displayTerm = term;

    // 5
    term = term.trim();

    // 6
    term = encodeURIComponent(term);

    // 7
    if (term.length < 1){
        return;
    }

    // 8
    url += "&q=" + term;

    // 9 
    let limit = document.querySelector("#limit").value;
    url += "&limit=" + limit;

    // 10
    document.querySelector("#status").innerHTML = "<b>Searching for: '" + displayTerm + "'</b>";

    // 11
    console.log(url);

    getData(url);
}

function getData(url){
    let xhr = new XMLHttpRequest();
    xhr.onload = dataLoaded;
    xhr.onerror = dataError;
    xhr.open("GET", url);
    xhr.send();
}

function dataLoaded(e) {
    let xhr = e.target;
    console.log(xhr.responseText);

    let obj = JSON.parse(xhr.responseText);

    if (!obj.data || obj.data.length == 0) {
        document.querySelector("#status").innerHTML = "<b>No results found for '" + displayTerm + "'</b>";
        return;
    }

    results = obj.data;
    console.log("results.length = " + results.length);

    // Reset current page when new data is loaded
    currentPage = 1;

    // Update the display for the current page
    updateDisplay();
}

function updateDisplay() {
    // Calculate the start and end indices for the current page
    const startIndex = (currentPage - 1) * resultsPerPage;
    const endIndex = startIndex + resultsPerPage;

    let pageInfoString = "<p><i>Page " + currentPage + " - Displaying results " + (startIndex + 1) + " to " + Math.min(endIndex, results.length) + " for '" + displayTerm + "'</i></p>";

    document.querySelector("#page-info").innerHTML = pageInfoString;

    let bigString = "<div class='results-container'>";

    for (let i = startIndex; i < endIndex && i < results.length; i++) {
        let result = results[i];

        let smallURL = result.images.fixed_width_small.url;
        if (!smallURL) smallURL = "images/no-image-found.png";

        let url = result.url;

        let line = `<div class='result'><img src='${smallURL}' class='gif-image' title='${result.id}' />`;
        line += `<span><a target='_blank' href='${url}'>View on Giphy</a></span></div>`;

        bigString += line;

        // Add a new row after every 5 images
        if ((i + 1) % 5 === 0 && i !== endIndex - 1) {
            bigString += "</div><div class='results-container'>";
        }
    }

    bigString += "</div>";

    document.querySelector("#content").innerHTML = bigString;
    document.querySelector("#status").innerHTML = "<b>Success!</b>";
}



function showPreviousPage() {
    if (currentPage > 1) {
        currentPage--;
        updateDisplay();
    }
}

function showNextPage() {
    const totalPages = Math.ceil(results.length / resultsPerPage);
    if (currentPage < totalPages) {
        currentPage++;
        updateDisplay();
    }
}

function dataError(e){
    console.log("An error occurred.");
}
