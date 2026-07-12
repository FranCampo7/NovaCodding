const GITHUB_USER = 'FranCampo7';

async function cargarPortfolio() {
    const grid = document.getElementById('portfolioGrid');
    if (!grid) return;

    grid.innerHTML = `<div style="grid-column:1/-1;text-align:center;padding:40px;color:var(--text-muted);">Cargando proyectos...</div>`;

    try {
        const res = await fetch(`https://api.github.com/users/${GITHUB_USER}/repos?per_page=100&sort=updated`);
        const repos = await res.json();

        const proyectos = [];

        for (const repo of repos) {
        for (const branch of ['master', 'main']) {
            try {
            const r = await fetch(`https://raw.githubusercontent.com/${GITHUB_USER}/${repo.name}/${branch}/portfolio.json`);
            if (r.ok) {
                const data = await r.json();
                proyectos.push({ repo, data, branch });
                break;
            }
            } catch {}
        }
        }

        if (proyectos.length === 0) {
        grid.innerHTML = `<div style="grid-column:1/-1;text-align:center;padding:60px;color:var(--text-muted);">📂 Próximamente proyectos disponibles.</div>`;
        return;
        }

        proyectos.sort((a, b) => {
        if (b.data.destacado && !a.data.destacado) return 1;
        if (a.data.destacado && !b.data.destacado) return -1;
        return 0;
        });

        grid.innerHTML = proyectos.map(({ repo, data, branch }) => {
        const preview = `https://raw.githubusercontent.com/${GITHUB_USER}/${repo.name}/${branch}/preview.jpg`;
        const tags = (data.tags || []).map(t => `<span class="project-tag">${t}</span>`).join('');
        const techs = (data.tecnologias || []).map(t => `<span class="project-tech">${t}</span>`).join('');
        const badge = data.estado === 'en-construccion'
            ? `<span style="position:absolute;top:12px;left:12px;background:rgba(242,201,76,0.15);border:1px solid rgba(242,201,76,0.4);color:#f2c94c;font-size:0.7rem;font-weight:700;padding:4px 10px;border-radius:4px;z-index:2;">🔧 EN CONSTRUCCIÓN</span>`
            : '';
        const overlayBtn = data.url
            ? `<a href="${data.url}" target="_blank" rel="noopener" class="btn btn-outline">Ver Sitio en Vivo →</a>`
            : `<span class="btn btn-outline" style="cursor:default;">En desarrollo</span>`;
        const linkBtn = data.url
            ? `<a href="${data.url}" target="_blank" rel="noopener" class="project-link">Ver sitio →</a>`
            : `<span class="project-link" style="color:var(--text-muted);">En progreso</span>`;

        return `
            <div class="project-card fade-in" data-category="${data.categoria || 'general'}">
            <div class="project-image" style="padding:0;overflow:hidden;position:relative;">
                <img src="${preview}" alt="${data.titulo}"
                style="width:100%;height:100%;object-fit:cover;object-position:top;display:block;"
                onerror="this.outerHTML='<span style=font-size:3rem>🌐</span>'">
                ${badge}
                <div class="project-image-overlay">${overlayBtn}</div>
            </div>
            <div class="project-body">
                <div class="project-tags">${tags}</div>
                <div class="project-title">${data.titulo}</div>
                <div class="project-desc">${data.descripcion}</div>
                <div class="project-footer">
                <div class="project-techs">${techs}</div>
                ${linkBtn}
                </div>
            </div>
            </div>`;
        }).join('');

        // Filtros
        document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.onclick = () => {
            document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            const filter = btn.dataset.filter;
            document.querySelectorAll('#portfolioGrid .project-card').forEach(card => {
            const match = filter === 'all' || card.dataset.category === filter;
            card.style.display = match ? '' : 'none';
            });
        };
        });

        // Animaciones
        const obs = new IntersectionObserver(entries => {
        entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); });
        }, { threshold: 0.1 });
        document.querySelectorAll('#portfolioGrid .project-card').forEach(el => obs.observe(el));

    } catch (err) {
        console.error(err);
        grid.innerHTML = `<div style="grid-column:1/-1;text-align:center;padding:60px;color:var(--text-muted);">⚠️ No se pudieron cargar los proyectos.</div>`;
    }
}

document.addEventListener('DOMContentLoaded', cargarPortfolio);