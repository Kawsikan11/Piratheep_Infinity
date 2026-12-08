const services = [
"Accessory Building Construction","Basement Waterproofing","Bathroom Remodelling","Building Construction",
"Civil Engineering Consulting","Concrete Construction","Concrete Pouring","Concrete Work","Construction Management",
"Custom Home Building","Deck Construction","Demolition","Drywall Installation","Drywall Repair","Exterior Painting",
"Exterior Structural Repairs","Fan Installation","Fan Repair","Foundation Drainage","Foundation Installation",
"Foundation Pouring","Furniture Assembly","Gutter Cleaning","Home Addition Construction","Home Building",
"Home Renovations","Floor Fitting","Interior Structural Repairs","Kitchen Remodelling","New Building Construction",
"Interior Decorating","Plumbing Fixture Installation"
];

const serviceGrid = document.getElementById("serviceGrid");
const serviceSelect = document.getElementById("serviceSelect");
const search = document.getElementById("serviceSearch");
const noResults = document.getElementById("noResults");

function renderServices(filter = "") {
  const filtered = services.filter(s => s.toLowerCase().includes(filter.toLowerCase()));
  serviceGrid.innerHTML = filtered.map(service => {
    const index = services.indexOf(service) + 1;
    return `<article class="service-card"><span class="service-number">${String(index).padStart(2,"0")} / PI</span><h3>${service}</h3><p>Ask us about this service and your project requirements.</p></article>`;
  }).join("");
  noResults.hidden = filtered.length !== 0;
}
services.forEach(service => {
  const option = document.createElement("option");
  option.value = service;
  option.textContent = service;
  serviceSelect.appendChild(option);
});
renderServices();
search.addEventListener("input", e => renderServices(e.target.value));

const toggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".main-nav");
toggle.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  toggle.setAttribute("aria-expanded", String(open));
});
nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  nav.classList.remove("open");
  toggle.setAttribute("aria-expanded","false");
}));

document.getElementById("year").textContent = new Date().getFullYear();

const form = document.getElementById("enquiryForm");
form.addEventListener("submit", event => {
  event.preventDefault();
  if (!form.reportValidity()) return;
  const data = new FormData(form);
  const message = [
    "Hello Piratheep Infinity, I would like to make a project enquiry.",
    "",
    `Full name: ${data.get("name")}`,
    `Contact number: ${data.get("phone")}`,
    `Address: ${data.get("address")}`,
    `Required service: ${data.get("service")}`,
    `Project description: ${data.get("description")}`
  ].join("\n");
  const url = `https://wa.me/60183605824?text=${encodeURIComponent(message)}`;
  document.getElementById("formStatus").textContent = "Your enquiry is prepared. WhatsApp will open in a new tab; review and send the message there.";
  window.open(url, "_blank", "noopener,noreferrer");
});

const lightbox = document.getElementById("lightbox");
const lightboxImg = lightbox.querySelector("img");
document.querySelectorAll(".gallery-item").forEach(item => item.addEventListener("click", () => {
  lightboxImg.src = item.dataset.full;
  lightboxImg.alt = item.querySelector("img").alt;
  lightbox.classList.add("open");
  lightbox.setAttribute("aria-hidden","false");
}));
function closeLightbox(){
  lightbox.classList.remove("open");
  lightbox.setAttribute("aria-hidden","true");
  lightboxImg.src = "";
}
lightbox.querySelector(".lightbox-close").addEventListener("click", closeLightbox);
lightbox.addEventListener("click", e => { if(e.target === lightbox) closeLightbox(); });
document.addEventListener("keydown", e => { if(e.key === "Escape") closeLightbox(); });
