const gate = document.getElementById("age-gate");
const welcome = document.getElementById("welcome");

function closeLayer(el) {
  el.classList.add("hide");
  setTimeout(() => el.remove(), 400);
}

if (gate && welcome) {
  let seen = false;
  try {
    seen = sessionStorage.getItem("ageGate") === "1";
  } catch (e) {}

  if (seen) {
    gate.remove();
    welcome.remove();
  } else {
    document.body.classList.add("age-open");

    // Alder: begge knapper går videre til velkomstsiden
    gate.querySelectorAll("button").forEach((btn) => {
      btn.addEventListener("click", () => {
        welcome.hidden = false;
        closeLayer(gate);
      });
    });

    // Main site: luk laget og vis forsiden
    document.getElementById("welcome-main").addEventListener("click", () => {
      try {
        sessionStorage.setItem("ageGate", "1");
      } catch (e) {}
      document.body.classList.remove("age-open");
      closeLayer(welcome);
    });

    // Locations: husk valget, så laget ikke kommer igen ved tilbage-knap
    welcome.querySelector('a[href="locations.html"]').addEventListener("click", () => {
      try {
        sessionStorage.setItem("ageGate", "1");
      } catch (e) {}
    });
  }
}
