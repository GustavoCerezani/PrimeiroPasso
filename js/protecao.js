/* ========== PROTEÇÃO DA ÁREA LOGADA ==========
   Carregado no <head> das páginas internas (perfil, portal,
   currículo e as cópias "-interno"), ANTES de a página aparecer.

   Sem sessão de usuário (pp_sessao no localStorage), a pessoa
   vai para o login. O endereço que ela tentou abrir fica guardado
   (pp_destino) para o login mandar de volta para lá depois.

   Importante: isto é só para a navegação do protótipo. Sem servidor,
   qualquer pessoa consegue ver o HTML; proteção de verdade precisa
   de back-end.
   ============================================= */

(function () {
    let sessao = null;

    try {
        sessao = JSON.parse(localStorage.getItem("pp_sessao"));
    } catch (erro) {
        sessao = null;   // dado corrompido ou armazenamento bloqueado = sem sessão
    }

    if (sessao && sessao.tipo === "usuario") {
        return;   // logado como jovem: pode ver a página
    }

    try {
        // ex.: "curriculo.html" ou "politica-termos-interno.html#termos-de-uso"
        const pagina = window.location.pathname.split("/").pop() + window.location.hash;
        sessionStorage.setItem("pp_destino", pagina);
    } catch (erro) {
        // sem sessionStorage: depois do login vai para o portal
    }

    // replace: a página protegida não fica no "Voltar" do navegador
    window.location.replace("login-usuario.html");
})();
