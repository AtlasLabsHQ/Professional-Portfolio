/* v2: theme switch, and the ledger's one load sequence. */
(function(){
  var root=document.documentElement;
  root.classList.add('js');

  var btn=document.getElementById('theme');
  function isDark(){
    var t=root.dataset.theme;
    return t ? t==='dark' : matchMedia('(prefers-color-scheme: dark)').matches;
  }
  function label(){var d=isDark();btn.textContent=d?'Light':'Dark';btn.setAttribute('aria-pressed',String(d));btn.setAttribute('aria-label',d?'Switch to light mode':'Switch to dark mode')}
  label();
  btn.addEventListener('click',function(){
    var next=isDark()?'light':'dark';
    root.dataset.theme=next;
    try{localStorage.setItem('v2-theme',next)}catch(e){}
    label();
  });

  // Strike each old figure, then show the new one, row by row.
  var rows=document.querySelectorAll('.ledger tbody tr');
  var calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
  rows.forEach(function(r,i){
    if(calm){r.classList.add('done');return}
    setTimeout(function(){r.classList.add('done')},500+i*420);
  });

  console.log('Hello. This page is plain HTML, CSS and about forty lines of JavaScript.');
})();
