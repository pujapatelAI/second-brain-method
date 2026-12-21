/* Back to the map (Puja, Dec 21 2026: "if they click the checkbox for wanting the bootcamp - redirect them to the
   bootcamp page and give the option to go back to the map"). The map sends a ticked sign-up to
   /bootcamp/?from=map-live (or ?from=map-yes). This shows one small link above the page so they can get back to the
   map they just unlocked. It stays for this tab only (sessionStorage), so it follows them from the bootcamp hub
   into a group page, and nobody else ever sees it. */
(function () {
  var K = "pp_back_to_map";
  try {
    var from = new URLSearchParams(location.search).get("from") || "";
    if (/^map-(live|yes)$/.test(from)) sessionStorage.setItem(K, "1");
    if (sessionStorage.getItem(K) !== "1") return;
  } catch (e) { return; }
  function add() {
    if (document.getElementById("pp-back-map")) return;
    var d = document.createElement("div");
    d.id = "pp-back-map";
    d.style.cssText = "background:#1c1511;color:#fff;font:600 14.5px/1.35 system-ui,-apple-system,'Segoe UI',sans-serif;" +
      "text-align:center;padding:10px 16px";
    var a = document.createElement("a");
    a.href = "/map/?from=bootcamp-back";
    a.setAttribute("data-track", "bootcamp-back-to-map");
    a.style.cssText = "color:#fff;text-decoration:underline;text-underline-offset:3px";
    a.textContent = "\u2190 Back to my Systems Map";
    d.appendChild(a);
    document.body.insertBefore(d, document.body.firstChild);
  }
  if (document.body) add(); else document.addEventListener("DOMContentLoaded", add);
})();
