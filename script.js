document.addEventListener('DOMContentLoaded', () => {

    // --- 1. CUSTOM CURSOR & MAGNETIC BUTTONS ---
    const cursor = document.querySelector('.cursor');
    const cursorFollower = document.querySelector('.cursor-follower');
    
    // Check if device is touch
    const isTouch = window.matchMedia("(pointer: coarse)").matches;
    
    if (!isTouch && cursor && cursorFollower) {
        
        let mouseX = 0, mouseY = 0;
        let followerX = 0, followerY = 0;

        window.addEventListener('mousemove', (e) => {
            mouseX = e.clientX;
            mouseY = e.clientY;
            
            // Instant center for dot
            gsap.to(cursor, { x: mouseX, y: mouseY, duration: 0, ease: "none" });
        });

        // Smooth follower
        gsap.ticker.add(() => {
            followerX += (mouseX - followerX) * 0.15;
            followerY += (mouseY - followerY) * 0.15;
            gsap.set(cursorFollower, { x: followerX, y: followerY });
        });

        // Hover effects for links and buttons
        const hoverTags = document.querySelectorAll('a, button, .filter-btn, .accordion-header, .feature-card, .menu-item, input, textarea');
        hoverTags.forEach(el => {
            el.addEventListener('mouseenter', () => {
                cursorFollower.classList.add('active');
                cursor.style.display = 'none';
            });
            el.addEventListener('mouseleave', () => {
                cursorFollower.classList.remove('active');
                cursor.style.display = 'block';
            });
        });

        // Magnetic Effect for Buttons
        const magneticElements = document.querySelectorAll('.btn-primary, .btn-outline, .logo-container');
        magneticElements.forEach(el => {
            el.addEventListener('mousemove', (e) => {
                const rect = el.getBoundingClientRect();
                const x = e.clientX - rect.left - rect.width / 2;
                const y = e.clientY - rect.top - rect.height / 2;
                
                gsap.to(el, {
                    x: x * 0.3,
                    y: y * 0.3,
                    duration: 0.3,
                    ease: "power2.out"
                });
            });
            el.addEventListener('mouseleave', () => {
                gsap.to(el, {
                    x: 0,
                    y: 0,
                    duration: 0.6,
                    ease: "elastic.out(1, 0.3)"
                });
            });
        });
    } else {
        if (cursor) cursor.style.display = 'none';
        if (cursorFollower) cursorFollower.style.display = 'none';
    }


    /* ==========================================
       2. NAV BAR SCROLL EFFECT
    ========================================== */
    const navbar = document.getElementById('navbar');
    const navContainer = navbar ? navbar.querySelector('.nav-container') : null;
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.style.background = 'rgba(5, 5, 5, 0.95)';
            navbar.style.backdropFilter = 'blur(20px)';
            navbar.style.boxShadow = '0 10px 30px rgba(0, 0, 0, 0.5)';
            if (navContainer) navContainer.style.padding = '0.5rem 2rem';
        } else {
            navbar.style.background = 'rgba(10, 10, 10, 0.8)';
            navbar.style.backdropFilter = 'blur(20px)';
            navbar.style.boxShadow = 'none';
            if (navContainer) navContainer.style.padding = '1rem 2rem';
        }
    });

    /* ==========================================
       3. MENU FILTER LOGIC
    ========================================== */
    const filterBtns = document.querySelectorAll('.filter-btn');
    const menuItems = document.querySelectorAll('.menu-item');

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const filterValue = btn.getAttribute('data-filter');

            menuItems.forEach(item => {
                const category = item.getAttribute('data-category');
                
                gsap.to(item, {
                    opacity: 0,
                    y: 20,
                    duration: 0.3,
                    onComplete: () => {
                        if (filterValue === 'all' || category === filterValue) {
                            item.style.display = 'flex';
                            gsap.to(item, { opacity: 1, y: 0, duration: 0.4, ease: "power2.out", delay: 0.1 });
                        } else {
                            item.style.display = 'none';
                        }
                    }
                });
            });
        });
    });

    /* ==========================================
       4. INTERACTIVE MAP (LEAFLET)
    ========================================== */
    const mapContainer = document.getElementById('map');
    if(mapContainer) {
        const map = L.map('map', { scrollWheelZoom: false }).setView([41.6883, 15.3853], 10);
        L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
            attribution: '&copy; CartoDB',
            subdomains: 'abcd',
            maxZoom: 19
        }).addTo(map);

        const suppliers = [
            { name: "Tenuta Olivi (San Severo)", type: "Olio EVO Peranzana", lat: 41.6883, lng: 15.3853, desc: "Olio Extra Vergine monocultivar bio." },
            { name: "Azienda Agricola Dauna (Lucera)", type: "Ortaggi di Stagione", lat: 41.4988, lng: 15.3358, desc: "Melanzane, datterini e cipolle rosse." },
            { name: "Allevamento Brado (Faeto)", type: "Carni & Formaggi", lat: 41.3284, lng: 15.1611, desc: "Caciocavallo podolico e maialino nero." },
            { name: "Pescatori Lagunari (Lesina)", type: "Pescato di Laguna", lat: 41.8617, lng: 15.3526, desc: "Anguille fresche e salicornia." },
            { name: "Antico Mulino (Torremaggiore)", type: "Grano Arso", lat: 41.6882, lng: 15.2905, desc: "Tris di farine locali e grano arso." }
        ];

        suppliers.forEach(supplier => {
            const marker = L.marker([supplier.lat, supplier.lng]).addTo(map);
            marker.bindPopup(`
                <h3>${supplier.name}</h3>
                <p style="color:var(--color-accent-gold); font-size:0.8rem; margin-top:2px;">${supplier.type}</p>
                <p style="margin-top:5px;"><i>${supplier.desc}</i></p>
            `);
        });
    }

    /* ==========================================
       5. ACCORDION
    ========================================== */
    document.querySelectorAll('.accordion-header').forEach(header => {
        header.addEventListener('click', () => {
            header.classList.toggle('active');
            const content = header.nextElementSibling;
            
            if (content.classList.contains('active')) {
                content.classList.remove('active');
            } else {
                document.querySelectorAll('.accordion-content').forEach(c => c.classList.remove('active'));
                document.querySelectorAll('.accordion-header').forEach(h => h.classList.remove('active'));
                header.classList.add('active');
                content.classList.add('active');
            }
        });
    });

    /* ==========================================
       6. ADVANCED GSAP & SCROLLTRIGGER
    ========================================== */
    if (typeof gsap !== 'undefined') {
        gsap.registerPlugin(ScrollTrigger);

        // Hero Parallax Background
        gsap.to('.hero-bg', {
            yPercent: 30,
            ease: "none",
            scrollTrigger: {
                trigger: ".hero",
                start: "top top",
                end: "bottom top",
                scrub: true
            }
        });

        // Staggered Intro
        const tl = gsap.timeline({
            onComplete: () => {
                // Ricalcola le posizioni di ScrollTrigger dopo l'animazione hero
                ScrollTrigger.refresh();
            }
        });
        tl.from(".logo-container", { y: -50, opacity: 0, duration: 1, ease: "power4.out" })
          .from(".nav-links li", { y: -50, opacity: 0, duration: 1, stagger: 0.1, ease: "power4.out" }, "-=0.8")
          .from(".hero-subtitle", { y: 30, opacity: 0, duration: 1, ease: "power4.out" }, "-=0.5")
          .from(".hero-title", { y: 50, opacity: 0, duration: 1.2, ease: "power4.out", filter: "blur(10px)" }, "-=0.8")
          .from(".hero-desc", { y: 30, opacity: 0, duration: 1, ease: "power4.out" }, "-=0.9")
          .from(".hero-buttons", { scale: 0.9, opacity: 0, duration: 1, ease: "back.out(1.7)" }, "-=0.8");

        // Marquee infinito — duplica il contenuto se non è già duplicato
        const marqueeInner = document.querySelector('.marquee-inner');
        if (marqueeInner) {
            // Duplica i figli per avere loop continuo senza vuoti visibili
            const originalChildren = Array.from(marqueeInner.children);
            originalChildren.forEach(child => {
                const clone = child.cloneNode(true);
                marqueeInner.appendChild(clone);
            });

            // Calcola la larghezza esatta della metà originale per un loop preciso
            const totalWidth = marqueeInner.scrollWidth;
            const halfWidth = totalWidth / 2;

            let mm = gsap.to(marqueeInner, {
                x: -halfWidth,
                ease: "none",
                duration: 30,
                repeat: -1
            });

            ScrollTrigger.create({
                onUpdate: (self) => {
                    // Inverti direzione quando si scrolla su
                    gsap.to(mm, { timeScale: self.direction === -1 ? -1 : 1, duration: 0.5 });
                }
            });
        }

        // Philosophy Imagery Parallax
        gsap.utils.toArray('.img-glow').forEach((img, i) => {
            gsap.to(img, {
                y: -120 - (i * 80),
                ease: "none",
                scrollTrigger: {
                    trigger: ".philosophy",
                    start: "top bottom",
                    end: "bottom top",
                    scrub: 1
                }
            });
        });

        // Reveal Elements
        // IMPORTANTE: immediateRender:false evita che GSAP nasconda subito gli elementi
        // prima che lo scroll avvenga (bug principale che rendeva le sezioni invisibili)
        gsap.utils.toArray(".reveal").forEach(elem => {
            gsap.from(elem, {
                scrollTrigger: {
                    trigger: elem,
                    start: "top 92%",
                    toggleActions: "play none none none"
                },
                y: 40,
                opacity: 0,
                duration: 1.0,
                ease: "power3.out",
                immediateRender: false  // NON nascondere subito l'elemento
            });
        });

        // Feature Cards Stagger
        gsap.from(".feature-card", {
            scrollTrigger: {
                trigger: ".features-grid",
                start: "top 90%",
                toggleActions: "play none none none"
            },
            y: 60,
            opacity: 0,
            rotation: 1,
            duration: 0.9,
            stagger: 0.15,
            ease: "power4.out",
            immediateRender: false
        });
    }
});
