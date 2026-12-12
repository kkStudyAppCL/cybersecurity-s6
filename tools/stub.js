(function(){
  var BL = "Either not registered or if registered registration is not approved by admin. Contact Admin";
  var box = document.getElementById("stubBox"), tab = "login", msg = "", busy = false, rv = {}, st = {state:"init"}, loading = false, started = false;
  function esc(s){ return String(s == null ? "" : s).replace(/[&<>"']/g, function(c){ return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]; }); }
  function C(){ return window.CLCloud; }
  function draw(){
    var s = st.state, h = "";
    if(!C()){ box.innerHTML = "<h2>Loading…</h2>"; return; }
    if(!C().configured){ box.innerHTML = '<h2>App not set up yet</h2><p class="small">The teacher has not connected the login service yet. See the setup guide.</p>'; return; }
    if(s === "init" || s === "checking" || loading){ box.innerHTML = "<h2>Checking your login…</h2><p class=\"small\">Please wait.</p>"; return; }
    if(s === "error"){ box.innerHTML = '<h2>Cannot connect</h2><p class="admin-err">'+esc(st.notice)+'</p><p><button class="btn solid" type="button" id="stReload">Try again</button></p>'; return; }
    var m = msg || st.notice || "", err = !/received|sent/i.test(m);
    var tabs = '<div class="gate-tabs"><button type="button" data-g="login" class="'+(tab==="login"?"on":"")+'">Login</button><button type="button" data-g="register" class="'+(tab==="register"?"on":"")+'">Register</button></div>';
    if(tab === "login"){
      h = tabs + '<form class="admin-form" id="loginForm"><input type="email" id="lgEmail" placeholder="E-mail id" autocomplete="username" required><input type="password" id="lgPass" placeholder="Password" autocomplete="current-password" required><button class="btn solid" type="submit"'+(busy?' disabled':'')+'>'+(busy?'Please wait…':'Login')+'</button><button class="linkbtn" type="button" id="lgForgot">Forgot password?</button></form>';
    } else {
      h = tabs + '<p class="small">Register once. The teacher will approve your registration, then you can log in with your e-mail id and password.</p><form class="admin-form" id="regForm">' +
        '<input id="rgName" value="'+esc(rv.name)+'" placeholder="Full name (as on your college record)" autocomplete="name" required>' +
        '<input type="email" id="rgEmail" value="'+esc(rv.email)+'" placeholder="E-mail id (this is your login)" autocomplete="email" required>' +
        '<input id="rgRoll" value="'+esc(rv.roll)+'" placeholder="Roll number / enrolment number" required>' +
        '<input id="rgProg" value="'+esc(rv.programme)+'" placeholder="Programme and year (e.g. SY B.Sc. IT)" required>' +
        '<input type="password" id="rgPass" placeholder="Password (at least 10 characters)" minlength="10" autocomplete="new-password" required>' +
        '<input type="password" id="rgPass2" placeholder="Confirm password" minlength="10" autocomplete="new-password" required>' +
        '<label class="small"><input type="checkbox" id="rgOk" required> I have read the <a href="privacy.html" target="_blank" rel="noopener">privacy notice</a> and the <a href="terms.html" target="_blank" rel="noopener">terms of use</a>. I agree that these details are used only to approve my access and run this study app, and that the notes are for my own study only.</label>' +
        '<button class="btn solid" type="submit"'+(busy?' disabled':'')+'>'+(busy?'Please wait…':'Register')+'</button></form>';
    }
    box.innerHTML = '<h2>Student login</h2>' + h + '<div class="'+(err?"admin-err":"admin-ok")+'" id="gateMsg" aria-live="polite">'+esc(m)+'</div>' + '<p class="small" style="margin-top:12px"><a href="privacy.html" target="_blank" rel="noopener">Privacy notice</a> · <a href="terms.html" target="_blank" rel="noopener">Terms of use and copyright</a></p><p class="small">© Course notes of KK Learning App - Cyber Law. For registered students only. Copying, sharing or publishing is not allowed.</p>';
  }
  function publishPanel(note){
    box.innerHTML = '<h2>Publish the app</h2><p>' + (location.hash === "#publish" ? "Use this page to publish or replace the app file." : "The app itself is not in the database yet" + (note ? " ("+esc(note)+")" : "") + ".") + ' ' + (location.hash === "#publish" ? "Choose <b>app.html</b> and/or any chapter files (ch11.html, unit1.html, revision.html …) from the content folder and press Publish." : "Choose <b>app.html</b> from the content folder and press Publish.") + '</p><p><input type="file" id="appFile" accept=".html"' + (location.hash === "#publish" ? " multiple" : "") + '> <button class="btn solid" type="button" id="appGo">Publish</button></p><div class="admin-err" id="gateMsg"></div>';
  }
  function inject(html){
    var d = new DOMParser().parseFromString(html, "text/html"), codes = [];
    Array.prototype.forEach.call(d.querySelectorAll("head style, body style"), function(s){ var n = document.createElement("style"); n.textContent = s.textContent; document.head.appendChild(n); });
    Array.prototype.forEach.call(d.body.querySelectorAll("script"), function(s){ codes.push(s.textContent); s.parentNode.removeChild(s); });
    // keep what other scripts put into the page (App Check's reCAPTCHA container and badge live in the body)
    var keep = Array.prototype.filter.call(document.body.children, function(el){ return el.id !== "stub" && el.id !== "stubBox" && el.tagName !== "SCRIPT" && el.tagName !== "STYLE" && el.tagName !== "LINK"; });
    document.body.className = "locked"; document.body.innerHTML = d.body.innerHTML;
    keep.forEach(function(el){ document.body.appendChild(el); });
    codes.forEach(function(t){ var s = document.createElement("script"); s.textContent = t; document.head.appendChild(s); document.head.removeChild(s); });
  }
  function loadApp(){
    if(loading) return; loading = true; draw();
    C().getContent("app").then(inject).catch(function(e){
      loading = false;
      if(st.state === "admin") publishPanel(""); else { st = {state:"error", notice:"The app could not be loaded. Check your internet connection, or contact Admin."}; draw(); }
    });
  }
  // teacher only: open your-site/#check after logging in to test the connection (works even if the app file is stuck)
  // students: open your-site/#verify and log in to see why a verification is not recorded
  function showVerify(){
    box.innerHTML = '<h2>Verification check</h2><p id="vkOut">Checking\u2026</p><p><button class="btn" type="button" id="vkOut2">Log out</button></p>';
    document.getElementById("vkOut2").onclick = function(){ C().logout().then(function(){ location.hash = ""; location.reload(); }); };
    C().verifyReport().then(function(r){ document.getElementById("vkOut").innerHTML = r.map(function(x){ return '<p class="'+(x.ok?"admin-ok":"admin-err")+'">'+(x.ok?"\u2713 ":"\u2717 ")+esc(x.name)+': '+esc(String(x.detail))+(x.ok||!x.hint?"":'<br><small>'+esc(x.hint)+'</small>')+'</p>'; }).join(""); })
      .catch(function(e){ document.getElementById("vkOut").textContent = "Could not run the check: " + ((e && (e.code || e.message)) || "unknown"); });
  }
  function showCheck(){
    box.innerHTML = '<h2>Connection check</h2><p id="ckOut">Checking… (up to 30 seconds)</p><p><a href="./">Back to the app</a></p>';
    C().diagnose().then(function(r){ document.getElementById("ckOut").innerHTML = r.map(function(x){ return '<p class="'+(x.ok?"admin-ok":"admin-err")+'">'+(x.ok?"\u2713 ":"\u2717 ")+esc(x.name)+': '+esc(String(x.detail))+(x.ok||!x.hint?"":'<br><small>'+esc(x.hint)+'</small>')+'</p>'; }).join(""); })
      .catch(function(e){ document.getElementById("ckOut").textContent = "Could not run the check: " + ((e && (e.code || e.message)) || "unknown"); });
  }
  function onAuth(a){
    st = a; if(started) return;
    if(a.state === "verify"){ started = true; showVerify(); return; }
    if(a.state === "admin" && location.hash === "#publish"){ started = true; publishPanel(""); return; }
    if(a.state === "admin" && location.hash === "#check"){ started = true; showCheck(); return; }
    if(a.state === "approved" || a.state === "admin"){ started = true; loadApp(); return; }
    draw();
  }
  document.addEventListener("click", function(e){
    var t = e.target; if(!t.closest) return;
    var g = t.closest("[data-g]"); if(g){ tab = g.getAttribute("data-g"); msg = ""; st.notice = ""; draw(); return; }
    if(t.id === "stReload"){ location.reload(); return; }
    if(t.id === "lgForgot"){
      var em = (document.getElementById("lgEmail").value || "").trim();
      if(!em){ msg = "Type your e-mail id first, then tap Forgot password."; draw(); return; }
      C().resetPassword(em).then(function(){ msg = "A password reset link has been sent, if this e-mail is registered."; draw(); }).catch(function(x){ msg = x.message; draw(); });
    }
    if(t.id === "appGo"){
      var fl = Array.prototype.slice.call(document.getElementById("appFile").files), out = document.getElementById("gateMsg"); if(!fl.length){ out.textContent = "Choose app.html first."; return; }
      var ok = 0, bad = [];
      fl.reduce(function(p, f){ return p.then(function(){
        var v = f.name.replace(/\.html$/i, "");
        if(!/^[a-z0-9-]{1,40}$/.test(v)){ bad.push(f.name + " (name not allowed: use small letters, digits and dashes only)"); return; }
        out.className = "admin-ok"; out.textContent = "Uploading " + f.name + "\u2026 (" + (ok + bad.length + 1) + " of " + fl.length + ")";
        return f.text().then(function(x){ return C().putContent(v, x); }).then(function(){ ok++; }).catch(function(e){ bad.push(f.name + " (" + ((e && (e.code || e.message)) || "unknown reason") + ")"); });
      }); }, Promise.resolve()).then(function(){
        out.className = bad.length ? "admin-err" : "admin-ok";
        out.textContent = ok + " file(s) published." + (bad.length ? " Problems: " + bad.join(", ") + ". Check the latest firestore.rules are published and that you are signed in as the teacher." : " You can now open the app.");
        if(ok && location.hash !== "#publish"){ loading = false; started = false; loadApp(); }
      });
    }
  });
  document.addEventListener("submit", function(e){
    var f = e.target;
    if(f.id === "loginForm"){
      e.preventDefault(); msg = ""; st.notice = ""; busy = true; var em = document.getElementById("lgEmail").value.trim(), pw = document.getElementById("lgPass").value; draw();
      C().login(em, pw).then(function(){ busy = false; if(!started) draw(); }).catch(function(x){ busy = false; msg = x.message; draw(); });
    }
    if(f.id === "regForm"){
      e.preventDefault(); msg = "";
      var v = function(i){ return document.getElementById(i).value.trim(); };
      var d = {name:v("rgName"), email:v("rgEmail"), roll:v("rgRoll"), programme:v("rgProg")};
      var p1 = document.getElementById("rgPass").value, p2 = document.getElementById("rgPass2").value; rv = d;
      if(p1.length < 10){ msg = "Use a password of at least 10 characters."; draw(); return; }
      if(p1 !== p2){ msg = "The two passwords are not the same."; draw(); return; }
      busy = true; draw();
      C().register(d, p1).then(function(){ busy = false; rv = {}; tab = "login"; msg = "Registration received. We sent a link to your e-mail (check spam too). Click it, then log in once. The admin can approve you only after your e-mail is verified."; draw(); }).catch(function(x){ busy = false; msg = x.message; draw(); });
    }
  });
  function bind(){ if(!C()) return; if(!C().configured){ draw(); return; } C().onAuth(onAuth); }
  document.addEventListener("cl-cloud-ready", bind); if(window.CLCloud) bind(); else draw();
  setTimeout(function(){ if(!C()){ box.innerHTML = '<h2>Cannot connect</h2><p class="admin-err">The login service did not respond. Check your internet connection and reload the page.</p>'; } }, 9000);
})();
