(function () {
  var cells = document.querySelectorAll(".solver-cell");
  var out = document.getElementById("solver-out");
  var count = document.getElementById("solver-count");
  var banned = document.getElementById("solver-banned");
  var btn = document.getElementById("solver-run");
  var clear = document.getElementById("solver-clear");
  if (!cells.length || !out) return;

  var words = window.WORDLE_WORDS || [];

  function result() {
    var pat = [];
    for (var i = 0; i < 5; i++) {
      var el = cells[i];
      pat.push({ ch: (el.value || "").toLowerCase(), state: el.dataset.state || "gray" });
    }
    var no = (banned.value || "").toLowerCase().replace(/[^a-z]/g, "").split("");
    var keep = words.filter(function (w) {
      for (var i = 0; i < 5; i++) {
        var p = pat[i];
        if (!p.ch) continue;
        if (p.state === "green" && w[i] !== p.ch) return false;
        if (p.state === "yellow" && (w[i] === p.ch || w.indexOf(p.ch) === -1)) return false;
        if (p.state === "gray" && w.indexOf(p.ch) !== -1) return false;
      }
      for (var j = 0; j < no.length; j++) {
        if (no[j] && w.indexOf(no[j]) !== -1) return false;
      }
      return true;
    });
    return keep;
  }

  function empty() {
    var any = false;
    for (var i = 0; i < 5; i++) { if (cells[i].value) any = true; }
    if ((banned.value || "").replace(/[^a-z]/gi, "").length) any = true;
    return !any;
  }

  function render() {
    if (empty()) {
      out.innerHTML = "";
      count.textContent = "Add one letter from your guess, or a letter that is not in the word.";
      return;
    }
    var list = result();
    out.innerHTML = "";
    list.slice(0, 120).forEach(function (w) {
      var s = document.createElement("span");
      s.className = "word-chip";
      s.textContent = w;
      out.appendChild(s);
    });
    if (!list.length) out.innerHTML = '<p class="muted">No word matches these clues. Check the colours again.</p>';
    count.textContent = list.length + (list.length === 1 ? " word found" : " words found") +
      (list.length > 120 ? ", showing first 120" : "");
  }

  cells.forEach(function (el) {
    el.addEventListener("input", function () {
      el.value = (el.value || "").replace(/[^a-zA-Z]/g, "").slice(-1);
      var i = Array.prototype.indexOf.call(cells, el);
      if (el.value && i < 4) cells[i + 1].focus();
      render();
    });
    el.addEventListener("keydown", function (e) {
      if (e.key === "Backspace" && !el.value) {
        var i = Array.prototype.indexOf.call(cells, el);
        if (i > 0) cells[i - 1].focus();
      }
    });
    el.addEventListener("contextmenu", function (e) {
      e.preventDefault();
      cycle(el);
    });
  });

  function cycle(el) {
    var order = ["gray", "yellow", "green"];
    var cur = el.dataset.state || "gray";
    el.dataset.state = order[(order.indexOf(cur) + 1) % 3];
    var style = { green: "#6aaa64", yellow: "#c9b458", gray: "#565758" }[el.dataset.state];
    el.style.borderColor = style;
    render();
  }

  document.querySelectorAll(".state-btns button").forEach(function (b) {
    b.addEventListener("click", function () {
      document.querySelectorAll(".state-btns button").forEach(function (x) { x.classList.remove("active"); });
      b.classList.add("active");
      var st = b.dataset.state;
      cells.forEach(function (el) {
        el.dataset.state = st;
        el.style.borderColor = { green: "#6aaa64", yellow: "#c9b458", gray: "#565758" }[st];
      });
      render();
    });
  });

  if (btn) btn.addEventListener("click", render);
  if (banned) banned.addEventListener("input", render);
  if (clear) clear.addEventListener("click", function () {
    cells.forEach(function (el) { el.value = ""; el.dataset.state = "gray"; el.style.borderColor = "#3a3a3c"; });
    banned.value = "";
    render();
  });
  render();
})();
