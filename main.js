const collapses = document.querySelectorAll(".accordion-collapse");

collapses.forEach((collapse) => {
  collapse.addEventListener("show.bs.collapse", () => {
    console.log(collapse.id + " is opening...");
  });

  collapse.addEventListener("shown.bs.collapse", () => {
    console.log(collapse.id + " fully opened.");
  });

  collapse.addEventListener("hide.bs.collapse", () => {
    console.log(collapse.id + " is closing...");
  });

  collapse.addEventListener("hidden.bs.collapse", () => {
    console.log(collapse.id + " fully closed.");
  });
});
