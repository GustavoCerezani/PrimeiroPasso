/* =====================================================
   CONFIGURAÇÃO DO EMAILJS (formulário do Fale conosco)

   Cole aqui os 3 valores do painel do EmailJS:
   - publicKey:  Account > General > Public Key
   - serviceId:  Email Services > Service ID
   - templateId: Email Templates > ID do modelo "chamado para a equipe"

   Estes valores são PÚBLICOS (o EmailJS foi feito para eles
   ficarem no navegador). NUNCA coloque aqui a Private Key
   nem a senha do e-mail.

   Enquanto os campos estiverem vazios, o formulário funciona
   em modo demonstração: nada é enviado e aparece o pop-up
   do protótipo.
   ===================================================== */

const CONFIG_EMAIL = {
    publicKey: "JTA1x1Tcvwrq2cBrx",
    serviceId: "service_kz79wjd",
    templateId: "template_ul4fiqf"     // modelo "Contact Us" (chamado); a confirmação vai pelo Auto-Reply
};
