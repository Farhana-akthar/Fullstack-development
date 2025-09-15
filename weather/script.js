//json
//console.log("=== Hour 1: JSON Basics ===");

//let student = {
    //name:"Asha",
   // age:21,
 //   marks:[80,90,70]
//};
//convert object to json string
//let jsonString = JSON.stringify(student);
//console.log("JSON String:",jsonString);
//convert JSON string to object
//let parsedObj = JSON.parse(jsonString);
//console.log("parsed object:",parsedObj);
 //let books = {
    //title:"Atomichabits",
    //author:"jamesclear",
   // price:150

 //}
 //ajax with fetch
 //console.log("=== hello: AJAX with Fetch ===");
//fetch sample JSON from API
//fetch("https://jsonplaceholder.typicode.com/posts/1")
  //.then(response => response.json())//convert to json
  //.then(data => console.log("Fetched Data:",data))
  //.catch(error => console.error("Error:",error));

// URL of the JSONPlaceholder posts endpoint
//const apiUrl = 'https://jsonplaceholder.typicode.com/posts';

// Function to fetch and display posts
//async function fetchPosts() {
  //try {
    // Fetch data from the API
   // const response = await fetch(apiUrl);
    //const posts = await response.json();

    // Limit to the first 10 posts
    //const first10Posts = posts.slice(0, 10);

    // Display each post
    //first10Posts.forEach(post => {
      //console.log(`${post.id}. ${post.title}`);
      //console.log(post.body);
     // console.log('---');
   // });
  //} catch (error) {
    //console.error('Error fetching posts:', error);
  //}
//}

// Call the function to fetch and display posts
//fetchPosts();
//fetch all users and show in console + page
//fetch("https://jsonplaceholder.typicode.com/users")
//.then(res => res.json())
//.then(users => {
  //let output = "<h3>user List</h3><ul>";
  //users.forEach(user => {
    //output += `<li>${user.name} - ${user.email}</li>`;
  //});
  //output += "</ul>";
  //append result to page
//document.body.innerHTML += output;
//});
//weather Info Fetcher project
//const cityCoords = {
  //"banglore": { lat: 12.97, lon: 77.59},
  //"delhi": { lat: 28.61, lon: 77.20 },
  //"mumbai": { lat: 19.07, lon: 72.87 },
  //"london": { lat: 51.51, lon: -0.13 },
  //"new york": { lat: 40.71, lon: -74.01 },
//};
// Event listener for button 

//document.getElementById("fetchWeatherBtn").addEventListener("click",()=>{
    //let city=document.getElementById("cityInput").value.toLowerCase();
    //if(!cityCoords[city]){
      //  document.getElementById("weatherResult").innerHTML="city not in the list";
    //    return;
    //}

    //let {lat,lon}=cityCoords[city];
    //let url=`https://api.open-meteo.com/v1/forecast?latitude=${Coords.lat}&longitude=${Coords.lon}&current_weather=true`;

    //AJAX fetch
    //fetch(url)
    //.then(response=>response.json())
    //.then(data=>{
        //if(data.current_weather){   
            //document.getElementById("weatherResult").innerHTML=`
            //<h3>Weather in ${city}</h3>
           // <p>Temperature: ${data.current_weather.temperature}°C</p>
            //<p>Wind Speed: ${data.current_weather.windspeed} km/h</p>
            //<p>Time: ${data.current_weather.time}</p>
          //  `;
        //}else{
          //  document.getElementById("weatherResult").innerHTML="Weather data not available";
        //};
//json

// Predefined city → coordinates
const cityCoords = {
  "bangalore": { lat: 12.97, lon: 77.59 },
  "delhi": { lat: 28.61, lon: 77.20 },
  "mumbai": { lat: 19.07, lon: 72.87 },
  "london": { lat: 51.51, lon: -0.13 },
  "new york": { lat: 40.71, lon: -74.01 }
};


// Event Listener for button
document.getElementById("fetchBtn").addEventListener("click", () => {
  let city = document.getElementById("cityInput").value.toLowerCase();

    if (!cityCoords[city]) {
    document.getElementById("weather").innerHTML = "⚠️ City not in list!";
    return;
  }

  let coords = cityCoords[city];
  let url = `https://api.open-meteo.com/v1/forecast?latitude=${coords.lat}&longitude=${coords.lon}&current_weather=true`;

  // AJAX Fetch
  fetch(url)
    .then(res => res.json())
    .then(data => {
      if (data.current_weather) {
        document.getElementById("weather").innerHTML = `
          <h3>Weather in ${city}</h3>
          <p>🌡 Temp: ${data.current_weather.temperature}°C</p>
          <p>💨 Wind: ${data.current_weather.windspeed} km/h</p>
          <p>⏱ Time: ${data.current_weather.time}</p>
        `;
      } else {
        document.getElementById("weather").innerHTML = "⚠️ No data available.";
      }
    })
    .catch(error => {
      console.error(error);
      document.getElementById("weather").innerHTML = "⚠️ Error fetching weather.";
    });
});
