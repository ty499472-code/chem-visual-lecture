/* Firebase の代わり。ログイン済み・会員として扱い、教材は同梱ファイルから返す。購入の判定はアプリ(StoreKit)側。 */
(function () {
  window.FIREBASE_CONFIG = {};
  window.__PAID = !!window.__PAID;
  window.__paywall = function () { try { window.webkit.messageHandlers.paywall.postMessage(1); } catch (e) { alert('全回の購入が必要です'); } };
  var user = { email: "app@local" };
  var st = document.createElement("style");
  st.textContent = "#gLogout{display:none!important}";
  document.head.appendChild(st);
  function ok(d) { return Promise.resolve({ exists: true, data: function () { return d; } }); }
  function no() { return Promise.resolve({ exists: false, data: function () { return {}; } }); }
  function loadKz() {
    return new Promise(function (res, rej) {
      if (window.__KZ) return res();
      var s = document.createElement("script"); s.charset = "utf-8"; s.src = "kyozai.js"; s.onload = res; s.onerror = rej; document.head.appendChild(s);
    });
  }
  var db = {
    doc: function (p) {
      return {
        get: function () {
          var m;
          if (p.indexOf("members/") === 0 && p.indexOf("/progress/") < 0) return ok({ active: true, plan: "ios" });
          if ((m = /^content\/(kiso|riron|yuki|muki)$/.exec(p)) && window.__PK[m[1]]) return ok({ pack: window.__PK[m[1]] });
          if (/^content\/kz/.test(p)) return loadKz().then(function () { var k = p.slice(8); return window.__KZ[k] ? ok(window.__KZ[k]) : no(); });
          return no();
        },
        set: function () { return Promise.resolve(); }
      };
    }
  };
  var auth = {
    currentUser: user,
    isSignInWithEmailLink: function () { return false; },
    onAuthStateChanged: function (cb) { setTimeout(function () { cb(user); }, 0); },
    signOut: function () { return Promise.resolve(); }
  };
  var fb = { initializeApp: function () {}, auth: function () { return auth; }, firestore: function () { return db; } };
  fb.auth.GoogleAuthProvider = function () { this.setCustomParameters = function () {}; };
  window.firebase = fb;
})();
