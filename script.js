function abrirCarta() {

    document.getElementById("envelope").style.display = "none";

    document.getElementById("carta").classList.remove("hidden");

    const musica = 
    document.getElementById("musica");
    musica.play().catch(() => {});

    iniciarCoracoes();
}

function iniciarCoracoes() {
    setInterval(() => {
        const coracao =
        document.createElement("div");
        coracao.innerText = "❤️";
        coracao.style.position = "fixed";
        coracao.style.left = Math.random()
        * 100 + "vw";
        coracao.style.top = "-20px"
        coracao.style.fontsize =
        Math.random() * 20 + 20 + "px";
        coracao.style.opacity =
        Math.random();
        coracao.style.animation = "cair 6s linear";

        document.body.appendChild(coracao);

        setTimeout(() => {
            coracao.remove();
        }, 6000);
    }, 400);
}