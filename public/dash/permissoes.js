
function exibirBloqueioPermissao(mensagem) {
    let bloqueioExistente = document.getElementById("bloqueio-permissao");

    if (bloqueioExistente) {
        return;
    }

    let bloqueio = document.createElement("div");
    bloqueio.id = "bloqueio-permissao";

    bloqueio.innerHTML = `
        <div id="mensagem-bloqueio">
            <span id="icone-cadeado">🔒</span>
            <h2>Acesso restrito</h2>
            <p>${mensagem}</p>
        </div>
    `;

    document.body.appendChild(bloqueio);
}
