const h = document.getElementById('hosts');

if(h){
  h.innerHTML = CASTS.map(x => x.name).join('<br>');
}

const c = document.getElementById('castContainer');

if(c){
  c.innerHTML = CASTS.map((x,index)=>`
    <div class="cast">
      <img src="${x.image}" class="cast-image" ">
      <h2>${x.name}</h2>
      <h3>${x.species}</h3>
      <p>${x.desc}</p>
    </div>
  `).join('');
}
const modalClose = document.getElementById("modalClose");

if(modalClose){
  modalClose.addEventListener("click",()=>{
    document.getElementById("castModal").classList.remove("show");
  });
}

const observer = new IntersectionObserver((entries)=>{
  entries.forEach(entry=>{
    if(entry.isIntersecting){
      entry.target.classList.add("show");
    }
  });
});

document.querySelectorAll(".fade-in").forEach(el=>{
  observer.observe(el);
});
const bgmButton = document.getElementById("bgmButton");
const bgm = document.getElementById("bgm");

if(bgmButton && bgm){

  bgmButton.addEventListener("click",()=>{

    if(bgm.paused){
      bgm.play();
      bgmButton.innerHTML = "🕯 奏楽中";
    }else{
      bgm.pause();
      bgmButton.innerHTML = "🕯 夜想曲";
    }

  });

}
const openingMovie = document.getElementById("openingMovie");

if(openingMovie){
  setTimeout(()=>{
    openingMovie.style.display = "none";
  }, 7600);
}
document.addEventListener("click",(e)=>{

  for(let i = 0; i < 14; i++){

    const particle = document.createElement("span");

    particle.className = "click-particle";

    particle.style.left = e.clientX + "px";
    particle.style.top = e.clientY + "px";

    const angle = Math.random() * Math.PI * 2;
    const distance = Math.random() * 90 + 30;

    const x = Math.cos(angle) * distance;
    const y = Math.sin(angle) * distance;

    particle.style.setProperty("--x", x + "px");
    particle.style.setProperty("--y", y + "px");

    document.body.appendChild(particle);

    setTimeout(()=>{
      particle.remove();
    },800);

  }

});