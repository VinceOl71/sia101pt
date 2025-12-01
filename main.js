function displayData(elementId, data) {
  const element = document.getElementById(elementId);
  element.innerHTML = data;
}

if (window.location.pathname.includes("catfacts.html")) {
  fetch('https://catfact.ninja/fact')
    .then(response => response.json())
    .then(data => {
      document.getElementById('cat-fact').innerText = data.fact;
    })
    .catch(error => {
      console.error('Error fetching cat fact:', error);
      document.getElementById('cat-fact').innerText = "Sorry, something went wrong!";
    });
}

if (window.location.pathname.includes("jokes.html")) {
  const jokesApiUrl = "https://official-joke-api.appspot.com/random_joke";

  fetch(jokesApiUrl)
    .then(response => response.json())
    .then(data => {
      if (data && data.setup && data.punchline) {
        const jokeInfo = `
          <p><strong>Setup:</strong> ${data.setup}</p>
          <p><strong>Punchline:</strong> ${data.punchline}</p>
        `;
        displayData("jokes-data", jokeInfo);
      } else {
        displayData("jokes-data", "<p>Failed to load jokes.</p>");
      }
    })
    .catch(error => {
      displayData("jokes-data", "<p>Error fetching jokes.</p>");
      console.error(error);
    });
}

if (window.location.pathname.includes("weather.html")) {
  const apiKey = 'a203e5983b2f2a54c9e675327f12ceb7';
  const city = 'Tacurong';
  const units = 'metric'; 

  fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=${units}`)
    .then(response => {
      if (!response.ok) {
        throw new Error('Network response was not ok ' + response.statusText);
      }
      return response.json();
    })
    .then(data => {
      const weatherData = `
        <h3>Weather in ${data.name}, ${data.sys.country}</h3>
        <p><strong>Temperature:</strong> ${data.main.temp} °C</p>
        <p><strong>Weather:</strong> ${data.weather[0].description}</p>
        <p><strong>Humidity:</strong> ${data.main.humidity}%</p>
        <p><strong>Wind Speed:</strong> ${data.wind.speed} m/s</p>
      `;
      document.getElementById('weather-data').innerHTML = weatherData;
    })
    .catch(error => {
      console.error('Error fetching weather data:', error);
      document.getElementById('weather-data').innerHTML = '<p>Failed to retrieve weather data. Please check the API key and try again.</p>';
    });
}

if (window.location.pathname.includes("nasa.html")) {
  const apiKey = "ZT2brL2ac9F0tBmOOEdGoDZOiKGcCkLxqw5RWYHW";
  const url = `https://api.nasa.gov/planetary/apod?api_key=${apiKey}`;

  fetch(url)
    .then(response => response.json())
    .then(data => {
      const html = `
        <h2>${data.title}</h2>
        <img src="${data.url}" alt="NASA Image" style="max-width:100%; border-radius:10px;">
        <p>${data.explanation}</p>
        <p><strong>Date:</strong> ${data.date}</p>
      `;

      document.getElementById("nasa-content").innerHTML = html;
    })
    .catch(error => {
      document.getElementById("nasa-content").innerHTML = 
        "<p>Failed to load NASA image.</p>";
      console.error(error);
    });
}
