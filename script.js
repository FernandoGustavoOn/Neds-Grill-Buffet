/* ==========================================
   INICIALIZAÇÃO DOS ÍCONES LUCIDE
   ========================================== */
document.addEventListener('DOMContentLoaded', function() {
    // Inicializar todos os ícones Lucide
    lucide.createIcons();
    
    // Marcar ícones como carregados para mostrar
    document.querySelectorAll('[data-lucide]').forEach(icon => {
        icon.classList.add('loaded');
    });
});

/* ==========================================
   MENU MOBILE (TOGGLE)
   ========================================== */
const menuToggle = document.getElementById('menuToggle');
const nav = document.getElementById('nav');

if (menuToggle && nav) {
    menuToggle.addEventListener('click', function() {
        nav.classList.toggle('active');
        
        // Trocar ícone entre menu e X
        const icon = menuToggle.querySelector('i');
        if (nav.classList.contains('active')) {
            lucide.createIcon('x', {
                element: icon
            });
        } else {
            lucide.createIcon('menu', {
                element: icon
            });
        }
    });
    
    // Fechar menu ao clicar em um link
    const navLinks = nav.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            nav.classList.remove('active');
            const icon = menuToggle.querySelector('i');
            lucide.createIcon('menu', {
                element: icon
            });
        });
    });
}

/* ==========================================
   HEADER SCROLL EFFECT (SHADOW)
   ========================================== */
const header = document.getElementById('header');

window.addEventListener('scroll', function() {
    if (window.scrollY > 50) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
});

/* ==========================================
   SCROLL SUAVE PARA LINKS ANCORA
   ========================================== */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        const href = this.getAttribute('href');
        
        // Não aplicar scroll suave para links vazios ou apenas #
        if (href === '#' || href === '') {
            e.preventDefault();
            return;
        }
        
        const target = document.querySelector(href);
        
        if (target) {
            e.preventDefault();
            const headerHeight = header ? header.offsetHeight : 0;
            const targetPosition = target.offsetTop - headerHeight;
            
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
    });
});

/* ==========================================
   FAQ ACCORDION
   ========================================== */
const faqItems = document.querySelectorAll('.faq-item');

faqItems.forEach(item => {
    const question = item.querySelector('.faq-question');
    
    if (question) {
        question.addEventListener('click', function() {
            // Fechar outros itens abertos (opcional - remover se quiser que vários fiquem abertos)
            const isActive = item.classList.contains('active');
            
            // Fechar todos
            faqItems.forEach(otherItem => {
                if (otherItem !== item) {
                    otherItem.classList.remove('active');
                    const otherQuestion = otherItem.querySelector('.faq-question');
                    if (otherQuestion) {
                        otherQuestion.setAttribute('aria-expanded', 'false');
                    }
                }
            });
            
            // Toggle do item atual
            item.classList.toggle('active', !isActive);
            question.setAttribute('aria-expanded', !isActive ? 'true' : 'false');
        });
    }
});

/* ==========================================
   LIGHTBOX GALERIA
   ========================================== */
const galeriaItems = document.querySelectorAll('.galeria-item');
const lightbox = document.getElementById('lightbox');
const lightboxImage = document.getElementById('lightboxImage');
const lightboxClose = document.getElementById('lightboxClose');
const lightboxPrev = document.getElementById('lightboxPrev');
const lightboxNext = document.getElementById('lightboxNext');

let currentImageIndex = 0;
const imagesArray = Array.from(galeriaItems).map(item => {
    return item.getAttribute('data-image') || item.querySelector('img').src;
});

// Abrir lightbox ao clicar em uma imagem
galeriaItems.forEach((item, index) => {
    item.addEventListener('click', function() {
        currentImageIndex = index;
        openLightbox(imagesArray[index]);
    });
});

// Função para abrir lightbox
function openLightbox(imageSrc) {
    if (lightbox && lightboxImage) {
        lightboxImage.src = imageSrc;
        lightbox.classList.add('active');
        document.body.style.overflow = 'hidden'; // Prevenir scroll do body
    }
}

// Fechar lightbox
if (lightboxClose) {
    lightboxClose.addEventListener('click', closeLightbox);
}

// Fechar ao clicar fora da imagem
if (lightbox) {
    lightbox.addEventListener('click', function(e) {
        if (e.target === lightbox) {
            closeLightbox();
        }
    });
}

// Fechar com ESC
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape' && lightbox && lightbox.classList.contains('active')) {
        closeLightbox();
    }
    
    // Navegação com setas (se lightbox estiver aberto)
    if (lightbox && lightbox.classList.contains('active')) {
        if (e.key === 'ArrowLeft') {
            previousImage();
        } else if (e.key === 'ArrowRight') {
            nextImage();
        }
    }
});

// Função para fechar lightbox
function closeLightbox() {
    if (lightbox) {
        lightbox.classList.remove('active');
        document.body.style.overflow = ''; // Restaurar scroll do body
    }
}

// Função para imagem anterior
function previousImage() {
    currentImageIndex = (currentImageIndex - 1 + imagesArray.length) % imagesArray.length;
    openLightbox(imagesArray[currentImageIndex]);
}

// Função para próxima imagem
function nextImage() {
    currentImageIndex = (currentImageIndex + 1) % imagesArray.length;
    openLightbox(imagesArray[currentImageIndex]);
}

// Botões prev/next
if (lightboxPrev) {
    lightboxPrev.addEventListener('click', function(e) {
        e.stopPropagation(); // Prevenir fechar o lightbox
        previousImage();
    });
}

if (lightboxNext) {
    lightboxNext.addEventListener('click', function(e) {
        e.stopPropagation(); // Prevenir fechar o lightbox
        nextImage();
    });
}

/* ==========================================
   FORMULÁRIO DE CONTATO
   ========================================== */
const contatoForm = document.getElementById('contatoForm');
const formSuccess = document.getElementById('formSuccess');

if (contatoForm) {
    contatoForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Obter dados do formulário
        const formData = new FormData(contatoForm);
        const nome = formData.get('nome');
        const telefone = formData.get('telefone');
        const data = formData.get('data');
        const pessoas = formData.get('pessoas');
        const tipo = formData.get('tipo');
        const mensagem = formData.get('mensagem');
        
        // Construir mensagem para WhatsApp
        const tiposEvento = {
            'aniversario': 'Aniversário',
            'coquetel': 'Coquetel',
            'formatura': 'Formatura',
            'confraternizacao': 'Confraternização',
            'corporativo': 'Evento Corporativo',
            'casamento': 'Casamento',
            'outro': 'Outro'
        };
        
        const tipoFormatado = tiposEvento[tipo] || tipo;
        
        let whatsappMessage = `Olá! Recebi o formulário de contato do site.\n\n`;
        whatsappMessage += `*Nome:* ${nome}\n`;
        whatsappMessage += `*Telefone:* ${telefone}\n`;
        whatsappMessage += `*Data do Evento:* ${data}\n`;
        whatsappMessage += `*Número de Pessoas:* ${pessoas}\n`;
        whatsappMessage += `*Tipo de Evento:* ${tipoFormatado}\n`;
        
        if (mensagem) {
            whatsappMessage += `*Mensagem:* ${mensagem}\n`;
        }
        
        whatsappMessage += `\nPor favor, envie o orçamento. Obrigado!`;
        
        // Codificar para URL
        const encodedMessage = encodeURIComponent(whatsappMessage);
        
        // URL do WhatsApp (EDITAR: trocar 5561999999999 pelo número real)
        const whatsappNumber = '5561999999999'; // EDITAR AQUI
        const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodedMessage}`;
        
        // Abrir WhatsApp em nova aba
        window.open(whatsappUrl, '_blank');
        
        // Mostrar mensagem de sucesso
        if (formSuccess) {
            formSuccess.style.display = 'flex';
            
            // Auto-fechar após 5 segundos (opcional)
            setTimeout(() => {
                formSuccess.style.display = 'none';
            }, 5000);
        }
        
        // Limpar formulário
        contatoForm.reset();
    });
}

/* ==========================================
   MÁSCARA DE TELEFONE (FORMATAÇÃO)
   ========================================== */
const telefoneInput = document.getElementById('telefone');

if (telefoneInput) {
    telefoneInput.addEventListener('input', function(e) {
        let value = e.target.value.replace(/\D/g, ''); // Remove tudo que não é dígito
        
        if (value.length <= 11) {
            // Formato: (XX) XXXXX-XXXX ou (XX) XXXX-XXXX
            if (value.length <= 2) {
                value = value;
            } else if (value.length <= 7) {
                value = `(${value.slice(0, 2)}) ${value.slice(2)}`;
            } else if (value.length <= 10) {
                value = `(${value.slice(0, 2)}) ${value.slice(2, 6)}-${value.slice(6)}`;
            } else {
                value = `(${value.slice(0, 2)}) ${value.slice(2, 7)}-${value.slice(7, 11)}`;
            }
            
            e.target.value = value;
        }
    });
}

/* ==========================================
   ANIMAÇÃO AO ROLAR (INTERSECTION OBSERVER)
   ========================================== */
// Adicionar animação fade-in suave quando elementos aparecem na tela
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observar seções e cards
document.addEventListener('DOMContentLoaded', function() {
    const sectionsToAnimate = document.querySelectorAll(
        '.servico-card, .evento-card, .passo-card, .pacote-card, ' +
        '.depoimento-card, .diferencial-card, .galeria-item, .faq-item'
    );
    
    sectionsToAnimate.forEach(element => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(20px)';
        element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(element);
    });
});

/* ==========================================
   BÔNUS: ORÇAMENTO RÁPIDO (SLIDER VISUAL)
   ========================================== */
// Função para criar slider de número de pessoas (apenas visual)
// Pode ser adicionado na seção "Contato" ou como seção separada
// Esta é uma implementação básica - pode ser expandida conforme necessário

/* ==========================================
   PREVENIR ENVIO DUPLICADO DO FORMULÁRIO
   ========================================== */
if (contatoForm) {
    let isSubmitting = false;
    
    const originalSubmit = contatoForm.addEventListener('submit', function(e) {
        if (isSubmitting) {
            e.preventDefault();
            return false;
        }
        
        isSubmitting = true;
        
        // Resetar flag após 3 segundos (tempo suficiente para abrir WhatsApp)
        setTimeout(() => {
            isSubmitting = false;
        }, 3000);
    });
}

/* ==========================================
   PERFORMANCE: LAZY LOADING DE IMAGENS
   ========================================== */
if ('loading' in HTMLImageElement.prototype) {
    // Navegador suporta lazy loading nativo
    const images = document.querySelectorAll('img[loading="lazy"]');
    images.forEach(img => {
        img.src = img.src;
    });
} else {
    // Fallback para navegadores antigos (opcional)
    // Poderia usar uma biblioteca como lozad.js
}

/* ==========================================
   DEBUG: VERIFICAR SE TUDO CARREGOU
   ========================================== */
window.addEventListener('load', function() {
    console.log('✓ Ned\'s Grill Buffet - Site carregado com sucesso!');
    
    // Verificar se todos os ícones foram inicializados
    const totalIcons = document.querySelectorAll('[data-lucide]').length;
    console.log(`✓ ${totalIcons} ícones Lucide inicializados`);
});
