/* MENU MOBILE */

 let btnMenu = document.getElementById('btn-menu')
 let menu = document.getElementById('menu-mobile')
 let overlay = document.getElementById('overlay-menu')

 btnMenu.addEventListener('click', ()=>{
    menu.classList.add('abrir-menu')
 })

 menu.addEventListener('click', ()=>{
    menu.classList.remove('abrir-menu')
 })

 overlay.addEventListener('click', ()=>{
    menu.classList.remove('abrir-menu')
 })

 /* =================== FORMULARIO =================== */

 const form = document.getElementById('form')

 const username = document.getElementById('username')
 const email = document.getElementById('email')
 const phone = document.getElementById('phone')
 const usermessage = document.getElementById('usermessage')

 // 1) quando clicar em ENVIAR - valida tudo
  form.addEventListener("submit", (event) => {
  event.preventDefault();

  const isValid = validateForm();

  if (isValid) {
    // Simulação do envio
    form.reset();

    // limpa visual de erro
    successInput(username);
    successInput(email);
    successInput(phone);
    successInput(usermessage);

    openModal();
  } else {
    alert("Corrija os campos destacados antes de enviar.");
  }
});

 // 2) Ao digitar: se o campo ficar válido, remove error

   username.addEventListener("input", () => liveValidateRequired(username));
   usermessage.addEventListener("input", () => liveValidateRequired(usermessage));

   email.addEventListener("input", () => liveValidateEmail(email));

 // ====== FUNÇÕES DE VALIDAÇÃO ======

 function validateForm() {
   let valid = true;

   //NOME - required
   if(username.value.trim() === "") {
      errorInput(username, "Preencha seu nome");
      valid = false;
   } else {
      successInput(username);
   }

   //EMAIL - required + format
   const emailValue = email.value.trim();
   if(emailValue === "") {
      errorInput(email, "Preencha seu email")
      valid = false;
   } else if (!isValidEmail(emailValue)) {
      errorInput(email, "Digite um email válido")
      valid = false;
   } else {
      successInput(email)
   }

   // MENSAGEM DO USUARIO - required
   if (usermessage.value.trim() === "") {
      errorInput(usermessage, "Escreva sua mensagem")
      valid = false;
   } else {
      successInput(usermessage)
   }
   return valid;
 }

 // validação ao vivo para campos required

 function liveValidateRequired(input) {
   if(input.value.trim() !== "") {
      successInput(input)
   }
 }

 // validação ao vivo para email

   function liveValidateEmail(input) {
   const value = input.value.trim();

  // se estiver vazio, só limpa (não mostra erro enquanto digita)
  if (value === "") {
    successInput(input);
    return;
  }

  // se estiver com formato válido, limpa o erro
  if (isValidEmail(value)) {
    successInput(input);
  }
}

 //regex validação email
 function isValidEmail(email) {
   return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
 }

 // ====== FUNÇÕES DE UI (erro/sucesso) ======

 function errorInput(input, message) {
   const formItem = input.parentElement;

   // uso do <a> para a mensagem de error
   const textMessage = formItem.querySelector(".error-text");
   
   textMessage.innerText = message;
   formItem.classList.add("error");
 }

 function successInput(input) {
   const formItem = input.parentElement;
   const textMessage = formItem.querySelector(".error-text");

   textMessage.innerText = "";
   formItem.classList.remove("error");
 }

 /* ===== MODAL SUCESSO ===== */
const successModal = document.getElementById("successModal");
const closeModalBtn = document.getElementById("closeModalBtn");

function openModal() {
  successModal.classList.add("show");
}

function closeModal() {
  successModal.classList.remove("show");
}

// Fechar no botão
closeModalBtn.addEventListener("click", closeModal);

// Fechar clicando fora do conteúdo (no fundo escuro)
successModal.addEventListener("click", (e) => {
  if (e.target === successModal) closeModal();
});

// Fechar com ESC
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && successModal.classList.contains("show")) {
    closeModal();
  }
});