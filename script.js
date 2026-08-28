document.addEventListener('DOMContentLoaded', () => {
    const menuBtn = document.querySelector('.menu-btn');
    const closeBtn = document.querySelector('.close-sidebar-btn');
    const sidebar = document.querySelector('.sidebar');
    const hasSubmenuLinks = document.querySelectorAll('.has-submenu > a');
    const scrollToTopBtn = document.querySelector('.scroll-to-top');

    // Toggle sidebar (agora um menu suspenso)
    menuBtn.addEventListener('click', () => {
        sidebar.classList.add('open');
    });

    closeBtn.addEventListener('click', () => {
        sidebar.classList.remove('open');
    });

    // Close sidebar when clicking outside
    document.addEventListener('click', (event) => {
        if (!sidebar.contains(event.target) && !menuBtn.contains(event.target)) {
            sidebar.classList.remove('open');
        }
    });

    // Toggle submenu and handle smooth scroll for submenu links
    hasSubmenuLinks.forEach(link => {
        link.addEventListener('click', (event) => {
            event.preventDefault();
            const parentLi = link.parentElement;
            const submenu = parentLi.querySelector('.submenu');
            const arrow = link.querySelector('.submenu-arrow');

            if (submenu) {
                // Alternar a exibição do submenu
                const isSubmenuVisible = submenu.style.display === 'block';
                submenu.style.display = isSubmenuVisible ? 'none' : 'block';
                arrow.classList.toggle('rotated', !isSubmenuVisible);
            }
        });
    });

    // Handle smooth scrolling for all links in the sidebar
    const sidebarLinks = document.querySelectorAll('.sidebar-nav a');
    sidebarLinks.forEach(link => {
        link.addEventListener('click', (event) => {
            const targetId = link.getAttribute('href');
            
            // Verifica se o link é o pai "Produtos"
            const isParentLink = link.parentElement.classList.contains('has-submenu');
            
            // Para o link pai "Produtos", evitamos a rolagem
            if (isParentLink) {
                event.preventDefault();
                return; 
            }

            // Se o link for válido, faz a rolagem
            if (targetId && targetId.startsWith('#')) {
                event.preventDefault();
                
                // Trata o link "Início"
                if (targetId === '#') {
                    window.scrollTo({
                        top: 0,
                        behavior: 'smooth'
                    });
                } else {
                    const targetSection = document.querySelector(targetId);
                    if (targetSection) {
                        const headerHeight = document.querySelector('.header').offsetHeight;
                        const targetPosition = targetSection.getBoundingClientRect().top + window.pageYOffset - headerHeight;

                        window.scrollTo({
                            top: targetPosition,
                            behavior: 'smooth'
                        });
                    }
                }
                
                // Fecha a barra lateral após o clique
                sidebar.classList.remove('open');
            }
        });
    });

    // Lógica para os botões "Fazer Orçamento" de cada produto
    const productBudgetButtons = document.querySelectorAll('.budget-product-btn');
    
    productBudgetButtons.forEach(button => {
        button.addEventListener('click', (event) => {
            event.preventDefault();
            const productName = button.getAttribute('data-product-name');
            const message = encodeURIComponent(`Olá, Nascimento Mármores! Vi um de seus produtos no site e me interessei por este produto: ${productName}. Poderiam me enviar um orçamento?`);
            const whatsappLink = `https://wa.me/5581985144561?text=${message}`;
            
            window.open(whatsappLink, '_blank');
        });
    });

    // Scroll to top functionality
    window.addEventListener('scroll', () => {
        if (window.scrollY > 300) {
            scrollToTopBtn.classList.add('visible');
        } else {
            scrollToTopBtn.classList.remove('visible');
        }
    });

    scrollToTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });

    // Lógica para as abas (agora no menu)
    document.querySelectorAll('.sidebar-nav .submenu a').forEach(link => {
        link.addEventListener('click', () => {
            const targetId = link.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            if (targetSection) {
                const headerHeight = document.querySelector('.header').offsetHeight;
                const targetPosition = targetSection.getBoundingClientRect().top + window.pageYOffset - headerHeight;
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
                sidebar.classList.remove('open');
            }
        });
    });

    // --- Efeito de entrada para o texto de introdução ---
    const infoIntroText = document.querySelector('.info-intro-text');
    let hasInteracted = false;

    const showIntroText = () => {
        if (!hasInteracted) {
            infoIntroText.classList.add('visible');
            hasInteracted = true;
        }
    };

    document.addEventListener('click', showIntroText, { once: true });
    document.addEventListener('touchstart', showIntroText, { once: true });
});
