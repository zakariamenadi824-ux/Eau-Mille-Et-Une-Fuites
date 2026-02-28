document.addEventListener('DOMContentLoaded', () => {
    lucide.createIcons();

    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 20) {
            navbar.classList.add('shadow-md', 'bg-white/95');
            navbar.classList.remove('bg-white/80', 'shadow-sm');
        } else {
            navbar.classList.remove('shadow-md', 'bg-white/95');
            navbar.classList.add('bg-white/80', 'shadow-sm');
        }
    });

    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    document.querySelectorAll('.reveal-up').forEach(el => {
        observer.observe(el);
    });

    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    mobileMenuBtn.addEventListener('click', () => {
        const menu = document.createElement('div');
        menu.className = 'fixed inset-0 bg-white z-[60] flex flex-col items-center justify-center p-6 transition-opacity duration-300 opacity-0';
        
        const closeBtn = document.createElement('button');
        closeBtn.className = 'absolute top-6 right-6 text-primary';
        closeBtn.innerHTML = '<i data-lucide="x" class="w-8 h-8"></i>';
        
        const links =[
            { href: '#services', text: 'Services' },
            { href: '#about', text: 'À Propos' },
            { href: '#reviews', text: 'Avis' },
            { href: '#gallery', text: 'Réalisations' },
            { href: '#contact', text: 'Contact' }
        ];
        
        const navList = document.createElement('div');
        navList.className = 'flex flex-col items-center gap-8 text-2xl font-semibold text-primary';
        
        links.forEach(link => {
            const a = document.createElement('a');
            a.href = link.href;
            a.innerText = link.text;
            a.addEventListener('click', () => {
                closeMenu();
            });
            navList.appendChild(a);
        });
        
        menu.appendChild(closeBtn);
        menu.appendChild(navList);
        document.body.appendChild(menu);
        
        lucide.createIcons({ root: menu });
        
        requestAnimationFrame(() => {
            menu.classList.remove('opacity-0');
        });
        
        document.body.style.overflow = 'hidden';
        
        const closeMenu = () => {
            menu.classList.add('opacity-0');
            setTimeout(() => {
                menu.remove();
                document.body.style.overflow = '';
            }, 300);
        };
        
        closeBtn.addEventListener('click', closeMenu);
    });
});
