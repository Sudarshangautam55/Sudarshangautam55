// Hamburger toggle
function toggleMenu() {
  document.getElementById("navLinks").classList.toggle("show");
}

// Tabs
function openTab(evt, tabName) {
  var i, tabcontent, tablinks;
  tabcontent = document.getElementsByClassName("tabcontent");
  for (i=0;i<tabcontent.length;i++){ tabcontent[i].style.display="none"; }
  tablinks = document.getElementsByClassName("tablinks");
  for (i=0;i<tablinks.length;i++){ tablinks[i].className = tablinks[i].className.replace(" active",""); }
  document.getElementById(tabName).style.display="block";
  evt.currentTarget.className += " active";
}

// Scroll animation
const sections = document.querySelectorAll("section");
window.addEventListener("scroll", function(){
  sections.forEach(section=>{
    const rect = section.getBoundingClientRect();
    if(rect.top < window.innerHeight - 100){
      section.classList.add("show");
    }
  });
});

// Live Date & Time
function updateDateTime(){
  const now = new Date();
  const options = {weekday:'long', year:'numeric', month:'long', day:'numeric', hour:'2-digit', minute:'2-digit', second:'2-digit'};
  let greg = now.toLocaleString('en-US', options);
  let vikramSamvatYear = now.getFullYear() + 57; 
  let vikramSamvat = `वि.सं. ${vikramSamvatYear} / ${now.toLocaleDateString()}`;
  document.getElementById("datetime").innerText = `${greg} | ${vikramSamvat}`;
}
setInterval(updateDateTime,1000);
updateDateTime();

// Multilingual toggle
let currentLang = 'en';
function toggleLanguage(){
  currentLang = currentLang === 'en' ? 'sa' : 'en';
  document.querySelectorAll('[data-en]').forEach(el=>{
    el.innerText = el.getAttribute(`data-${currentLang}`);
  });
}

// Activate first tab by default
document.addEventListener("DOMContentLoaded", function(){ 
  var tabs = document.getElementsByClassName("tablinks");
  if(tabs.length>0){ tabs[0].click(); }
});
