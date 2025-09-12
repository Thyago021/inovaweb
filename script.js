// script.js - dropdown desktop com debug e proteção
document.addEventListener('DOMContentLoaded', () => {
    console.log('[script.js] carregado');

    // === DROPDOWN DESKTOP ===
    const dropdownToggle = document.getElementById('dropdown-toggle');
    if (!dropdownToggle) {
        console.warn('[script.js] #dropdown-toggle não encontrado');
    } else {
        const dropdown = dropdownToggle.closest('.dropdown') || dropdownToggle.parentElement;
        const dropdownMenu = dropdown.querySelector('.dropdown-menu');

        if (!dropdownMenu) {
            console.warn('[script.js] .dropdown-menu não encontrado dentro de', dropdown);
        } else {
            console.log('[script.js] dropdown inicializado:', dropdown, dropdownMenu);

            // Função utilitária
            const closeDropdown = () => {
                if (dropdownMenu.classList.contains('active')) {
                    // dropdownMenu.style.display = 'none'
                    dropdownMenu.style.setProperty('display', dropdownMenu.classList.contains('active') ? 'flex' : 'none');
                    dropdownMenu.classList.remove('active');
                    console.log('[script.js] dropdown fechado');
                    dropdownMenu.style.setProperty('display', dropdownMenu.classList.contains('active') ? 'flex' : 'none', "!important");

                }
            };

            // Toggle no clique do botão (evita borbulhamento)
            dropdownToggle.addEventListener('click', (e) => {
                e.preventDefault();
                e.stopPropagation(); // importante: impede document click imediato
                dropdownMenu.classList.toggle('active');
                console.log(dropdownMenu)
                dropdownMenu.style.setProperty('display', dropdownMenu.classList.contains('active') ? 'flex' : 'none');
                // dropdownMenu.style.display = 'flex';
                console.log('[script.js] toggle clicado — ativo?', dropdownMenu.classList.contains('active'), '!important');
            });

            // Fecha ao clicar fora
            document.addEventListener('click', (e) => {
                if (!dropdown.contains(e.target)) {
                    if (dropdownMenu.classList.contains('active')) {
                        // dropdownMenu.style.display = 'none';
                        dropdownMenu.classList.remove('active');
                        dropdownMenu.style.setProperty('display', dropdownMenu.classList.contains('active') ? 'flex' : 'none', "!important");

                        console.log('[script.js] fechado por clique fora');
                    }
                }
            });

            // Fecha com Esc
            document.addEventListener('keydown', (e) => {
                if (e.key === 'Escape') closeDropdown();
            });

            // Fecha ao clicar num link do submenu
            dropdownMenu.querySelectorAll('a').forEach(a => {
                a.addEventListener('click', () => {
                    // se for um link que navega, isso pode nem ser necessário, mas é útil quando o link é #
                    dropdownMenu.classList.remove('active');
                    console.log('[script.js] fechado por clique em link do submenu');
                });
            });
        }
    }

    // === CARROSSEL (seu código original, mantido com proteção) ===
    try {
        const cards = document.getElementById("cards");
        const prevBtn = document.getElementById("prev");
        const nextBtn = document.getElementById("next");
        let index = 0;

        if (cards && prevBtn && nextBtn) {
            function showCard(i) {
                const cardWidth = cards.children[0].offsetWidth;
                cards.style.transform = `translateX(${-i * cardWidth}px)`;
            }

            prevBtn.addEventListener("click", () => {
                index = (index - 1 + cards.children.length) % cards.children.length;
                showCard(index);
            });

            nextBtn.addEventListener("click", () => {
                index = (index + 1) % cards.children.length;
                showCard(index);
            });
        }
    } catch (err) {
        console.error('[script.js] erro no carrossel:', err);
    }

    // === CADASTRO (mantive seu código com try/catch) ===
    try {
        const form = document.getElementById("cadastroForm");
        if (form) {
            form.addEventListener("submit", function (e) {
                e.preventDefault();

                const nome = document.getElementById("nome").value.trim();
                const email = document.getElementById("email").value.trim();
                const curso = document.getElementById("curso").value;
                const mensagem = document.getElementById("mensagem");

                if (!nome || !email || !curso) {
                    mensagem.textContent = "⚠️ Preencha todos os campos!";
                    mensagem.style.color = "yellow";
                    return;
                }

                const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                if (!emailRegex.test(email)) {
                    mensagem.textContent = "⚠️ E-mail inválido!";
                    mensagem.style.color = "orange";
                    return;
                }

                mensagem.textContent = "✅ Cadastro realizado com sucesso!";
                mensagem.style.color = "lightgreen";
                form.reset();
            });
        }
    } catch (err) {
        console.error('[script.js] erro no cadastro:', err);
    }
});
