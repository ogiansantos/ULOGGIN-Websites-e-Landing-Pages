// ===== CONFIGURE AQUI =====
const WHATSAPP = "5551995028259"; // DDI + DDD + número, só números
const MENSAGEM = "Olá! Quero um orçamento de site.";

// ===== Links do WhatsApp =====
document.querySelectorAll(".whatsapp-link").forEach(link => {
  link.href = "https://wa.me/" + WHATSAPP + "?text=" + encodeURIComponent(MENSAGEM);
});

// ===== Menu do celular =====
const menuBtn = document.getElementById("menuBtn");
const nav = document.getElementById("nav");
menuBtn.addEventListener("click", () => nav.classList.toggle("aberto"));
nav.querySelectorAll("a").forEach(a => a.addEventListener("click", () => nav.classList.remove("aberto")));

// ===== Banner: imagem primeiro, vídeo só quando 100% baixado =====
const img = document.getElementById("bannerImg");
const video = document.getElementById("bannerVideo");

fetch("assets/video-mascote.mp4")
  .then(r => r.blob())
  .then(blob => {
    video.src = URL.createObjectURL(blob);
    video.addEventListener("canplay", () => {
      video.play().catch(() => { });  
      video.style.display = "block";
      img.style.display = "none";
    }, { once: true });
  })
  .catch(() => { }); // se falhar, a imagem continua no lugar

// ===== Traço no menu conforme a seção na tela =====
const linksMenu = document.querySelectorAll(".nav a");
const secoesMenu = document.querySelectorAll("section[id]");

function marcarAtivo(id) {
  linksMenu.forEach(l => {
    l.classList.toggle("ativo", l.getAttribute("href") === "#" + id);
  });
}

const observer = new IntersectionObserver(entradas => {
  entradas.forEach(entrada => {
    if (entrada.isIntersecting) marcarAtivo(entrada.target.id);
  });
}, { rootMargin: "-40% 0px -55% 0px" });

secoesMenu.forEach(s => observer.observe(s));

// Contato é curta e pode nunca chegar ao centro da tela,
// então marca ela quando chegar no fim da página
window.addEventListener("scroll", () => {
  const noFim = window.innerHeight + window.scrollY >= document.body.offsetHeight - 5;
  if (noFim) marcarAtivo("contato");
});

// ===== Ano do rodapé automático =====
document.getElementById("ano").textContent = new Date().getFullYear();