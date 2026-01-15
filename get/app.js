// TASK A2: Implement GET with fetch (Random User)
// Requirements:
// 1) Show status: "Loading..."
// 2) Hide previous result (if any)
// 3) Fetch from: https://randomuser.me/api/
// 4) If (!res.ok) show error message
// 5) Parse JSON and render: name + email + avatar
// 6) Show status: "Loaded successfully."
//
// Must-have pattern: async/await, try/catch, res.ok, await res.json()

// 0) Access HTML elements (IDs required: btnLoad, status, result)
const loadUserBtn = document.getElementById("btnLoad");
const statusDiv = document.getElementById("status");
const resultDiv = document.getElementById("result");
const clearBtn = document.getElementById("btnClear");


// 1) Add click event listener to Load user button
// Hint: loadUserBtn.addEventListener("click", async () => { ... });

clearBtn.addEventListener("click", () => {
  statusDiv.textContent = "";
  resultDiv.innerHTML = "";
  resultDiv.classList.add("hidden");
});




loadUserBtn.addEventListener("click", async () => {
  statusDiv.textContent = "Loading...";
  loadUserBtn.disabled = true;
  resultDiv.classList.add("hidden");
  resultDiv.innerHTML = "";


  try {
   const res = await fetch("https://randomuser.me/api/");

  if (!res.ok) {
    throw new Error(`HTTP ${res.status}`); 
}
    const data = await res.json();
    const user = data.results[0];


    resultDiv.innerHTML = `

  <h2 class="font-semibold">
    ${user.name.first} ${user.name.last}
  </h2>

  <p class="text-sm text-gray-600 ">
    ${user.email}
  </p>
  <img
    src="${user.picture.large}"
    alt="User avatar" class="w-24 h-24 mb-3"
  />
`;
  resultDiv.classList.remove("hidden");
  statusDiv.textContent = "Loaded successfully.";
  } catch (err) {
    statusDiv.textContent = `Error: ${err.message}`;
  } finally {
    loadUserBtn.disabled = false;
  }
});