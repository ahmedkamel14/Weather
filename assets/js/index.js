let days = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
];
let months = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

let locationInput = document.querySelector("#locationInput");
let locationForm = document.querySelector("#locationForm");
// current=====================
let currentToday = document.querySelector("#currentToday");
let currentLocation = document.querySelector("#currentLocation");
let currentImage = document.querySelector("#currentImage");
let stateClimate = document.querySelector("#stateClimate");
// next=====================
let nextToday = document.querySelector("#nextToday");
let nextImage = document.querySelector("#nextImage");
let maxNextDegree = document.querySelector("#maxNextDegree");
let nextStateClimate = document.querySelector("#nextStateClimate");
// future=====================
let futureToday = document.querySelector("#futureToday");
let futureImage = document.querySelector("#futureImage");
let maxfutureDegree = document.querySelector("#maxfutureDegree");
let futureStateClimate = document.querySelector("#futureStateClimate");

// ==========================================
async function forecastWeather(city = "cairo") {
  try {
    let response = await fetch(
      `https://api.weatherapi.com/v1/forecast.json?key=9ec31e5a7ad24f398a974201253010&q=${city}&days=3`
    );
    let dataApi = await response.json();
    return dataApi;
  } catch (error) {
    console.log("Error" + error);
  }
}

function currentData(data) {
  let threeDays = data.forecast.forecastday;
  let curr = new Date(threeDays[0].date);
  let state = data.current.condition.text;
  currentToday.textContent = days[curr.getDay()];
  currentToday.nextElementSibling.textContent = `${curr.getDate()} ${
    months[curr.getMonth()]
  }`;
  currentLocation.textContent = data.location.name;
  currentImage.previousElementSibling.textContent = data.current.temp_c + "°C";
  currentImage.setAttribute("src", `${data.current.condition.icon}`);
  currentImage.alt = state;
  stateClimate.textContent = state;
}

function nextData(data) {
  let threeDays = data.forecast.forecastday;
  let next = new Date(threeDays[1].date);
  nextToday.textContent = days[next.getDay()];
  nextImage.setAttribute("src", `${threeDays[1].day.condition.icon}`);
  let state = threeDays[1].day.condition.text;
  nextImage.alt = state;
  maxNextDegree.textContent = threeDays[1].day.maxtemp_c + "°C";
  maxNextDegree.nextElementSibling.textContent =
    threeDays[1].day.mintemp_c + "°C";
  nextStateClimate.textContent = state;
}

function futureData(data) {
  let threeDays = data.forecast.forecastday;
  let future = new Date(threeDays[2].date);
  futureToday.textContent = days[future.getDay()];
  futureImage.setAttribute("src", `${threeDays[2].day.condition.icon}`);
  let state = threeDays[2].day.condition.text;
  futureImage.alt = state;
  maxfutureDegree.textContent = threeDays[2].day.maxtemp_c + "°C";
  maxfutureDegree.nextElementSibling.textContent =
    threeDays[2].day.mintemp_c + "°C";
  futureStateClimate.textContent = state;
}

async function startApp(location) {
  let data = await forecastWeather(location);
  currentData(data);
  nextData(data);
  futureData(data);
}

function userLocation() {
  if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition(showPosition, showError);
  } else {
    console.log("Your browser does not support the website.");
    startApp(locationInput.value.trim() || "cairo");
  }
}

function showPosition(position) {
  let location = {
    latitude: position.coords.latitude,
    longitude: position.coords.longitude,
  };
  startApp(`${location.latitude},${location.longitude}`);
}
function showError(error) {
  console.log("There is a problem :" + error.message);
  startApp(locationInput.value.trim() || "cairo");
}

locationForm.addEventListener("submit", (eventInfo) => {
  eventInfo.preventDefault();
  startApp(locationInput.value.trim());
});

userLocation();

locationInput.addEventListener("input", async (eventInfo) => {
  if (locationInput.value == "") {
    userLocation();
  } else startApp(locationInput.value.trim());
});

document.querySelector("#contactPage").addEventListener("click", () => {
  setTimeout(() => {
    window.location.href = "./contact.html";
  }, 500);
});
