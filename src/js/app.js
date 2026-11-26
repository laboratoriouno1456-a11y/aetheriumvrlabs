import { VRSceneManager } from './three/vrScene.js';
import { renderContent } from './components/teamManager.js';
import { initializeAccessibility, translate } from './accessibility.js';

document.addEventListener('DOMContentLoaded', () => {
    const vrScene = new VRSceneManager('webgl-container');
    let currentLanguage = 'es';
    initializeAccessibility(vrScene, (language) => {
        currentLanguage = language;
        renderContent(language);
    });

    // Banner de Cookies Esenciales
    const cookieBanner = document.getElementById('cookie-banner');
    const btnAcceptCookies = document.getElementById('btn-accept-cookies');

    if (btnAcceptCookies && cookieBanner) {
        btnAcceptCookies.addEventListener('click', () => {
            cookieBanner.style.display = 'none';
        });
    }

    // Modal Hábeas Data
    const openPolicy = document.getElementById('open-policy');
    const closePolicy = document.getElementById('close-policy');
    const policyModal = document.getElementById('policy-modal');

    if (openPolicy && policyModal && closePolicy) {
        openPolicy.addEventListener('click', (e) => {
            e.preventDefault();
            policyModal.classList.add('active');
            policyModal.setAttribute('aria-hidden', 'false');
        });

        closePolicy.addEventListener('click', () => {
            policyModal.classList.remove('active');
            policyModal.setAttribute('aria-hidden', 'true');
        });
    }

    // 🛡️ SEGURIDAD ESTRICTA Y VALIDACIONES DE ENTRADA
    const quoteForm = document.getElementById('quote-form');
    const formStatus = document.getElementById('form-status');

    // Lista negra de palabras ofensivas (Español e Inglés)
    const profanityList = [
        'puta', 'mierda', 'idiota', 'estupido', 'estúpido', 'cabron', 'cabrón', 'pendejo', 'marica', 'zorra', 'imbecil', 'imbécil',
        'fuck', 'shit', 'bitch', 'asshole', 'bastard', 'cunt', 'dick', 'pussy', 'slut'
    ];

    function containsProfanity(text) {
        const lowerText = text.toLowerCase();
        return profanityList.some(word => lowerText.includes(word));
    }

    function containsSQLorXSS(text) {
        // Detecta patrones maliciosos de inyección SQL, comandos o etiquetas script
        const sqlXssPattern = /(\b(SELECT|INSERT|UPDATE|DELETE|DROP|UNION|ALTER|CREATE|TRUNCATE|EXEC|DECLARE)\b)|(--)|(;|<\s*script.*?>|['"]\s*(=|OR|AND))/i;
        return sqlXssPattern.test(text);
    }

    if (quoteForm && formStatus) {
        quoteForm.addEventListener('submit', async (e) => {
            e.preventDefault();

            const nameInput = document.getElementById('fullName').value.trim();
            const messageInput = document.getElementById('message').value.trim();
            const emailInput = document.getElementById('email').value.trim();
            const combinedText = nameInput + " " + messageInput + " " + emailInput;

            // Validación 1: Seguridad contra Inyección SQL y XSS
            if (containsSQLorXSS(combinedText)) {
                formStatus.style.color = '#ff4444';
                formStatus.textContent = translate('form.securityError', currentLanguage);
                return;
            }

            // Validación 2: Filtro de Groserías (Español e Inglés)
            if (containsProfanity(combinedText)) {
                formStatus.style.color = '#ff4444';
                formStatus.textContent = translate('form.contentError', currentLanguage);
                return;
            }

            formStatus.style.color = 'var(--accent-cyan)';
            formStatus.textContent = translate('form.sending', currentLanguage);

            const formData = new FormData(quoteForm);

            // 🛡️ OFUSCACIÓN DE ENDPOINT PRIVADO (mgakbvl protegido en memoria)
            const p1 = "https://form";
            const p2 = "spree.io/f/";
            const p3 = "mgaakbvl";
            const secureEndpoint = p1 + p2 + p3;

            try {
                const response = await fetch(secureEndpoint, {
                    method: 'POST',
                    body: formData,
                    headers: {
                        'Accept': 'application/json'
                    }
                });

                if (response.ok) {
                    formStatus.style.color = '#00ff88';
                    formStatus.textContent = translate('form.success', currentLanguage);
                    quoteForm.reset();
                } else {
                    throw new Error('Error al procesar el envío.');
                }
            } catch (error) {
                formStatus.style.color = '#ff4444';
                formStatus.textContent = translate('form.sendError', currentLanguage);
            }
        });
    }
});