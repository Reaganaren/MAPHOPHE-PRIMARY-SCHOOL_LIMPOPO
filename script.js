// small script to set years in footers
document.addEventListener('DOMContentLoaded', function(){
  const y = new Date().getFullYear();
  for(let i=1;i<=6;i++){
    const el = document.getElementById('year' + (i===1? ''+ '' : i));
    // some pages used different ids; set all matching
    const els = document.querySelectorAll('[id^="year"]');
    els.forEach(node => node.textContent = y);
    break;
  }
});
