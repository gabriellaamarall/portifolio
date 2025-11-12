document.addEventListener('DOMContentLoaded', function() {
    const lua = document.getElementById('lua');
    const menuToggle = document.getElementById('menuToggle');
    const navLinks = document.getElementById('navLinks');
    
    // Verifica se há preferência salva no localStorage
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
        document.documentElement.setAttribute('data-theme', 'dark');
    }
    
    // Adiciona evento de clique na lua
    lua.addEventListener('click', function() {
        const currentTheme = document.documentElement.getAttribute('data-theme');
        
        if (currentTheme === 'dark') {
            document.documentElement.removeAttribute('data-theme');
            localStorage.setItem('theme', 'light');
        } else {
            document.documentElement.setAttribute('data-theme', 'dark');
            localStorage.setItem('theme', 'dark');
        }
    });
    
    // Menu hambúrguer
    if (menuToggle && navLinks) {
        menuToggle.addEventListener('click', function() {
            navLinks.classList.toggle('active');
        });
        
        // Fecha o menu ao clicar em um link
        const navLinksItems = navLinks.querySelectorAll('a');
        navLinksItems.forEach(link => {
            link.addEventListener('click', () => {
                navLinks.classList.remove('active');
            });
        });
    }
    
    // Animação para habilidades técnicas e pessoais
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Habilidades técnicas
                if (entry.target.id === 'section4') {
                    const cards = entry.target.querySelectorAll('#divQuadradoHabilidades');
                    cards.forEach((card, index) => {
                        card.classList.remove('animate');
                        setTimeout(() => {
                            card.classList.add('animate');
                        }, index * 100);
                    });
                }
                // Habilidades pessoais
                if (entry.target.id === 'section5') {
                    const cards = entry.target.querySelectorAll('#divQuadradoHabilidadesPessoais');
                    cards.forEach((card, index) => {
                        card.classList.remove('animate');
                        setTimeout(() => {
                            card.classList.add('animate');
                        }, index * 100);
                    });
                }
            }
        });
    }, { threshold: 0.3 });
    
    const section4 = document.querySelector('#section4');
    const section5 = document.querySelector('#section5');
    
    if (section4) observer.observe(section4);
    if (section5) observer.observe(section5);
});