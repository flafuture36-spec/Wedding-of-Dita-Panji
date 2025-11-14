
const openBtn=document.getElementById("openBtn");
const opening=document.getElementById("opening");
const content=document.getElementById("content");
const bgm=document.getElementById("bgm");

openBtn.addEventListener("click", () => {
    opening.classList.add("opening-animate");

    setTimeout(() => {
        opening.style.display = "none";
        content.classList.remove("hidden");
        content.classList.add("show");
        bgm.play();
        startLeaves();
    }, 1200); // Sama dengan durasi animasi meltFade
});

const target=new Date("Dec 5,2025 11:00:00").getTime();
const el=document.getElementById("countdown");

setInterval(()=>{
 const now=new Date().getTime();
 const diff=target-now;
 const d=Math.floor(diff/(1000*60*60*24));
 const h=Math.floor((diff%(1000*60*60*24))/(1000*60*60));
 const m=Math.floor((diff%(1000*60*60))/(1000*60));
 const s=Math.floor((diff%(1000*60))/1000);
 el.innerHTML=`${d} Hari : ${h} Jam : ${m} Menit : ${s} Detik`;
},1000);

function startLeaves() {
    const cont = document.getElementById("leafContainer");

    setInterval(() => {
        const lf = document.createElement("div");
        lf.classList.add("leaf");

        // posisi horizontal random
        lf.style.left = Math.random() * 100 + "vw";

        // ukuran daun random tapi lebih kecil & elegan
        const size = 15 + Math.random() * 10;
        lf.style.width = size + "px";
        lf.style.height = size + "px";

        // durasi diperpanjang → jatuhnya lebih lambat
        lf.style.animationDuration = (10 + Math.random() * 5) + "s";

        cont.appendChild(lf);

        // hapus daun setelah selesai
        setTimeout(() => lf.remove(), 15000);

    }, 1200); // interval lebih lama → jumlah daun sedikit
}