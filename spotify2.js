const loaders = document.querySelectorAll(".loader");

  loaders.forEach(loader => {
    loader.addEventListener("click", () => {

      loaders.forEach(l => {
        l.classList.remove("active");
        l.querySelectorAll(".load").forEach(bar => {
          bar.style.animationPlayState = "paused";
        });
      });

      loader.classList.add("active");
      loader.querySelectorAll(".load").forEach(bar => {
        bar.style.animationPlayState = "running";
      });
    });
  });

  // Start animation for first song
  document.querySelectorAll(".active .load").forEach(bar => {
    bar.style.animationPlayState = "running";
  });