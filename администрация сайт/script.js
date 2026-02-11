// DOM Elements
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');
const navLinks = document.querySelectorAll('.nav-link');
const header = document.querySelector('.header');
const fabMain = document.getElementById('fabMain');
const fabContainer = document.querySelector('.fab-container');

// Initialize page
document.addEventListener('DOMContentLoaded', () => {
    initializeNavigation();
    initializeAnimations();
    initializeInteractiveElements();
    initializePageSpecificFeatures();
    initializeFAB();
    
    console.log('Сайт администрации Сакмарского района загружен!');
});

// Navigation
function initializeNavigation() {
    // Mobile menu toggle
    if (hamburger && navMenu) {
        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
        });

        // Close mobile menu when clicking on links
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
            });
        });
    }

    // Header scroll effect
    let lastScrollTop = 0;
    window.addEventListener('scroll', () => {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        
        if (header) {
            if (scrollTop > 100) {
                header.classList.add('scrolled');
            } else {
                header.classList.remove('scrolled');
            }
        }
        
        lastScrollTop = scrollTop;
    });

    // Active navigation link for single page
    if (window.location.pathname.includes('index.html') || window.location.pathname === '/') {
        setActiveNavLinkForSinglePage();
    }
}

function setActiveNavLinkForSinglePage() {
    const sections = document.querySelectorAll('section[id]');
    
    if (sections.length === 0) return;
    
    function updateActiveLink() {
        const scrollPos = window.scrollY + 100;

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            const sectionId = section.getAttribute('id');
            
            if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${sectionId}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }

    window.addEventListener('scroll', updateActiveLink);
}

// Animations
function initializeAnimations() {
    // Animated counters
    initializeCounters();
    
    // Intersection Observer for animations
    const observerOptions = {
        threshold: 0.2,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in');
                
                // Trigger counter animation for statistics sections
                if (entry.target.classList.contains('statistics') || 
                    entry.target.classList.contains('statistics-dashboard') ||
                    entry.target.classList.contains('appeal-statistics')) {
                    animateCounters();
                }
                
                // Animate stat cards
                if (entry.target.classList.contains('animated-stat')) {
                    entry.target.classList.add('visible');
                }
            }
        });
    }, observerOptions);

    // Observe sections for animation
    document.querySelectorAll('section').forEach(section => {
        observer.observe(section);
    });

    // Observe stat cards
    document.querySelectorAll('.animated-stat').forEach(card => {
        observer.observe(card);
    });

    // Observe cards for staggered animation
    observeCards();
}

function initializeCounters() {
    const counters = document.querySelectorAll('.stat-number[data-target]');
    
    counters.forEach(counter => {
        counter.textContent = '0';
    });
}

function animateCounters() {
    const counters = document.querySelectorAll('.stat-number[data-target]');
    const speed = 200;
    
    counters.forEach(counter => {
        const target = parseFloat(counter.getAttribute('data-target'));
        const increment = target / speed;
        let current = 0;
        
        const updateCounter = () => {
            if (current < target) {
                current += increment;
                if (target % 1 === 0) {
                    counter.textContent = Math.floor(current);
                } else {
                    counter.textContent = current.toFixed(1);
                }
                requestAnimationFrame(updateCounter);
            } else {
                counter.textContent = target % 1 === 0 ? target : target.toFixed(1);
            }
        };
        
        updateCounter();
    });
}

function observeCards() {
    const cards = document.querySelectorAll('.news-card, .service-card, .service-quick-card, .contact-card, .stat-card, .achievement-card, .culture-card, .leader-card, .department-card, .emergency-card, .option-card');
    
    const cardObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }, index * 100);
            }
        });
    }, { threshold: 0.1 });

    cards.forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        cardObserver.observe(card);
    });
}

// Interactive Elements
function initializeInteractiveElements() {
    // Button ripple effects
    initializeButtonRipples();
    
    // Service cards
    initializeServiceCards();
    
    // News interactions
    initializeNewsInteractions();
    
    // Map interactions
    initializeMapInteractions();
    
    // Form interactions
    initializeFormInteractions();
    
    // Scroll indicator
    initializeScrollIndicator();
}

function initializeButtonRipples() {
    const buttons = document.querySelectorAll('.btn');
    
    buttons.forEach(button => {
        button.addEventListener('click', function(e) {
            const ripple = document.createElement('div');
            ripple.classList.add('btn-ripple');
            
            const rect = this.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top - size / 2;
            
            ripple.style.width = ripple.style.height = size + 'px';
            ripple.style.left = x + 'px';
            ripple.style.top = y + 'px';
            
            this.appendChild(ripple);
            
            setTimeout(() => {
                ripple.remove();
            }, 600);
        });
    });
}

function initializeServiceCards() {
    const serviceCards = document.querySelectorAll('.service-quick-card, .service-card');
    
    serviceCards.forEach(card => {
        card.addEventListener('click', (e) => {
            e.preventDefault();
            
            // Add click animation
            card.style.transform = 'scale(0.95)';
            setTimeout(() => {
                card.style.transform = '';
            }, 150);
            
            showNotification('Функция в разработке', 'info');
        });
    });
}

function initializeNewsInteractions() {
    // News bookmarks
    const bookmarks = document.querySelectorAll('.news-bookmark');
    bookmarks.forEach(bookmark => {
        bookmark.addEventListener('click', (e) => {
            e.stopPropagation();
            bookmark.style.transform = 'scale(1.2)';
            setTimeout(() => {
                bookmark.style.transform = '';
            }, 200);
            showNotification('Новость добавлена в закладки', 'success');
        });
    });

    // Action buttons
    const actionBtns = document.querySelectorAll('.action-btn');
    actionBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            
            if (btn.classList.contains('like')) {
                const countSpan = btn.querySelector('span');
                if (countSpan) {
                    const currentCount = parseInt(countSpan.textContent);
                    countSpan.textContent = currentCount + 1;
                    btn.style.color = 'var(--success-color)';
                }
                showNotification('Спасибо за оценку!', 'success');
            } else if (btn.classList.contains('share')) {
                showNotification('Ссылка скопирована в буфер обмена', 'success');
            } else if (btn.classList.contains('save')) {
                showNotification('Новость сохранена', 'success');
            }
        });
    });

    // News links
    const newsLinks = document.querySelectorAll('.news-link, .news-card');
    newsLinks.forEach(link => {
        if (!link.classList.contains('news-card')) {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                showNotification('Функция просмотра новостей в разработке', 'info');
            });
        }
    });
}

function initializeMapInteractions() {
    // Map markers
    const mapMarkers = document.querySelectorAll('.map-marker');
    mapMarkers.forEach(marker => {
        marker.addEventListener('click', () => {
            const tooltip = marker.querySelector('.marker-tooltip');
            if (tooltip) {
                showNotification(`Показана информация: ${tooltip.textContent}`, 'info');
            }
        });
    });

    // Map controls
    const mapControls = document.querySelectorAll('.map-btn, .map-control');
    mapControls.forEach(control => {
        control.addEventListener('click', () => {
            // Remove active class from siblings
            const siblings = control.parentNode.querySelectorAll('.map-btn, .map-control');
            siblings.forEach(sibling => sibling.classList.remove('active'));
            
            // Add active class to clicked control
            control.classList.add('active');
            
            showNotification(`Слой карты изменен: ${control.textContent}`, 'info');
        });
    });

    // Map placeholder clicks
    const mapPlaceholders = document.querySelectorAll('.map-placeholder');
    mapPlaceholders.forEach(placeholder => {
        placeholder.addEventListener('click', () => {
            showNotification('Открытие полной карты в разработке', 'info');
        });
    });
}

function initializeFormInteractions() {
    // Character counter for textareas
    const textareas = document.querySelectorAll('textarea');
    textareas.forEach(textarea => {
        const counter = document.getElementById('messageCounter');
        if (counter && textarea.id === 'message') {
            textarea.addEventListener('input', () => {
                counter.textContent = textarea.value.length;
                
                if (textarea.value.length > 1800) {
                    counter.style.color = 'var(--warning-color)';
                } else if (textarea.value.length > 2000) {
                    counter.style.color = 'var(--error-color)';
                } else {
                    counter.style.color = 'var(--text-light)';
                }
            });
        }
    });

    // File upload
    const fileUploadArea = document.getElementById('fileUploadArea');
    const fileInput = document.getElementById('attachments');
    
    if (fileUploadArea && fileInput) {
        fileUploadArea.addEventListener('dragover', (e) => {
            e.preventDefault();
            fileUploadArea.style.borderColor = 'var(--primary-color)';
            fileUploadArea.style.background = 'rgba(37, 99, 235, 0.05)';
        });

        fileUploadArea.addEventListener('dragleave', () => {
            fileUploadArea.style.borderColor = 'var(--border-light)';
            fileUploadArea.style.background = '';
        });

        fileUploadArea.addEventListener('drop', (e) => {
            e.preventDefault();
            fileUploadArea.style.borderColor = 'var(--border-light)';
            fileUploadArea.style.background = '';
            
            const files = e.dataTransfer.files;
            handleFileUpload(files);
        });

        fileInput.addEventListener('change', (e) => {
            handleFileUpload(e.target.files);
        });
    }

    // Form validation
    const forms = document.querySelectorAll('form');
    forms.forEach(form => {
        form.addEventListener('submit', handleFormSubmit);
        
        // Real-time validation
        const inputs = form.querySelectorAll('input, textarea, select');
        inputs.forEach(input => {
            input.addEventListener('blur', () => validateField(input));
            input.addEventListener('input', () => clearFieldError(input));
        });
    });
}

function handleFileUpload(files) {
    const uploadedFilesContainer = document.getElementById('uploadedFiles');
    if (!uploadedFilesContainer) return;

    Array.from(files).forEach(file => {
        if (file.size > 10 * 1024 * 1024) { // 10MB limit
            showNotification(`Файл ${file.name} слишком большой (максимум 10MB)`, 'error');
            return;
        }

        const fileItem = document.createElement('div');
        fileItem.className = 'uploaded-file-item';
        fileItem.innerHTML = `
            <span class="file-name">${file.name}</span>
            <span class="file-size">${formatFileSize(file.size)}</span>
            <button type="button" class="remove-file" onclick="removeFile(this)">×</button>
        `;
        
        uploadedFilesContainer.appendChild(fileItem);
    });
}

function removeFile(button) {
    button.parentElement.remove();
}

function formatFileSize(bytes) {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
}

function validateField(field) {
    const errorElement = field.parentNode.querySelector('.form-error');
    let isValid = true;
    let errorMessage = '';

    // Required field validation
    if (field.hasAttribute('required') && !field.value.trim()) {
        isValid = false;
        errorMessage = 'Это поле обязательно для заполнения';
    }

    // Email validation
    if (field.type === 'email' && field.value) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(field.value)) {
            isValid = false;
            errorMessage = 'Введите корректный email адрес';
        }
    }

    // Phone validation
    if (field.type === 'tel' && field.value) {
        const phoneRegex = /^[\+]?[0-9\s\-\(\)]{10,}$/;
        if (!phoneRegex.test(field.value)) {
            isValid = false;
            errorMessage = 'Введите корректный номер телефона';
        }
    }

    // Display error
    if (errorElement) {
        errorElement.textContent = errorMessage;
        field.style.borderColor = isValid ? '' : 'var(--error-color)';
    }

    return isValid;
}

function clearFieldError(field) {
    const errorElement = field.parentNode.querySelector('.form-error');
    if (errorElement) {
        errorElement.textContent = '';
        field.style.borderColor = '';
    }
}

function handleFormSubmit(e) {
    e.preventDefault();
    
    const form = e.target;
    const submitBtn = form.querySelector('button[type="submit"]');
    
    // Validate all fields
    const fields = form.querySelectorAll('input[required], textarea[required], select[required]');
    let isFormValid = true;
    
    fields.forEach(field => {
        if (!validateField(field)) {
            isFormValid = false;
        }
    });

    if (!isFormValid) {
        showNotification('Пожалуйста, исправьте ошибки в форме', 'error');
        return;
    }

    // Show loading state
    if (submitBtn) {
        submitBtn.classList.add('loading');
        submitBtn.disabled = true;
    }

    // Simulate form submission
    setTimeout(() => {
        if (submitBtn) {
            submitBtn.classList.remove('loading');
            submitBtn.disabled = false;
        }

        // Handle different form types
        if (form.id === 'appealForm') {
            handleAppealSubmission(form);
        } else if (form.id === 'contactForm') {
            handleContactSubmission(form);
        } else if (form.id === 'newsletterForm') {
            handleNewsletterSubmission(form);
        } else if (form.id === 'trackingForm') {
            handleTrackingSubmission(form);
        } else {
            showNotification('Форма успешно отправлена!', 'success');
            form.reset();
        }
    }, 2000);
}

function handleAppealSubmission(form) {
    const appealNumber = generateAppealNumber();
    
    // Show success modal
    const modal = document.getElementById('successModal');
    const numberSpan = document.getElementById('generatedNumber');
    
    if (modal && numberSpan) {
        numberSpan.textContent = appealNumber;
        modal.classList.add('active');
    }
    
    form.reset();
    showNotification('Обращение успешно отправлено!', 'success');
}

function handleContactSubmission(form) {
    showNotification('Ваше сообщение отправлено! Мы свяжемся с вами в ближайшее время.', 'success');
    form.reset();
}

function handleNewsletterSubmission(form) {
    showNotification('Спасибо за подписку! Вы будете получать новости на указанный email.', 'success');
    form.reset();
}

function handleTrackingSubmission(form) {
    const appealNumber = form.querySelector('#appealNumber').value;
    const resultContainer = document.getElementById('trackResult');
    
    if (resultContainer) {
        resultContainer.innerHTML = `
            <div class="tracking-result">
                <h3>Статус обращения ${appealNumber}</h3>
                <div class="status-timeline">
                    <div class="status-item completed">
                        <div class="status-icon">✓</div>
                        <div class="status-content">
                            <h4>Обращение получено</h4>
                            <p>15 января 2025, 14:30</p>
                        </div>
                    </div>
                    <div class="status-item completed">
                        <div class="status-icon">✓</div>
                        <div class="status-content">
                            <h4>Передано в профильный отдел</h4>
                            <p>16 января 2025, 09:15</p>
                        </div>
                    </div>
                    <div class="status-item active">
                        <div class="status-icon">⏳</div>
                        <div class="status-content">
                            <h4>На рассмотрении</h4>
                            <p>Ожидаемый срок ответа: до 30 января 2025</p>
                        </div>
                    </div>
                    <div class="status-item">
                        <div class="status-icon">📧</div>
                        <div class="status-content">
                            <h4>Ответ направлен</h4>
                            <p>Ожидается</p>
                        </div>
                    </div>
                </div>
            </div>
        `;
        resultContainer.style.display = 'block';
    }
}

function generateAppealNumber() {
    const year = new Date().getFullYear();
    const random = Math.floor(Math.random() * 999999).toString().padStart(6, '0');
    return `APP-${year}-${random}`;
}

function initializeScrollIndicator() {
    const scrollIndicator = document.querySelector('.scroll-indicator');
    if (scrollIndicator) {
        scrollIndicator.addEventListener('click', () => {
            const nextSection = document.querySelector('section:nth-of-type(2)');
            if (nextSection) {
                nextSection.scrollIntoView({ behavior: 'smooth' });
            }
        });
    }
}

// Page-specific features
function initializePageSpecificFeatures() {
    const currentPage = getCurrentPage();
    
    switch (currentPage) {
        case 'index':
            initializeHomePage();
            break;
        case 'news':
            initializeNewsPage();
            break;
        case 'about':
            initializeAboutPage();
            break;
        case 'contacts':
            initializeContactsPage();
            break;
        case 'appeal':
            initializeAppealPage();
            break;
    }
}

function getCurrentPage() {
    const path = window.location.pathname;
    if (path.includes('news.html')) return 'news';
    if (path.includes('about.html')) return 'about';
    if (path.includes('contacts.html')) return 'contacts';
    if (path.includes('appeal.html')) return 'appeal';
    return 'index';
}

function initializeHomePage() {
    // Weather widget updates
    updateWeatherWidget();
    
    // Hero stats animation
    setTimeout(() => {
        animateCounters();
    }, 1000);
}

function initializeNewsPage() {
    // News filters
    initializeNewsFilters();
    
    // Featured news slider
    initializeFeaturedSlider();
    
    // Load more functionality
    initializeLoadMore();
    
    // View toggle
    initializeViewToggle();
}

function initializeAboutPage() {
    // Timeline animations
    initializeTimelineAnimations();
    
    // Interactive map widget
    initializeInteractiveMapWidget();
    
    // Leadership contact buttons
    initializeLeadershipContacts();
}

function initializeContactsPage() {
    // Copy address functionality
    window.copyAddress = function() {
        const address = "460510, Оренбургская область, с. Сакмара, ул. Советская, 45";
        navigator.clipboard.writeText(address).then(() => {
            showNotification('Адрес скопирован в буфер обмена', 'success');
        });
    };
    
    // Show directions
    window.showDirections = function() {
        showNotification('Функция построения маршрута в разработке', 'info');
    };
    
    // Appointment scheduling
    const appointmentBtns = document.querySelectorAll('.appointment-btn, .schedule-btn');
    appointmentBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            showNotification('Функция записи на прием в разработке', 'info');
        });
    });
}

function initializeAppealPage() {
    // Appeal options
    initializeAppealOptions();
    
    // FAQ functionality
    initializeFAQ();
    
    // Modal functionality
    initializeModals();
}

function initializeNewsFilters() {
    const filterBtns = document.querySelectorAll('.filter-btn');
    const searchInput = document.getElementById('searchInput');
    const resetBtn = document.getElementById('resetFilters');
    const periodFilter = document.getElementById('periodFilter');

    // Category filters
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            const category = btn.getAttribute('data-category');
            filterNews(category);
        });
    });

    // Search functionality
    if (searchInput) {
        let searchTimeout;
        searchInput.addEventListener('input', () => {
            clearTimeout(searchTimeout);
            searchTimeout = setTimeout(() => {
                const query = searchInput.value.toLowerCase();
                searchNews(query);
            }, 300);
        });
    }

    // Reset filters
    if (resetBtn) {
        resetBtn.addEventListener('click', () => {
            filterBtns.forEach(btn => btn.classList.remove('active'));
            filterBtns[0].classList.add('active'); // First button (All)
            if (searchInput) searchInput.value = '';
            if (periodFilter) periodFilter.value = 'all';
            showAllNews();
        });
    }

    // Period filter
    if (periodFilter) {
        periodFilter.addEventListener('change', () => {
            const period = periodFilter.value;
            filterNewsByPeriod(period);
        });
    }
}

function filterNews(category) {
    const newsCards = document.querySelectorAll('.news-card');
    
    newsCards.forEach(card => {
        if (category === 'all' || card.getAttribute('data-category') === category) {
            card.style.display = 'block';
            card.style.animation = 'fadeInUp 0.5s ease-out';
        } else {
            card.style.display = 'none';
        }
    });
    
    showNotification(`Показаны новости категории: ${category === 'all' ? 'Все' : category}`, 'info');
}

function searchNews(query) {
    const newsCards = document.querySelectorAll('.news-card');
    let visibleCount = 0;
    
    newsCards.forEach(card => {
        const title = card.querySelector('.news-title').textContent.toLowerCase();
        const excerpt = card.querySelector('.news-excerpt').textContent.toLowerCase();
        
        if (title.includes(query) || excerpt.includes(query)) {
            card.style.display = 'block';
            visibleCount++;
        } else {
            card.style.display = 'none';
        }
    });
    
    if (query) {
        showNotification(`Найдено новостей: ${visibleCount}`, 'info');
    }
}

function filterNewsByPeriod(period) {
    // This would normally filter by actual dates
    showNotification(`Фильтр по периоду: ${period}`, 'info');
}

function showAllNews() {
    const newsCards = document.querySelectorAll('.news-card');
    newsCards.forEach(card => {
        card.style.display = 'block';
    });
}

function initializeFeaturedSlider() {
    const slides = document.querySelectorAll('.featured-slide');
    const dots = document.querySelectorAll('.dot');
    const prevBtn = document.querySelector('.slider-btn.prev');
    const nextBtn = document.querySelector('.slider-btn.next');
    
    if (slides.length === 0) return;
    
    let currentSlide = 0;
    
    function showSlide(index) {
        slides.forEach(slide => slide.classList.remove('active'));
        dots.forEach(dot => dot.classList.remove('active'));
        
        slides[index].classList.add('active');
        dots[index].classList.add('active');
    }
    
    function nextSlide() {
        currentSlide = (currentSlide + 1) % slides.length;
        showSlide(currentSlide);
    }
    
    function prevSlide() {
        currentSlide = (currentSlide - 1 + slides.length) % slides.length;
        showSlide(currentSlide);
    }
    
    // Event listeners
    if (nextBtn) nextBtn.addEventListener('click', nextSlide);
    if (prevBtn) prevBtn.addEventListener('click', prevSlide);
    
    dots.forEach((dot, index) => {
        dot.addEventListener('click', () => {
            currentSlide = index;
            showSlide(currentSlide);
        });
    });
    
    // Auto-play
    setInterval(nextSlide, 5000);
}

function initializeLoadMore() {
    const loadMoreBtn = document.getElementById('loadMoreBtn');
    
    if (loadMoreBtn) {
        loadMoreBtn.addEventListener('click', () => {
            loadMoreBtn.classList.add('loading');
            
            setTimeout(() => {
                loadMoreBtn.classList.remove('loading');
                showNotification('Загружено еще 6 новостей', 'success');
            }, 1500);
        });
    }
}

function initializeViewToggle() {
    const viewBtns = document.querySelectorAll('.view-btn');
    const newsGrid = document.getElementById('newsGrid');
    
    viewBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            viewBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            const view = btn.getAttribute('data-view');
            
            if (newsGrid) {
                if (view === 'list') {
                    newsGrid.classList.add('list-view');
                } else {
                    newsGrid.classList.remove('list-view');
                }
            }
            
            showNotification(`Переключен вид: ${view === 'grid' ? 'Сетка' : 'Список'}`, 'info');
        });
    });
}

function initializeTimelineAnimations() {
    const timelineItems = document.querySelectorAll('.timeline-item');
    
    const timelineObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateX(0)';
            }
        });
    }, { threshold: 0.3 });

    timelineItems.forEach((item, index) => {
        item.style.opacity = '0';
        item.style.transform = index % 2 === 0 ? 'translateX(-50px)' : 'translateX(50px)';
        item.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        timelineObserver.observe(item);
    });
}

function initializeInteractiveMapWidget() {
    const mapControls = document.querySelectorAll('.map-control');
    const mapFeatures = document.querySelectorAll('.feature');
    
    mapControls.forEach(control => {
        control.addEventListener('click', () => {
            const layer = control.getAttribute('data-layer');
            
            mapFeatures.forEach(feature => {
                if (layer === 'all' || feature.classList.contains(layer)) {
                    feature.style.opacity = '1';
                    feature.style.transform = 'scale(1)';
                } else {
                    feature.style.opacity = '0.3';
                    feature.style.transform = 'scale(0.8)';
                }
            });
        });
    });
}

function initializeLeadershipContacts() {
    const contactBtns = document.querySelectorAll('.contact-btn');
    
    contactBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            showNotification('Функция записи на прием в разработке', 'info');
        });
    });
}

function initializeAppealOptions() {
    const optionCards = document.querySelectorAll('.option-card');
    const sections = {
        'new': document.getElementById('newAppealSection'),
        'track': document.getElementById('trackAppealSection'),
        'faq': document.getElementById('faqSection')
    };
    
    optionCards.forEach(card => {
        card.addEventListener('click', () => {
            const option = card.getAttribute('data-option');
            
            // Update active card
            optionCards.forEach(c => c.classList.remove('active'));
            card.classList.add('active');
            
            // Show corresponding section
            Object.keys(sections).forEach(key => {
                if (sections[key]) {
                    if (key === option) {
                        sections[key].classList.remove('hidden');
                        sections[key].scrollIntoView({ behavior: 'smooth', block: 'start' });
                    } else {
                        sections[key].classList.add('hidden');
                    }
                }
            });
        });
    });
}

function initializeFAQ() {
    const faqItems = document.querySelectorAll('.faq-item');
    const categoryBtns = document.querySelectorAll('.faq-category-btn');
    
    // FAQ item toggle
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        question.addEventListener('click', () => {
            const isActive = item.classList.contains('active');
            
            // Close all other items
            faqItems.forEach(otherItem => {
                otherItem.classList.remove('active');
            });
            
            // Toggle current item
            if (!isActive) {
                item.classList.add('active');
            }
        });
    });
    
    // Category filtering
    categoryBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const category = btn.getAttribute('data-category');
            
            // Update active button
            categoryBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            // Filter FAQ items
            faqItems.forEach(item => {
                const itemCategory = item.getAttribute('data-category');
                if (category === 'all' || itemCategory === category) {
                    item.style.display = 'block';
                } else {
                    item.style.display = 'none';
                }
            });
        });
    });
}

function initializeModals() {
    const modals = document.querySelectorAll('.modal');
    const modalCloses = document.querySelectorAll('.modal-close');
    
    // Close modal functionality
    modalCloses.forEach(close => {
        close.addEventListener('click', () => {
            const modal = close.closest('.modal');
            if (modal) {
                modal.classList.remove('active');
            }
        });
    });
    
    // Close modal on backdrop click
    modals.forEach(modal => {
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                modal.classList.remove('active');
            }
        });
    });
    
    // Global functions for modal control
    window.hideSuccessModal = function() {
        const modal = document.getElementById('successModal');
        if (modal) {
            modal.classList.remove('active');
        }
    };
    
    window.copyAppealNumber = function() {
        const numberSpan = document.getElementById('generatedNumber');
        if (numberSpan) {
            navigator.clipboard.writeText(numberSpan.textContent).then(() => {
                showNotification('Номер обращения скопирован', 'success');
            });
        }
    };
}

// Floating Action Button
function initializeFAB() {
    if (fabMain && fabContainer) {
        fabMain.addEventListener('click', () => {
            fabContainer.classList.toggle('active');
        });

        // Close FAB menu when clicking outside
        document.addEventListener('click', (e) => {
            if (!fabContainer.contains(e.target)) {
                fabContainer.classList.remove('active');
            }
        });
    }
}

// Weather Widget
function updateWeatherWidget() {
    const weatherWidget = document.querySelector('.weather-widget');
    if (!weatherWidget) return;
    
    // Simulate weather data updates
    const temperatures = [-8, -5, -12, -7];
    const icons = ['☀️', '🌤️', '❄️', '☁️'];
    
    setInterval(() => {
        const tempElement = document.querySelector('.temp-current');
        const iconElement = document.querySelector('.weather-icon');
        
        if (tempElement && iconElement) {
            const randomTemp = temperatures[Math.floor(Math.random() * temperatures.length)];
            const randomIcon = icons[Math.floor(Math.random() * icons.length)];
            
            tempElement.textContent = `${randomTemp}°`;
            iconElement.textContent = randomIcon;
        }
    }, 30000); // Update every 30 seconds
}

// Notification System
function showNotification(message, type = 'info') {
    const container = document.getElementById('notification-container') || createNotificationContainer();
    
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    
    const icons = {
        success: '✅',
        error: '❌',
        warning: '⚠️',
        info: 'ℹ️'
    };
    
    notification.innerHTML = `
        <div class="notification-content">
            <span class="notification-icon">${icons[type] || icons.info}</span>
            <span class="notification-message">${message}</span>
            <button class="notification-close" onclick="closeNotification(this)">×</button>
        </div>
    `;
    
    container.appendChild(notification);
    
    // Animate in
    setTimeout(() => {
        notification.classList.add('show');
    }, 100);
    
    // Auto remove
    setTimeout(() => {
        closeNotification(notification.querySelector('.notification-close'));
    }, 5000);
}

function createNotificationContainer() {
    const container = document.createElement('div');
    container.id = 'notification-container';
    container.style.cssText = `
        position: fixed;
        top: 2rem;
        right: 2rem;
        z-index: 10000;
        display: flex;
        flex-direction: column;
        gap: 1rem;
        max-width: 400px;
    `;
    document.body.appendChild(container);
    
    // Add notification styles
    const style = document.createElement('style');
    style.textContent = `
        .notification {
            background: white;
            border-radius: 12px;
            box-shadow: var(--shadow-lg);
            border-left: 4px solid var(--primary-color);
            transform: translateX(100%);
            opacity: 0;
            transition: all 0.3s ease;
            overflow: hidden;
        }
        
        .notification.show {
            transform: translateX(0);
            opacity: 1;
        }
        
        .notification-success {
            border-left-color: var(--success-color);
        }
        
        .notification-error {
            border-left-color: var(--error-color);
        }
        
        .notification-warning {
            border-left-color: var(--warning-color);
        }
        
        .notification-content {
            padding: 1rem;
            display: flex;
            align-items: center;
            gap: 0.75rem;
        }
        
        .notification-icon {
            font-size: 1.2rem;
            flex-shrink: 0;
        }
        
        .notification-message {
            flex: 1;
            color: var(--text-dark);
            font-weight: 500;
        }
        
        .notification-close {
            background: none;
            border: none;
            font-size: 1.2rem;
            cursor: pointer;
            padding: 0;
            width: 24px;
            height: 24px;
            display: flex;
            align-items: center;
            justify-content: center;
            border-radius: 50%;
            color: var(--text-gray);
            transition: all 0.3s ease;
        }
        
        .notification-close:hover {
            background: var(--bg-light);
            color: var(--text-dark);
        }
    `;
    document.head.appendChild(style);
    
    return container;
}

window.closeNotification = function(button) {
    const notification = button.closest('.notification');
    if (notification) {
        notification.classList.remove('show');
        setTimeout(() => {
            notification.remove();
        }, 300);
    }
};

// Utility Functions
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

function throttle(func, limit) {
    let inThrottle;
    return function() {
        const args = arguments;
        const context = this;
        if (!inThrottle) {
            func.apply(context, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}

// Performance optimization
const optimizedScroll = throttle(() => {
    // Scroll-based animations and effects
}, 16); // ~60fps

window.addEventListener('scroll', optimizedScroll);

// Error handling
window.addEventListener('error', (e) => {
    console.error('JavaScript Error:', e.error);
    showNotification('Произошла ошибка. Пожалуйста, обновите страницу.', 'error');
});

// Service Worker registration (for future PWA features)
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        // Service worker registration would go here
        console.log('Service Worker support detected');
    });
}