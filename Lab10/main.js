
/*
  COSC 219 — Lab 10 · main.js
  Keep the Bootstrap page from Lab 9. Only the data source changes.
*/

// import withState from ./api.js
import { withState } from "./api.js";


/* Collect the four state panels, as in Lab 9. */

const loading = document.querySelector("#state-loading");
const grid = document.querySelector("#state-loaded");
const empty = document.querySelector("#state-empty");
const error = document.querySelector("#state-error");
const errorMessage = document.querySelector("#error-message");


/* show(state) — toggle d-none so exactly one panel is visible. */

function show(state) {
    loading.classList.toggle("d-none", state !== "loading");
    grid.classList.toggle("d-none", state !== "loaded");
    empty.classList.toggle("d-none", state !== "empty");
    error.classList.toggle("d-none", state !== "error");
}


/* card(trail) — one .col holding a .card.
   The name and the description go in with textContent. The data now comes
   from a file over HTTP, so this matters more, not less. */

function card(trail) {
    const col = document.createElement("div");
    col.className = "col";

    const card = document.createElement("div");
    card.className = "card h-100";

    const body = document.createElement("div");
    body.className = "card-body";

    const name = document.createElement("h5");
    name.className = "card-title";
    name.textContent = trail.name;

    const description = document.createElement("p");
    description.className = "card-text";
    description.textContent = trail.description;

    body.append(name, description);
    card.append(body);
    col.append(card);

    return col;
}


/* load(url) — hand withState the four handlers:

     onLoading  show the spinner
     onLoaded   fill the grid, show it
     onEmpty    show the empty message
     onError    put the message in the alert, show it

   Then wire the Load button and call load("data/trails.json") once.

   Test it against all four files by changing the url:
     data/trails.json  data/empty.json  data/nope.json  data/broken.json
*/

async function load(url) {
    await withState(url, {
        onLoading: () => {
            show("loading");
        },

        onLoaded: (trails) => {
            grid.replaceChildren();

            trails.forEach(trail => {
                grid.append(card(trail));
            });

            show("loaded");
        },

        onEmpty: () => {
            grid.replaceChildren();
            show("empty");
        },

        onError: (message) => {
            errorMessage.textContent = message;
            show("error");
        }
    });
}

const loadButton = document.querySelector("#load");

loadButton.addEventListener("click", () => {
    load("data/trails.json");
});

load("data/trails.json");
