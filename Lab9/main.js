/*
  COSC 219 — Lab 9 · main.js
  The only file that touches the page.
*/

// import TRAIL_IDS from ./api.js
// import loadSome and uiState from ./app.js
import { TRAIL_IDS, fetchTrail } from "./api.js";
import { uiState } from "./app.js";

/* Collect the four state panels by id. */
const loading = document.getElementById("state-loading");
const error = document.getElementById("state-error");
const empty = document.getElementById("state-empty");
const loaded = document.getElementById("state-loaded");

/* show(state) — toggle d-none so exactly ONE panel is visible.

   Bootstrap's d-none is display:none, so this needs no CSS of your own:
     el.classList.toggle("d-none", name !== state);
*/
function show(state) 
{
  loading.classList.toggle("d-none", state !== "loading");
  error.classList.toggle("d-none", state !== "error");
  empty.classList.toggle("d-none", state !== "empty");
  loaded.classList.toggle("d-none", state !== "loaded");
}

/* card(trail) — one column holding a .card.

   You may build the card's shell with a template string, because it
   contains no data. The trail's name and description go in AFTERWARDS
   with textContent. Lab 7's rule has not changed. */
function card(trail) 
{
  const column = document.createElement("div");
  column.className = "col";

  column.innerHTML = `
    <div class="card h-100">
      <div class="card-body">
        <h5 class="card-title"></h5>
        <p class="card-text"></p>
      </div>
    </div>
  `;

  column.querySelector(".card-title").textContent = trail.name;
  column.querySelector(".card-text").textContent = trail.description;

  return column;
}

/* load() — the sequence:

     1. show the loading state
     2. await the data
     3. work out the state with uiState, fill the grid if it is "loaded"
     4. show that state
     5. if anything throws, put the message in the error panel and show it
*/
async function load() 
{
  show("loading");

  try {
    const results = await Promise.allSettled(
      TRAIL_IDS.map(id => fetchTrail(id))
    );

    const trails = results.filter(result => result.status === "fulfilled").map(result => result.value);

    const state = uiState({
      loading: false,
      items: trails
    });

    loaded.innerHTML = "";

    if (state === "loaded") {
      trails.forEach(trail => {
        loaded.appendChild(card(trail));
      });
    }

    show(state);

  } 
  catch (err) 
  {
    error.textContent = err.message;
    show("error");
  }
}

/* Wire the Load button, then call load() once so the page is not blank. */
document.getElementById("loadButton").addEventListener("click", load);

load();