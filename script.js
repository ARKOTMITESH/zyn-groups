// ==========================================================================
// ZYN GROUPS — Ultra-Luxury Corporate Interactive JavaScript
// Builders & Constructions · Zain Institute · Keyaan Chocolates
// ==========================================================================

document.addEventListener('DOMContentLoaded', () => {
    
    // ----------------------------------------------------------------------
    // 1. Initialize Lucide Icons
    // ----------------------------------------------------------------------
    if (typeof lucide !== 'undefined') {
        lucide.createIcons();
    }

    // ----------------------------------------------------------------------
    // 2. Navbar Sticky & Scroll Blur Effect
    // ----------------------------------------------------------------------
    const navbar = document.getElementById('navbar');
    let isScrolling = false;

    const handleNavbarScroll = () => {
        if (window.scrollY > 40) {
            navbar?.classList.add('scrolled');
        } else {
            navbar?.classList.remove('scrolled');
        }
        isScrolling = false;
    };

    window.addEventListener('scroll', () => {
        if (!isScrolling) {
            window.requestAnimationFrame(handleNavbarScroll);
            isScrolling = true;
        }
    }, { passive: true });
    handleNavbarScroll();

    // ----------------------------------------------------------------------
    // 3. Mobile Menu Toggle
    // ----------------------------------------------------------------------
    const menuToggle = document.getElementById('menu-toggle');
    const mobileMenu = document.getElementById('mobile-menu');
    const menuIcon = menuToggle?.querySelector('.menu-icon');
    const closeIcon = menuToggle?.querySelector('.close-icon');

    if (menuToggle && mobileMenu) {
        menuToggle.addEventListener('click', () => {
            const isOpen = mobileMenu.classList.toggle('open');
            if (menuIcon && closeIcon) {
                menuIcon.classList.toggle('hidden', isOpen);
                closeIcon.classList.toggle('hidden', !isOpen);
            }
        });

        // Close on navigation link click
        mobileMenu.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                mobileMenu.classList.remove('open');
                if (menuIcon && closeIcon) {
                    menuIcon.classList.remove('hidden');
                    closeIcon.classList.add('hidden');
                }
            });
        });
    }

    // ----------------------------------------------------------------------
    // 4. Smooth Scroll with Offset for Fixed Header
    // ----------------------------------------------------------------------
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', (e) => {
            const targetId = anchor.getAttribute('href');
            if (!targetId || targetId === '#') return;
            
            const targetEl = document.querySelector(targetId);
            if (targetEl) {
                e.preventDefault();
                const headerOffset = 80;
                const elementPosition = targetEl.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // ----------------------------------------------------------------------
    // 5. Scroll Reveal with Intersection Observer
    // ----------------------------------------------------------------------
    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

    document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

    // ----------------------------------------------------------------------
    // 6. Interactive Live Price & Specification Estimator
    // ----------------------------------------------------------------------
    const calcProduct = document.getElementById('calc-product');
    const calcGlass = document.getElementById('calc-glass');
    const calcArea = document.getElementById('calc-area');
    const calcAreaValue = document.getElementById('calc-area-value');
    const calcPriceMin = document.getElementById('calc-price-min');
    const calcPriceMax = document.getElementById('calc-price-max');
    const calcWhatsappBtn = document.getElementById('calc-whatsapp-btn');

    // Base price per sqft (INR)
    const productBaseRates = {
        'turnkey-construction': { min: 1850, max: 2650, label: 'ZynGroups Turnkey Residential Project' },
        'commercial-builders': { min: 2100, max: 3200, label: 'ZynGroups Commercial Project & Elevation' },
        'interiors-design': { min: 1150, max: 1950, label: 'Interiors & Architectural Design Package' },
        'inner-pvc': { min: 180, max: 340, label: 'Inner PVC Wall Paneling & False Ceiling' },
        'upvc-windows': { min: 480, max: 720, label: 'UPVC Windows & Doors System' },
        'glass-balcony': { min: 880, max: 1450, label: 'Frameless Glass Balcony Railing' },
        'aluminium-works': { min: 580, max: 920, label: 'Custom Aluminium & Mesh Works' }
    };

    // Specification / Finish multiplier
    const glassMultipliers = {
        'clear-toughened': { mult: 1.0, label: 'Standard Architectural / Grade-A Spec' },
        'acoustic-double': { mult: 1.35, label: 'Premium Acoustic DGU / Luxury Builder Finish' },
        'solar-lowe': { mult: 1.25, label: 'Solar Control Low-E / Fluted Designer PVC' },
        'frosted-privacy': { mult: 1.15, label: 'Custom Consultant Turnkey Specification' }
    };

    const updateEstimate = () => {
        if (!calcProduct || !calcGlass || !calcArea) return;

        const prodKey = calcProduct.value || 'turnkey-construction';
        const glassKey = calcGlass.value || 'clear-toughened';
        const areaSqft = parseInt(calcArea.value, 10) || 120;

        if (calcAreaValue) {
            calcAreaValue.textContent = `${areaSqft} sq.ft`;
        }

        const prod = productBaseRates[prodKey] || productBaseRates['upvc-windows'];
        const glass = glassMultipliers[glassKey] || glassMultipliers['clear-toughened'];

        const minTotal = Math.round(prod.min * glass.mult * areaSqft);
        const maxTotal = Math.round(prod.max * glass.mult * areaSqft);

        if (calcPriceMin) calcPriceMin.textContent = `₹${minTotal.toLocaleString('en-IN')}`;
        if (calcPriceMax) calcPriceMax.textContent = `₹${maxTotal.toLocaleString('en-IN')}`;

        if (calcWhatsappBtn) {
            const message = encodeURIComponent(
                `Hello ZynGroups,\n\nI configured a project estimate on your website:\n` +
                `• Service / Division: ${prod.label}\n` +
                `• Specification Grade: ${glass.label}\n` +
                `• Approximate Area: ${areaSqft} sq.ft\n` +
                `• Estimated Range: ₹${minTotal.toLocaleString('en-IN')} - ₹${maxTotal.toLocaleString('en-IN')}\n\n` +
                `Please arrange a site consultation / detailed quotation.`
            );
            calcWhatsappBtn.setAttribute('href', `https://wa.me/919505294735?text=${message}`);
        }
    };

    if (calcProduct && calcGlass && calcArea) {
        calcProduct.addEventListener('change', updateEstimate);
        calcGlass.addEventListener('change', updateEstimate);
        calcArea.addEventListener('input', updateEstimate);
        updateEstimate();
    }

    // ----------------------------------------------------------------------
    // 7. Interactive Material & Profile Finish Customizer
    // ----------------------------------------------------------------------
    const swatches = document.querySelectorAll('.material-swatch');
    const customizerImage = document.getElementById('customizer-preview-img');
    const customizerFinishName = document.getElementById('customizer-finish-name');
    const customizerFinishDesc = document.getElementById('customizer-finish-desc');

    const finishData = {
        'jet-black': {
            name: 'Jet Matte Black',
            desc: 'Ultra-modern architectural finish with scratch-resistant powder coating. Ideal for contemporary luxury villas.',
            image: 'assets/images/finish_black.jpg'
        },
        'golden-oak': {
            name: 'Golden Natural Oak',
            desc: 'Rich textured woodgrain lamination engineered to withstand tropical heat without fading or warping.',
            image: 'assets/images/finish_oak.jpg'
        },
        'anthracite-grey': {
            name: 'Anthracite Carbon Grey',
            desc: 'Sophisticated dark grey hue inspired by European minimalist architecture. UV-stable and weather-sealed.',
            image: 'assets/images/finish_grey.jpg'
        },
        'champagne-gold': {
            name: 'Champagne Metallic Gold',
            desc: 'Refined anodized gold luster for statement glass entryways and luxury balcony balustrades.',
            image: 'assets/images/finish_gold.jpg'
        },
        'pure-white': {
            name: 'Arctic Gloss White',
            desc: 'Timeless UPVC profile with titanium dioxide UV stabilizers ensuring brilliant white sheen for decades.',
            image: 'assets/images/finish_white.jpg'
        }
    };

    swatches.forEach(swatch => {
        swatch.addEventListener('click', () => {
            swatches.forEach(s => s.classList.remove('active'));
            swatch.classList.add('active');

            const finishKey = swatch.getAttribute('data-finish');
            const data = finishData[finishKey];
            if (data) {
                if (customizerFinishName) customizerFinishName.textContent = data.name;
                if (customizerFinishDesc) customizerFinishDesc.textContent = data.desc;
                if (customizerImage) {
                    customizerImage.style.opacity = '0';
                    setTimeout(() => {
                        customizerImage.src = data.image;
                        customizerImage.style.opacity = '1';
                    }, 200);
                }
            }
        });
    });

    // ----------------------------------------------------------------------
    // 8. Gallery Filtering
    // ----------------------------------------------------------------------
    const filterBtns = document.querySelectorAll('.gallery-filter-btn');
    const galleryItems = document.querySelectorAll('.gallery-item');

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const filterValue = btn.getAttribute('data-filter');

            galleryItems.forEach(item => {
                const category = item.getAttribute('data-category');
                item.style.opacity = '0';
                setTimeout(() => {
                    if (filterValue === 'all' || category === filterValue) {
                        item.style.display = 'block';
                        setTimeout(() => item.style.opacity = '1', 40);
                    } else {
                        item.style.display = 'none';
                    }
                }, 200);
            });
        });
    });

    // ----------------------------------------------------------------------
    // 9. Fullscreen Lightbox
    // ----------------------------------------------------------------------
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    const lightboxClose = document.getElementById('lightbox-close');
    const lightboxPrev = document.getElementById('lightbox-prev');
    const lightboxNext = document.getElementById('lightbox-next');
    const galleryItemsAll = Array.from(document.querySelectorAll('.gallery-item'));
    const galleryImgElements = Array.from(document.querySelectorAll('.gallery-item img'));
    let currentLightboxIdx = 0;

    if (lightbox && lightboxImg) {
        galleryItemsAll.forEach((item, idx) => {
            item.addEventListener('click', () => {
                const img = item.querySelector('img');
                if (img) {
                    currentLightboxIdx = idx;
                    lightboxImg.src = img.src;
                    lightboxImg.alt = img.alt || 'Expanded View';
                    lightbox.classList.remove('hidden');
                    document.body.style.overflow = 'hidden';
                }
            });
        });

        const changeLightboxImage = (dir) => {
            currentLightboxIdx = (currentLightboxIdx + dir + galleryImgElements.length) % galleryImgElements.length;
            const currentImg = galleryImgElements[currentLightboxIdx];
            if (currentImg) {
                lightboxImg.src = currentImg.src;
                lightboxImg.alt = currentImg.alt || 'Expanded View';
            }
        };

        const closeLightbox = () => {
            lightbox.classList.add('hidden');
            document.body.style.overflow = '';
        };

        lightboxClose?.addEventListener('click', closeLightbox);
        lightboxPrev?.addEventListener('click', () => changeLightboxImage(-1));
        lightboxNext?.addEventListener('click', () => changeLightboxImage(1));

        lightbox.addEventListener('click', (e) => {
            if (e.target === lightbox) closeLightbox();
        });

        document.addEventListener('keydown', (e) => {
            if (!lightbox.classList.contains('hidden')) {
                if (e.key === 'Escape') closeLightbox();
                if (e.key === 'ArrowLeft') changeLightboxImage(-1);
                if (e.key === 'ArrowRight') changeLightboxImage(1);
            }
        });
    }

    // ----------------------------------------------------------------------
    // 10. Before / After Interactive Slider with Gauges
    // ----------------------------------------------------------------------
    const baContainer = document.getElementById('ba-container');
    const baSlider = document.getElementById('ba-slider');
    const baBeforeWrapper = document.getElementById('ba-before-wrapper');
    const baBeforeImg = document.getElementById('ba-before');
    const baNoiseGauge = document.getElementById('ba-noise-gauge');
    const baTempGauge = document.getElementById('ba-temp-gauge');

    if (baContainer && baSlider && baBeforeWrapper) {
        let isSlidingBA = false;

        const syncBAImageWidth = () => {
            if (baBeforeImg && baContainer) {
                baBeforeImg.style.width = `${baContainer.offsetWidth}px`;
            }
        };

        const updateBAPosition = (clientX) => {
            const rect = baContainer.getBoundingClientRect();
            let pos = ((clientX - rect.left) / rect.width) * 100;
            pos = Math.max(5, Math.min(95, pos));

            baSlider.style.left = `${pos}%`;
            baBeforeWrapper.style.width = `${pos}%`;

            // Dynamic acoustic and thermal metrics calculation based on slider
            if (baNoiseGauge) {
                const noise = Math.round(78 - ((100 - pos) / 100) * 44);
                baNoiseGauge.textContent = `${noise} dB Noise`;
            }
            if (baTempGauge) {
                const temp = Math.round(38 - ((100 - pos) / 100) * 14);
                baTempGauge.textContent = `${temp}°C Temp`;
            }
        };

        baContainer.addEventListener('mousedown', (e) => {
            isSlidingBA = true;
            updateBAPosition(e.clientX);
        });
        window.addEventListener('mousemove', (e) => {
            if (isSlidingBA) updateBAPosition(e.clientX);
        });
        window.addEventListener('mouseup', () => { isSlidingBA = false; });

        baContainer.addEventListener('touchstart', (e) => {
            isSlidingBA = true;
            updateBAPosition(e.touches[0].clientX);
        }, { passive: true });
        window.addEventListener('touchmove', (e) => {
            if (isSlidingBA) updateBAPosition(e.touches[0].clientX);
        }, { passive: true });
        window.addEventListener('touchend', () => { isSlidingBA = false; });

        // Initial alignment
        baSlider.style.left = '50%';
        baBeforeWrapper.style.width = '50%';
        syncBAImageWidth();
        window.addEventListener('resize', syncBAImageWidth);
    }

    // ----------------------------------------------------------------------
    // 11. FAQ Accordion
    // ----------------------------------------------------------------------
    const faqItems = document.querySelectorAll('.faq-item');
    faqItems.forEach(item => {
        const questionBtn = item.querySelector('.faq-question');
        questionBtn?.addEventListener('click', () => {
            const isActive = item.classList.contains('active');
            faqItems.forEach(f => f.classList.remove('active'));
            if (!isActive) {
                item.classList.add('active');
            }
        });
    });

    // ----------------------------------------------------------------------
    // 12. Testimonials Carousel
    // ----------------------------------------------------------------------
    const testimonialTrack = document.getElementById('testimonial-track');
    const testPrev = document.getElementById('test-prev');
    const testNext = document.getElementById('test-next');
    const testDots = document.getElementById('test-dots');
    const testCards = document.querySelectorAll('.testimonial-card');

    if (testimonialTrack && testCards.length > 0) {
        let currentSlide = 0;
        let visibleCount = 1;
        let maxIndex = 0;
        let autoPlayTimer;

        const updateCarouselDimensions = () => {
            const w = window.innerWidth;
            if (w < 768) visibleCount = 1;
            else if (w < 1024) visibleCount = 2;
            else visibleCount = 3;

            maxIndex = Math.max(0, testCards.length - visibleCount);
            if (currentSlide > maxIndex) currentSlide = maxIndex;

            renderDots();
            renderSlide();
        };

        const renderDots = () => {
            if (!testDots) return;
            testDots.innerHTML = '';
            for (let i = 0; i <= maxIndex; i++) {
                const dot = document.createElement('button');
                dot.className = `carousel-dot ${i === currentSlide ? 'active' : ''}`;
                dot.setAttribute('aria-label', `Slide ${i + 1}`);
                dot.addEventListener('click', () => {
                    currentSlide = i;
                    renderSlide();
                    restartAutoPlay();
                });
                testDots.appendChild(dot);
            }
        };

        const renderSlide = () => {
            const percent = currentSlide * (100 / visibleCount);
            testimonialTrack.style.transform = `translateX(-${percent}%)`;
            if (testDots) {
                Array.from(testDots.children).forEach((dot, idx) => {
                    dot.classList.toggle('active', idx === currentSlide);
                });
            }
        };

        const nextSlide = () => {
            currentSlide = currentSlide >= maxIndex ? 0 : currentSlide + 1;
            renderSlide();
        };

        const prevSlide = () => {
            currentSlide = currentSlide <= 0 ? maxIndex : currentSlide - 1;
            renderSlide();
        };

        testNext?.addEventListener('click', () => { nextSlide(); restartAutoPlay(); });
        testPrev?.addEventListener('click', () => { prevSlide(); restartAutoPlay(); });

        const startAutoPlay = () => { autoPlayTimer = setInterval(nextSlide, 5500); };
        const stopAutoPlay = () => { clearInterval(autoPlayTimer); };
        const restartAutoPlay = () => { stopAutoPlay(); startAutoPlay(); };

        testimonialTrack.addEventListener('mouseenter', stopAutoPlay);
        testimonialTrack.addEventListener('mouseleave', startAutoPlay);

        window.addEventListener('resize', updateCarouselDimensions);
        updateCarouselDimensions();
        startAutoPlay();
    }

    // ----------------------------------------------------------------------
    // 13. Animated Statistics Counters
    // ----------------------------------------------------------------------
    const counters = document.querySelectorAll('.counter-number');
    const counterObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const target = entry.target;
                const finalNum = parseInt(target.getAttribute('data-count') || '0', 10);
                const suffix = target.getAttribute('data-suffix') || '';
                let current = 0;
                const duration = 1800;
                const start = performance.now();

                const step = (now) => {
                    const elapsed = now - start;
                    const progress = Math.min(elapsed / duration, 1);
                    const eased = 1 - Math.pow(1 - progress, 3); // cubic ease out
                    current = Math.floor(eased * finalNum);
                    target.textContent = `${current.toLocaleString('en-IN')}${suffix}`;
                    if (progress < 1) {
                        requestAnimationFrame(step);
                    } else {
                        target.textContent = `${finalNum.toLocaleString('en-IN')}${suffix}`;
                    }
                };
                requestAnimationFrame(step);
                observer.unobserve(target);
            }
        });
    }, { threshold: 0.4 });

    counters.forEach(c => counterObserver.observe(c));

    // ----------------------------------------------------------------------
    // 14. Contact Form Handler & Direct WhatsApp Submission
    // ----------------------------------------------------------------------
    const contactForm = document.getElementById('contact-form');
    const formSubmitDirect = document.getElementById('form-submit-direct');
    const formSubmitWhatsapp = document.getElementById('form-submit-whatsapp');

    const getFormData = () => {
        return {
            name: document.getElementById('form-name')?.value.trim() || '',
            phone: document.getElementById('form-phone')?.value.trim() || '',
            email: document.getElementById('form-email')?.value.trim() || '',
            product: document.getElementById('form-product')?.value || 'ZynGroups Builders & Constructions',
            message: document.getElementById('form-message')?.value.trim() || ''
        };
    };

    // Helper for quick-selecting a service in Contact Form (e.g. Keyaan Chocolates / Builders)
    document.querySelectorAll('[data-select-service]').forEach(trigger => {
        trigger.addEventListener('click', () => {
            const serviceVal = trigger.getAttribute('data-select-service');
            const selectEl = document.getElementById('form-product');
            if (selectEl && serviceVal) {
                selectEl.value = serviceVal;
            }
        });
    });

    if (formSubmitWhatsapp) {
        formSubmitWhatsapp.addEventListener('click', (e) => {
            e.preventDefault();
            const data = getFormData();
            if (!data.name || !data.phone) {
                alert('Please enter your Name and Phone Number to continue.');
                return;
            }
            const msg = encodeURIComponent(
                `Hello ZynGroups Team,\n\nI would like to make an inquiry:\n` +
                `• Name: ${data.name}\n` +
                `• Phone: ${data.phone}\n` +
                `• Email: ${data.email || 'N/A'}\n` +
                `• Service / Division: ${data.product}\n` +
                `• Details: ${data.message || 'Please get in touch with me.'}`
            );
            window.open(`https://wa.me/919505294735?text=${msg}`, '_blank');
        });
    }

    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const btn = document.getElementById('form-submit-direct');
            if (btn) {
                const originalText = btn.innerHTML;
                btn.innerHTML = 'Sending Inquiry...';
                btn.disabled = true;

                setTimeout(() => {
                    const notice = document.createElement('div');
                    notice.className = 'mt-4 p-4 rounded-lg bg-brand-charcoal border border-brand-gold text-brand-gold text-center text-sm font-medium';
                    notice.innerHTML = '✨ Thank you! Your inquiry has been received by ZynGroups. Our Nellore team will contact you shortly.';
                    contactForm.appendChild(notice);
                    contactForm.reset();
                    btn.innerHTML = originalText;
                    btn.disabled = false;

                    setTimeout(() => notice.remove(), 6000);
                }, 1000);
            }
        });
    }

    // ----------------------------------------------------------------------
    // 15. Active Navigation Link Highlighting on Scroll
    // ----------------------------------------------------------------------
    const sections = document.querySelectorAll('header[id], section[id]');
    const navLinks = document.querySelectorAll('#navbar .nav-link-custom');

    if (sections.length > 0 && navLinks.length > 0) {
        const navObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const id = entry.target.getAttribute('id');
                    navLinks.forEach(link => {
                        const href = link.getAttribute('href');
                        if (href === `#${id}`) {
                            link.classList.add('active', 'text-brand-gold');
                        } else {
                            link.classList.remove('active', 'text-brand-gold');
                        }
                    });
                }
            });
        }, { threshold: 0.25, rootMargin: '-80px 0px -50% 0px' });

        sections.forEach(sec => navObserver.observe(sec));
    }

    // ----------------------------------------------------------------------
    // 16. Keyaan Chocolates Handmade Order Configurator (for keyaan-chocolates.html)
    // ----------------------------------------------------------------------
    const kcBoxSelect = document.getElementById('kc-box-type');
    const kcFlavorSelect = document.getElementById('kc-flavor-mix');
    const kcQtySlider = document.getElementById('kc-qty-slider');
    const kcQtyValue = document.getElementById('kc-qty-value');
    const kcTotalDisplay = document.getElementById('kc-total-price');
    const kcWhatsappOrderBtn = document.getElementById('kc-whatsapp-order-btn');
    const kcOrderForm = document.getElementById('kc-order-form');

    const kcBoxRates = {
        'dark-truffles': { price: 650, label: 'Signature Homemade Dark Truffles (12 Pcs)' },
        'almond-praline': { price: 750, label: 'Roasted Almond & Hazelnut Pralines (12 Pcs)' },
        'milk-caramel': { price: 600, label: 'Classic Milk & Homemade Caramel Bites (12 Pcs)' },
        'royal-dryfruit': { price: 850, label: 'Royal Dry Fruit & Pistachio Medallions (15 Pcs)' },
        'gold-assortment': { price: 1250, label: '24K Gold-Dusted Luxury Gift Assortment (18 Pcs)' },
        'event-bulk': { price: 520, label: 'Wedding / Corporate Custom Gift Box (Bulk Order)' }
    };

    const updateKeyaanOrder = () => {
        if (!kcBoxSelect || !kcQtySlider) return;
        const boxKey = kcBoxSelect.value || 'dark-truffles';
        const flavorText = kcFlavorSelect?.value || 'Balanced Milk & Dark Homemade Mix';
        const qty = parseInt(kcQtySlider.value, 10) || 2;
        const rate = kcBoxRates[boxKey] || kcBoxRates['dark-truffles'];
        const total = rate.price * qty;

        if (kcQtyValue) kcQtyValue.textContent = `${qty} ${qty === 1 ? 'Box' : 'Boxes'}`;
        if (kcTotalDisplay) kcTotalDisplay.textContent = `₹${total.toLocaleString('en-IN')}`;

        if (kcWhatsappOrderBtn) {
            const msg = encodeURIComponent(
                `Hello Keyaan Chocolates (ZynGroups),\n\nI would like to place a fresh Handmade & Homemade Chocolate order:\n` +
                `• Box Collection: ${rate.label}\n` +
                `• Preference: ${flavorText}\n` +
                `• Quantity: ${qty} ${qty === 1 ? 'Box' : 'Boxes'}\n` +
                `• Estimated Total: ₹${total.toLocaleString('en-IN')}\n\n` +
                `Please confirm fresh batch availability and delivery details.`
            );
            kcWhatsappOrderBtn.setAttribute('href', `https://wa.me/919505294735?text=${msg}`);
        }
    };

    if (kcBoxSelect && kcQtySlider) {
        kcBoxSelect.addEventListener('change', updateKeyaanOrder);
        kcFlavorSelect?.addEventListener('change', updateKeyaanOrder);
        kcQtySlider.addEventListener('input', updateKeyaanOrder);

        document.querySelectorAll('[data-select-chocolate]').forEach(btn => {
            btn.addEventListener('click', () => {
                const key = btn.getAttribute('data-select-chocolate');
                if (key && kcBoxSelect) {
                    kcBoxSelect.value = key;
                    updateKeyaanOrder();
                }
            });
        });

        updateKeyaanOrder();
    }

    if (kcOrderForm) {
        kcOrderForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const name = document.getElementById('kc-name')?.value.trim() || '';
            const phone = document.getElementById('kc-phone')?.value.trim() || '';
            const occasion = document.getElementById('kc-occasion')?.value.trim() || 'Personal / Family Order';
            const notes = document.getElementById('kc-notes')?.value.trim() || '';
            const boxKey = kcBoxSelect?.value || 'dark-truffles';
            const rate = kcBoxRates[boxKey] || kcBoxRates['dark-truffles'];
            const qty = parseInt(kcQtySlider?.value || '2', 10);
            const total = rate.price * qty;

            const msg = encodeURIComponent(
                `Hello Keyaan Chocolates (ZynGroups),\n\nFresh Handmade Chocolate Order Inquiry:\n` +
                `• Name: ${name}\n` +
                `• Phone: ${phone}\n` +
                `• Occasion / Delivery Date: ${occasion}\n` +
                `• Box Collection: ${rate.label}\n` +
                `• Quantity: ${qty} Boxes (Est. ₹${total.toLocaleString('en-IN')})\n` +
                `• Custom Notes: ${notes || 'Fresh homemade batch request'}`
            );
            window.open(`https://wa.me/919505294735?text=${msg}`, '_blank');
        });
    }

    // Mark page ready
    document.body.classList.add('page-loaded');
});
