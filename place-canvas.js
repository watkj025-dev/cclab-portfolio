(function () {
  function moveCanvas() {
    const holder = document.getElementById("sketch");
    if (!holder) return;
    document.querySelectorAll("canvas.p5Canvas").forEach(function (c) {
      if (c.parentElement !== holder) holder.appendChild(c);
    });
  }
  new MutationObserver(moveCanvas).observe(document.documentElement, { childList: true, subtree: true });
  window.addEventListener("load", moveCanvas);
})();
