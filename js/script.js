// 1
// all of this is done when the page is loaded
window.onload = (e) => {
    document.querySelector("#search").onclick = searchButtonClicked;
    document.querySelector("#prev").addEventListener("click", showPreviousPage);
    document.querySelector("#next").addEventListener("click", showNextPage);
    document.querySelector("#searchterm").addEventListener("change", updateButtonClass);
    updateButtonClass();
}

// 2
let displayTerm = "";
let resultsPerPage = 10;
let results = [];
let currentPage = 1;

// 3
// functionality for the search button
function searchButtonClicked(){
    console.log("searchButtonClicked() called");

    currentPage = 1;
    //storage();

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
    document.querySelector("#status").innerHTML = "<b>Searching for: '" + displayTerm + "'</b><br><img src='images/spinner.gif' alt='Searching GIF' width=50px height=50px>";

    // 11
    console.log(url);

    getData(url);
}

// gets all data from the API
function getData(url){
    let xhr = new XMLHttpRequest();
    xhr.onload = dataLoaded;
    xhr.onerror = dataError;
    xhr.open("GET", url);
    xhr.send();
}

// loads in the data of the results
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


// handles the output of the results
// also allows the buttons to change pages by keeping track of the page number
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
    }

    bigString += "</div>";

    document.querySelector("#content").innerHTML = bigString;
    document.querySelector("#status").innerHTML = "<b>Success!</b>";
}

// gives functionality to the prev button to change pages
function showPreviousPage() {
    if (currentPage > 1) {
        currentPage--;
        updateDisplay();
    }
}

// gives functionality to the next button to change pages
function showNextPage() {
    // in all honesty I used chatgpt to help me with the totalPages variable 
    // because it wasn't working and I couldn't figure out what to do
    const totalPages = Math.ceil(results.length / resultsPerPage);
    if (currentPage < totalPages) {
        currentPage++;
        updateDisplay();
    }
}

// makes the name of the class lower case, also handles special 49ers case
function teamToClass(teamName) {
    let className = teamName.toLowerCase();

    // special case for "49ers"
    // if the className is 49ers, which I coudln't use as a class name in
    // my css file because it has numbers in it, it changes the name to 'niners'
    if (className.includes('49ers')) {
        className = 'niners';
    }

    return className;
}

// this function takes the name of the team in the dropdown menu and uses that
// to change the class of each button to change its color to match the team
function updateButtonClass() {
    let selectedTeam = document.querySelector("#searchterm").value.toLowerCase();
    let className = teamToClass(selectedTeam);
    let button = document.querySelector("#search");
    button.className = className;
    let prevButton = document.querySelector("#prev");
    prevButton.className = className;
    let nextButton = document.querySelector("#next");
    nextButton.className = className;
}  

function dataError(e){
    console.log("An error occurred.");
}

// tried to create a function to remember what team was selected but it didnt work
// function storage(){
//     const teamName = document.querySelector("#searchterm");
//     const prefix = "ajm7859-";
//     const teamNameKey = prefix + "team";

//     const storedTeam = localStorage.getItem(teamNameKey);

//     if (storedTeam){
//         teamName.value = storedTeam;
//     }
//     else{
//         teamName.value = "arizona cardinals";
//     }

//     teamName.onchange = e=>{ localStorage.setItem(teamNameKey, e.target.value); }

// }
