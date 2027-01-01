// Shows the repo's star count next to "Star on GitHub" links. Purely cosmetic: if GitHub's API
// can't be reached the links still work. No cookies, no tracking.
(function () {
  var a = document.querySelector("a.gh[href^='https://github.com/']");
  if (!a) return;
  var repo = a.getAttribute("href").replace("https://github.com/", "").split("/").slice(0, 2).join("/");
  fetch("https://api.github.com/repos/" + repo).then(function (r) { return r.ok ? r.json() : null; }).then(function (j) {
    if (!j || typeof j.stargazers_count !== "number") return;
    document.querySelectorAll("a.gh .count").forEach(function (el) { el.textContent = j.stargazers_count.toLocaleString(); el.hidden = false; });
  }).catch(function () {});
})();

// Screenshots open at full size in a new tab, so their text can be read.
document.querySelectorAll(".gallery img, .shot img, .phones img, .tonephone img").forEach(function (img) {
  img.title = "Open full size";
  img.addEventListener("click", function () { window.open(img.currentSrc || img.src, "_blank", "noopener"); });
});
