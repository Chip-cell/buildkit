  /* §57/§65-67 — theme applied as early as physically possible, before <style> is even
     parsed, so there is never a flash of the wrong theme. Explicit user choice (LIGHT/DARK)
     is persisted in localStorage; with no explicit choice, "system" is used and the
     prefers-color-scheme media query in the stylesheet itself handles it live (see the
     @media(prefers-color-scheme:dark) block in <style>) -- so in the SYSTEM case this
     script intentionally does NOT set data-theme at all, leaving that CSS block in charge,
     including live updates if the OS theme changes mid-session with no page reload. */
  (function(){
    try{
      var saved=localStorage.getItem("bk-theme");
      if(saved==="light"||saved==="dark"){document.documentElement.setAttribute("data-theme",saved);}
    }catch(e){/* localStorage unavailable (private mode etc.) -- system preference still applies via CSS */}
  })();
  