/* ============================================================
   app.js
   HTML me use:  <script src="app.js#SARA"></script>
   Redirect :    https://avelia3.pages.dev/👑#@SARA
   Agar #ALI ho: https://avelia3.pages.dev/👑#@ALI
   ============================================================ */
(function () {
  "use strict";

  // 👑 ka encoded form -> %F0%9F%91%91
  var BASE_URL = "https://avelia3.pages.dev/%F0%9F%91%91";

  function getTagFromScriptSrc() {
    // Jo script abhi execute ho raha hai, uska poora URL (fragment ke sath)
    var el = document.currentScript;
    if (!el) return null;

    var src = el.src || el.getAttribute("src") || "";
    var i = src.indexOf("#");
    if (i === -1) return null;

    var tag = src.slice(i + 1).trim();
    if (!tag) return null;

    // Extra safety: agar aage koi aur # aa jaye to pehla hissa lein
    var j = tag.indexOf("#");
    if (j !== -1) tag = tag.slice(0, j).trim();

    return tag || null;
  }

  var tag = getTagFromScriptSrc();

  // Hash nahi mila => kuch mat karo (script normal page pe load ho jayega)
  if (!tag) return;

  // Final redirect URL
  var target = BASE_URL + "#@" + tag;

  try {
    window.location.replace(target); // history se ye page hata deta hai
  } catch (e) {
    window.location.href = target;
  }
})();
