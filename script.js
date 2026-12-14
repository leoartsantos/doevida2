(() => {
    const blocoMapa = document.querySelector(".hemocentros-box");
    if (!blocoMapa) return;

    const termoBusca = "unidade de coleta de sangue";
    const botaoAtual = blocoMapa.querySelector(":scope > button");
    const campoLocal = blocoMapa.querySelector(".pesquisa-cidade input[type='text']");
    const botaoRegiao = blocoMapa.querySelector(".pesquisa-cidade button");
    const avisoStatus = blocoMapa.querySelector("#mensagem-localizacao");

    function abrirMapa(consulta) {
        const janela = window.open(`https://www.google.com/maps/search/${consulta}`, "_blank");
        if (!janela && avisoStatus) {
            avisoStatus.textContent = "O navegador bloqueou a nova aba. Permita pop-ups para este site.";
        }
    }

    function localizarPontoAtual() {
        if (!avisoStatus) return;

        if (!navigator.geolocation) {
            avisoStatus.textContent = "Seu navegador não suporta localização.";
            return;
        }

        avisoStatus.textContent = "Buscando sua localização...";

        navigator.geolocation.getCurrentPosition(
            (posicao) => {
                const lat = posicao.coords.latitude;
                const lng = posicao.coords.longitude;
                const termoCodificado = encodeURIComponent(termoBusca);

                avisoStatus.textContent = "Localização encontrada! Abrindo o mapa...";
                abrirMapa(`${termoCodificado}/@${lat},${lng},13z`);
            },
            () => {
                avisoStatus.textContent =
                    "Não foi possível acessar sua localização. Verifique a permissão do navegador.";
            }
        );
    }

    function pesquisarPorLocal() {
        if (!avisoStatus || !campoLocal) return;

        const valorDigitado = campoLocal.value.trim();

        if (valorDigitado === "") {
            avisoStatus.textContent = "Digite uma localidade ou CEP.";
            return;
        }

        const consultaCodificada = encodeURIComponent(`${termoBusca} em ${valorDigitado}`);
        abrirMapa(consultaCodificada);
    }

    if (botaoAtual) {
        botaoAtual.addEventListener("click", localizarPontoAtual);
    }

    if (botaoRegiao) {
        botaoRegiao.addEventListener("click", pesquisarPorLocal);
    }

    if (campoLocal) {
        campoLocal.addEventListener("keydown", (evento) => {
            if (evento.key === "Enter") {
                evento.preventDefault();
                pesquisarPorLocal();
            }
        });
    }
})();