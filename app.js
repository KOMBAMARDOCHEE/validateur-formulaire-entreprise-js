function validate() {
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  const validEmail = email.includes("@");
  const strongPassword = password.length >= 8;

  const msg = document.getElementById("msg");

  if (!validEmail) {
    msg.textContent = "Email invalide";
  } else if (!strongPassword) {
    msg.textContent = "Mot de passe trop faible";
  } else {
    msg.textContent = "Formulaire valide";
  }
}