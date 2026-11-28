(() => {
    function iniciarZoom() {
        const fotos = document.querySelectorAll(
            '.cilios-resultados .cilio-foto'
        );

        if (!fotos.length) return;

        const modal = document.createElement('div');
        modal.className = 'cilios-lightbox';
        modal.setAttribute('role', 'dialog');
        modal.setAttribute('aria-modal', 'true');
        modal.setAttribute('aria-label', 'Foto ampliada');

        const fechar = document.createElement('button');
        fechar.className = 'cilios-lightbox-fechar';
        fechar.type = 'button';
        fechar.textContent = '×';
        fechar.setAttribute('aria-label', 'Fechar imagem');

        const imagem = document.createElement('img');
        imagem.alt = '';

        modal.append(fechar, imagem);
        document.body.appendChild(modal);

        let focoAnterior = null;

        function fecharZoom() {
            modal.classList.remove('aberto');
            document.body.style.overflow = '';

            imagem.removeAttribute('src');

            if (focoAnterior) focoAnterior.focus();
        }

        function abrirZoom(foto) {
            const original = foto.querySelector('.cilio-foto-principal');
            if (!original) return;

            focoAnterior = foto;
            imagem.src = original.currentSrc || original.src;
            imagem.alt = original.alt || 'Resultado de extensão de cílios';

            modal.classList.add('aberto');
            document.body.style.overflow = 'hidden';
            fechar.focus();
        }

        fotos.forEach((foto) => {
            foto.style.cursor = 'zoom-in';
            foto.setAttribute('tabindex', '0');
            foto.setAttribute('role', 'button');
            foto.setAttribute('aria-label', 'Ampliar foto');

            foto.addEventListener('click', () => abrirZoom(foto));

            foto.addEventListener('keydown', (evento) => {
                if (evento.key === 'Enter' || evento.key === ' ') {
                    evento.preventDefault();
                    abrirZoom(foto);
                }
            });
        });

        fechar.addEventListener('click', fecharZoom);

        modal.addEventListener('click', (evento) => {
            if (evento.target === modal) fecharZoom();
        });

        document.addEventListener('keydown', (evento) => {
            if (evento.key === 'Escape' && modal.classList.contains('aberto')) {
                fecharZoom();
            }
        });
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', iniciarZoom);
    } else {
        iniciarZoom();
    }
})();
