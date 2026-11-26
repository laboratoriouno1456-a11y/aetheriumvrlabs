export const projectsData = [
    {
        title: "Turismo Santander",
        titleEn: "Santander Tourism",
        description: "Plataforma interactiva de turismo regional accesible enfocada en experiencias inmersivas y promoción cultural.",
        descriptionEn: "An accessible regional tourism platform focused on immersive experiences and cultural promotion.",
        status: "Desplegado / Activo",
        link: "https://dev.turismo-santander.desarrollos-pablo-carvajal.com/"
    },
    {
        title: "Supermarket Sena Tycoon",
        titleEn: "Supermarket Sena Tycoon",
        description: "Simulación interactiva empresarial y gestión comercial estilo Tycoon en entornos 3D/VR.",
        descriptionEn: "An interactive business simulation and Tycoon-style commercial management experience in 3D/VR environments.",
        status: "Desplegado / Activo",
        link: "https://supermarket-sena-tycoon.vercel.app/"
    },
    {
        title: "Meta Login",
        titleEn: "Meta Login",
        description: "Sistema de autenticación inmersivo e interactivo diseñado para plataformas y entornos virtuales.",
        descriptionEn: "An immersive, interactive authentication system designed for virtual platforms and environments.",
        status: "Desplegado / Activo",
        link: "https://meta-login-sigma.vercel.app/"
    }
];

export const teamData = [
    {
        name: "Andrés",
        role: "Co-Fundador & Lead Software Architect",
        roleEn: "Co-founder & Lead Software Architect",
        github: "https://github.com/andresserginho"
    },
    {
        name: "David Ramirez",
        role: "Co-Fundador & Systems Engineer",
        roleEn: "Co-founder & Systems Engineer",
        github: "https://github.com/manolora67-cloud"
    },
    {
        name: "Javier Armando",
        role: "Co-Fundador & Immersive Tech Developer",
        roleEn: "Co-founder & Immersive Tech Developer",
        github: "https://github.com/moz-glitch"
    }
];

export function renderContent(language = "es") {
    const isEnglish = language === "en";
    const projectsGrid = document.getElementById('projects-grid');
    if (projectsGrid) {
        projectsGrid.innerHTML = projectsData.map(p => `
            <div class="card card-project">
                <h3>${isEnglish ? p.titleEn : p.title}</h3>
                <p>${isEnglish ? p.descriptionEn : p.description}</p>
                <div class="card-footer">
                    <span class="badge">${isEnglish ? "Deployed / Active" : p.status}</span>
                    <a href="${p.link}" target="_blank" rel="noopener noreferrer" class="btn-link">${isEnglish ? "🔗 Visit Website" : "🔗 Visitar Sitio"}</a>
                </div>
            </div>
        `).join('');
    }

    const teamGrid = document.getElementById('team-grid');
    if (teamGrid) {
        teamGrid.innerHTML = teamData.map(t => `
            <div class="card card-team">
                <h3>${t.name}</h3>
                <p class="role-text">${isEnglish ? t.roleEn : t.role}</p>
                <a href="${t.github}" target="_blank" rel="noopener noreferrer" class="btn-primary">${isEnglish ? "View GitHub" : "Ver GitHub"}</a>
            </div>
        `).join('');
    }
}