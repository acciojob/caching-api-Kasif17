// complete the js code
const fetchButton = document.getElementById("fetch-button");
const resultsDiv = document.getElementById("results");

const cache = new Map();
 const cacheKey = "quizData"; 
const CACHE_DURATION = 60 * 1000; 
const fetchData = async () => {
  // implement the caching here and store data in cache variable
     if (cache.has(cacheKey)) {
    const cached = cache.get(cacheKey);

    // If cache is still valid
    if (Date.now() - cached.timestamp < CACHE_DURATION) {
      console.log("Serving data from cache");
      return cached.data;
    } else {
      // Expired cache, remove it
      cache.delete(cacheKey);
    }
  }

  console.log("Making API call");
  const response = await fetch("https://opentdb.com/api.php?amount=3");
  const data = await response.json();

  cache.set(cacheKey, {
    timestamp: Date.now(),
    data: data,
  });

  return data;
};

const displayData = (data) => {
  const question = data.results[0].question;
  resultsDiv.textContent = question;
};

fetchButton.addEventListener("click", async () => {
  const data = await fetchData();
  displayData(data);
});
