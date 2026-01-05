/*****************************/
/********** BURGER ***********/
/*****************************/
// Constantes
const btnBurger = document.getElementById("btn-burger");
const headerNav = document.getElementById("header-nav");

// Handler
btnBurger.addEventListener("click", function () {
	btnBurger.classList.toggle("active");
	headerNav.classList.toggle("open");
	document.body.classList.toggle(
		"no-scroll"
	); /* Solution pour empêcher le scrolling quand nav.open */
});

/*****************************/
/********* PAGE RDV **********/
/*****************************/

// IMPORTANT : if pour encapsuler le code de la page RDV,
// sinon conflits avec la page creer-compte

if (document.getElementById("form-login")) {
	/***** FONCTIONNALITE : LABELS FLOTTANTS *****/
	// Constantes
	const inputs = document.querySelectorAll(".input-content input");
	const labels = document.querySelectorAll(".input-content label");

	// Fonction
	const activeLabels = function () {
		for (let i = 0; i < inputs.length; i++) {
			if (inputs[i].value !== "") {
				labels[i].classList.add("active");
			} else {
				labels[i].classList.remove("active");
			}
		}
	};

	// Handlers
	for (let i = 0; i < inputs.length; i++) {
		inputs[i].addEventListener("focus", function () {
			labels[i].classList.add("active");
		});
	}
	for (let i = 0; i < inputs.length; i++) {
		inputs[i].addEventListener("blur", function () {
			activeLabels();
		});
	}

	/***** FONCTIONNALITE : VERIFICATION 4 CARACTERES *****/
	// Constantes
	const loginInput = document.getElementById("login-input");
	const btnLogin = document.getElementById("btn-validation-login");
	const passwordInput = document.getElementById("password-input");
	const btnPassword = document.getElementById("btn-validation-password");

	// Fonction
	const disabledButtons = function () {
		// Bouton login
		if (loginInput.value.length >= 4) {
			btnLogin.disabled = false;
		} else {
			btnLogin.disabled = true;
		}

		// Bouton password
		if (passwordInput.value.length >= 4) {
			btnPassword.disabled = false;
		} else {
			btnPassword.disabled = true;
		}
	};

	// Handlers
	loginInput.addEventListener("input", function () {
		disabledButtons();
	});

	passwordInput.addEventListener("input", function () {
		disabledButtons();
	});

	/***** INITIALISATION AU CHARGEMENT *****/
	// IMPORTANT : solution vérifier au chargement pour éviter problème utilisation page précédente
	window.addEventListener("pageshow", function () {
		activeLabels();
		disabledButtons();
	});

	/***** FONCTIONNALITE : AFFICHAGE FORMULAIRE form-login OU form-password *****/
	// Constantes
	const formLogin = document.getElementById("form-login");
	const formPassword = document.getElementById("form-password");
	const btnBackToLogin = document.getElementById("btn-back-to-login");
	const pseudo = document.getElementById("pseudo");

	// Handlers
	formLogin.addEventListener("submit", function (e) {
		e.preventDefault(); // Empêcher le post
		pseudo.innerHTML = loginInput.value + "&nbsp;&nbsp;<i class='fa-solid fa-check'></i>";
		formLogin.classList.add("hidden");
		formPassword.classList.remove("hidden");
	});

	btnBackToLogin.addEventListener("click", function () {
		formLogin.classList.remove("hidden");
		formPassword.classList.add("hidden");
	});

	/***** FONCTIONNALITE : SOUMISSION FORMULAIRE PASSWORD *****/
	// (redirection vers traitement.html)
	// Handler
	formPassword.addEventListener("submit", function (e) {
		e.preventDefault(); // Annulation du post
		window.location.href = "traitement.html";
	});

	/***** FONCTIONNALITE : AFFICHER/MASQUER MOT DE PASSE *****/
	// Constante
	const btnDisplayPassword = document.getElementById("btn-display-password");

	// Handler
	btnDisplayPassword.addEventListener("click", function () {
		if (passwordInput.type === "password") {
			passwordInput.type = "text";
			btnDisplayPassword.innerHTML =
				'<i class="fa-solid fa-eye-slash"></i>&nbsp;Masquer le mot de passe';
			btnDisplayPassword.setAttribute("aria-pressed", "true");
		} else {
			passwordInput.type = "password";
			btnDisplayPassword.innerHTML =
				'<i class="fa-solid fa-eye"></i>&nbsp;Afficher le mot de passe';
			btnDisplayPassword.setAttribute("aria-pressed", "false");
		}
	});

	/***** FONCTIONNALITE : MODALE MOT DE PASSE OUBLIE *****/
	// Constantes
	const overlay = document.getElementById("modal-forgotten-password-overlay");
	const modalPassword = document.getElementById("modal-forgotten-password");
	const btnForgottenPassword = document.getElementById("btn-forgotten-password");
	const btnModalClose = document.getElementById("btn-modal-close");

	// Handlers
	// Handler : ouvrir la modale
	// (Animation sur modale et overlay)
	btnForgottenPassword.addEventListener("click", function () {
		overlay.classList.remove("hidden");
		overlay.classList.remove("animate__fadeOut"); // Nettoyage, sinon ça ne marche pas
		overlay.classList.add("animate__fadeIn");
		modalPassword.classList.remove("animate__fadeOut");
		modalPassword.classList.add("animate__fadeIn");

		// Réinitialiser l'état de la modale
		emailInput.value = "";
		emailSent.classList.add("hidden");
		invalidEmail.style.display = "block";
		validEmail.style.display = "none";
		btnValidationEmail.disabled = true;

		emailInput.focus();
	});

	// Handler : fermer la modale avec bouton
	// (Utilisation de animationend, comme dans la doc officielle)
	// (Animation sur modale et overlay)
	btnModalClose.addEventListener("click", function () {
		overlay.classList.remove("animate__fadeIn");
		overlay.classList.add("animate__fadeOut");
		modalPassword.classList.remove("animate__fadeIn");
		modalPassword.classList.add("animate__fadeOut");
		// Attendre la fin de l'animation
		modalPassword.addEventListener(
			"animationend",
			function () {
				overlay.classList.add("hidden");
			},
			{ once: true }
		);
	});

	// Handler : fermer la modale avec Escape (COPILOT)
	document.addEventListener("keydown", function (e) {
		if (e.key === "Escape" && !overlay.classList.contains("hidden")) {
			overlay.classList.remove("animate__fadeIn");
			overlay.classList.add("animate__fadeOut");
			modalPassword.classList.remove("animate__fadeIn");
			modalPassword.classList.add("animate__fadeOut");
			// Attendre la fin de l'animation
			modalPassword.addEventListener(
				"animationend",
				function () {
					overlay.classList.add("hidden");
				},
				{ once: true }
			);
		}
	});

	// Handler : fermer la modale sur clic overlay (COPILOT)
	overlay.addEventListener("click", function (e) {
		if (e.target === overlay) {
			modalPassword.classList.remove("animate__fadeIn");
			modalPassword.classList.add("animate__fadeOut");
			// Attendre la fin de l'animation
			modalPassword.addEventListener(
				"animationend",
				function () {
					overlay.classList.add("hidden");
				},
				{ once: true }
			);
		}
	});

	/***** FONCTIONNALITE : VALIDATION E-MAIL DANS MODALE *****/
	// Constantes
	const emailInput = document.getElementById("email-input");
	const invalidEmail = document.getElementById("invalid-email");
	const validEmail = document.getElementById("valid-email");
	const btnValidationEmail = document.getElementById("btn-validation-email");
	const emailSent = document.getElementById("email-sent");

	// Fonction
	const emailValidation = function () {
		const emailRegex = /^[a-z0-9.-_]+@[a-z0-9.-_]+\.[a-z]{2,4}$/gi; // Regex Carl
		const emailValue = emailInput.value.trim();

		if (emailRegex.test(emailValue)) {
			// E-mail valide
			btnValidationEmail.disabled = false;
			invalidEmail.style.display = "none";
			validEmail.style.display = "block";
			emailInput.classList.add("valid-email");
		} else {
			// E-mail invalide
			btnValidationEmail.disabled = true;
			invalidEmail.style.display = "block";
			validEmail.style.display = "none";
			emailInput.classList.remove("valid-email");
		}
	};

	// Handlers
	emailInput.addEventListener("input", function () {
		emailValidation();
	});

	// IMPORTANT : initialisation (bouton désactivé et message #invalid-email)
	// au chargement de la page
	window.addEventListener("pageshow", function () {
		emailValidation();
	});

	// "Envoyer" la demande de récupération
	btnValidationEmail.addEventListener("click", function () {
		// Masquer le message "adresse valide" et afficher "email envoyé"
		validEmail.style.display = "none";
		emailSent.classList.remove("hidden");

		setTimeout(function () {
			// Fermeture de la modale
			overlay.classList.remove("animate__fadeIn");
			overlay.classList.add("animate__fadeOut");
			modalPassword.classList.remove("animate__fadeIn");
			modalPassword.classList.add("animate__fadeOut");
			// Attendre la fin de l'animation
			modalPassword.addEventListener(
				"animationend",
				function () {
					overlay.classList.add("hidden");
					// Nettoyage après fermeture
					emailInput.value = "";
					emailSent.classList.add("hidden");
				},
				{ once: true }
			);
		}, 1500);
	});

	// FIN du if d'encapsulation
}

/*****************************/
/***** PAGE CREER-COMPTE *****/
/*****************************/

// IMPORTANT : encapsulation du code la page creer-compte,
// sinon conflits avec la page RDV

if (document.getElementById("form-registration")) {
	/***** FONCTIONNALITE : LABELS FLOTTANTS *****/
	// Constantes
	const inputs = document.querySelectorAll(".input-content input");
	const labels = document.querySelectorAll(".input-content label");

	// Fonction
	const activeLabels = function () {
		for (let i = 0; i < inputs.length; i++) {
			if (inputs[i].value !== "") {
				labels[i].classList.add("active");
			} else {
				labels[i].classList.remove("active");
			}
		}
	};

	// Handlers
	for (let i = 0; i < inputs.length; i++) {
		inputs[i].addEventListener("focus", function () {
			labels[i].classList.add("active");
		});
	}
	for (let i = 0; i < inputs.length; i++) {
		inputs[i].addEventListener("blur", function () {
			activeLabels();
		});
	}

	/***** INITIALISATION AU CHARGEMENT *****/
	// IMPORTANT : solution vérifier au chargement pour éviter problème utilisation page précédente
	window.addEventListener("pageshow", function () {
		activeLabels();
	});

	/***** FONCTIONNALITE : VALIDATION FORMULAIRE *****/
	// Constantes
	const formRegistration = document.getElementById("form-registration");
	const loginInput = document.getElementById("login-input");
	const passwordInput = document.getElementById("password-input");
	const emailInput = document.getElementById("email-input");
	const missingField = document.getElementById("missing-field");

	// Fonction
	const validationRegistrationForm = function () {
		// 1. Vérification 4 caractères pour login
		if (loginInput.value.length < 4) {
			missingField.textContent = "L'identifiant doit contenir au moins 4\u00A0caractères";
			return false;
		}

		// 2. Vérification 4 caractères pour password
		if (passwordInput.value.length < 4) {
			missingField.textContent = "Le mot de passe doit contenir au moins 4\u00A0caractères";
			return false;
		}

		// 3. Vérification de l'e-mail avec regex
		const emailRegex = /^[a-z0-9.-_]+@[a-z0-9.-_]+\.[a-z]{2,4}$/gi;
		if (!emailRegex.test(emailInput.value.trim())) {
			missingField.textContent = "Veuillez entrer une adresse e-mail valide";
			return false;
		}

		// 4. Tout est bien rempli
		missingField.textContent = ""; // Vider le message d'erreur
		return true;
	};

	// Handlers
	formRegistration.addEventListener("submit", function (e) {
		e.preventDefault(); // annulation du post
		if (validationRegistrationForm()) {
			window.location.href = "traitement.html";
		}
	});

	// Evénement input pour nettoyage message #missing-field quand utilisateur corrige
	for (let i = 0; i < inputs.length; i++) {
		inputs[i].addEventListener("input", function () {
			missingField.textContent = "";
		});
	}

	/***** FONCTIONNALITE : MOT DE PASSE ALEATOIRE *****/
	// Constantes
	const btnRandomPassword = document.getElementById("btn-random-password");

	// Fonction
	// Utilisation de la méthode crypto.getRandomValues(), plus sûre que Math.random()
	// (MDN : https://developer.mozilla.org/en-US/docs/Web/API/Crypto/getRandomValues)
	// https://the0x00.dev/javascript/How-to-generate-a-high-entropy-password-in-Javascript/
	const generateRandomPassword = function (length) {
		const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()_-+=<>?";
		const array = new Uint8Array(length);
		crypto.getRandomValues(array);

		let password = "";
		for (let i = 0; i < length; i++) {
			password += chars[array[i] % chars.length];
		}
		return password;
	};

	// console.log(generateRandomPassword(12)); // OK, fonctionne bien.

	// Handler
	btnRandomPassword.addEventListener("click", function () {
		passwordInput.value = generateRandomPassword(12);
		activeLabels(); // pour déplacer le label
	});

	// FIN du if d'encapsulation
}

/*****************************/
/****** BANDEAU COOKIES ******/
/*****************************/
/* global Cookies */ // Sinon ESLint pense Cookies (de js.cookie.min) n'est pas déclarée
// Constantes
const btnAcceptCookies = document.getElementById("btn-accept-cookies");
const cookieBanner = document.getElementById("cookie-banner");

// Handler
if (btnAcceptCookies && cookieBanner) {
	const cookiesAccepted = Cookies.get("cookiesAccepted");

	// Afficher le bandeau si les cookies ne sont pas acceptés
	if (cookiesAccepted !== "true") {
		cookieBanner.style.display = "block";
	}

	btnAcceptCookies.addEventListener("click", function () {
		cookieBanner.style.display = "none";
		Cookies.set("cookiesAccepted", "true", { expires: 365 });
	});
}
