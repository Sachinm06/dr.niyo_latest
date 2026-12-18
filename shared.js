/* Dr NIYO: services dropdown (home + inner pages) */
(function () {
  var dds = [].slice.call(document.querySelectorAll(".dd"));
  dds.forEach(function (d) {
    var b = d.querySelector(".ddb");
    b.addEventListener("click", function (e) {
      e.stopPropagation();
      var o = !d.classList.contains("open");
      d.classList.toggle("open", o);
      b.setAttribute("aria-expanded", o);
    });
  });
  function closeAll() {
    dds.forEach(function (d) {
      d.classList.remove("open");
      d.querySelector(".ddb").setAttribute("aria-expanded", "false");
    });
  }
  document.addEventListener("click", closeAll);
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") closeAll();
  });
})();
