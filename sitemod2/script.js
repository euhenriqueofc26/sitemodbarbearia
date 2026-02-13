// Menu Mobile Toggle
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Close menu when clicking on a link
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

// Header scroll effect
window.addEventListener('scroll', () => {
    const header = document.querySelector('.header');
    if (window.scrollY > 100) {
        header.style.background = 'rgba(0,0,0,0.98)';
        header.style.boxShadow = '0 2px 20px rgba(0,0,0,0.3)';
    } else {
        header.style.background = 'rgba(0,0,0,0.95)';
        header.style.boxShadow = 'none';
    }
});

// Formulário de Agendamento
document.getElementById('bookingForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    // Obter valores do formulário
    const nome = document.getElementById('nome').value;
    const whatsapp = document.getElementById('whatsapp').value;
    const servico = document.getElementById('servico').value;
    const data = document.getElementById('data').value;
    const horario = document.getElementById('horario').value;
    
    // Formatando a data sem problemas de fuso horário
    const [ano, mes, dia] = data.split('-');
    const dataFormatada = `${dia}/${mes}/${ano}`;
    
    // Número de WhatsApp da barbearia (altere para o número real)
    const whatsappBarbearia = '5511948746767';
    
    // Montar mensagem
    const mensagem = `Olá, gostaria de agendar um horário na Ricardo'S Barbearia ✂️\n\n` +
                   `Nome: ${nome}\n` +
                   `WhatsApp: ${whatsapp}\n` +
                   `Serviço: ${servico}\n` +
                   `Data: ${dataFormatada}\n` +
                   `Horário: ${horario}`;
    
    // Codificar mensagem para URL
    const mensagemCodificada = encodeURIComponent(mensagem);
    
    // Criar URL do WhatsApp
    const urlWhatsApp = `https://wa.me/${whatsappBarbearia}?text=${mensagemCodificada}`;
    
    // Abrir WhatsApp em nova janela
    window.open(urlWhatsApp, '_blank');
    
    // Exibir mensagem de sucesso
    document.getElementById('successMessage').style.display = 'block';
    
    // Limpar formulário
    this.reset();
    
    // Esconder mensagem de sucesso após 5 segundos
    setTimeout(() => {
        document.getElementById('successMessage').style.display = 'none';
    }, 5000);
    
    // Rolar para a mensagem de sucesso
    document.getElementById('successMessage').scrollIntoView({ 
        behavior: 'smooth',
        block: 'center'
    });
});

// Máscara para WhatsApp
document.getElementById('whatsapp').addEventListener('input', function(e) {
    let value = e.target.value.replace(/\D/g, '');
    
    if (value.length > 0) {
        // Adicionar DDD
        if (value.length <= 2) {
            value = `(${value}`;
        } else if (value.length <= 7) {
            value = `(${value.slice(0, 2)}) ${value.slice(2)}`;
        } else {
            value = `(${value.slice(0, 2)}) ${value.slice(2, 7)}-${value.slice(7, 11)}`;
        }
    }
    
    e.target.value = value;
});

// Limitar data mínima para hoje
const dataInput = document.getElementById('data');
const hoje = new Date().toISOString().split('T')[0];
dataInput.min = hoje;

// Animação de scroll para elementos
function observeElements() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.animation = 'fadeInUp 0.6s ease forwards';
            }
        });
    }, {
        threshold: 0.1
    });

    // Observar elementos para animação
    document.querySelectorAll('.service-card, .contact-item, .feature').forEach(el => {
        observer.observe(el);
    });
}

// Inicializar animações quando a página carregar
document.addEventListener('DOMContentLoaded', () => {
    observeElements();
    
    // Adicionar classe para animação inicial
    document.querySelector('.hero-content').classList.add('animate');
});

// Smooth scroll para links internos
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const offsetTop = target.offsetTop - 80;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// Validação adicional do formulário
function validarFormulario() {
    const nome = document.getElementById('nome').value.trim();
    const whatsapp = document.getElementById('whatsapp').value.trim();
    const servico = document.getElementById('servico').value;
    const data = document.getElementById('data').value;
    const horario = document.getElementById('horario').value;
    
    // Validação de nome
    if (nome.length < 3) {
        mostrarErro('nome', 'Por favor, digite seu nome completo');
        return false;
    }
    
    // Validação de WhatsApp
    const whatsappRegex = /^\(\d{2}\) \d{5}-\d{4}$/;
    if (!whatsappRegex.test(whatsapp)) {
        mostrarErro('whatsapp', 'Por favor, digite um WhatsApp válido');
        return false;
    }
    
    // Validação de serviço
    if (!servico) {
        mostrarErro('servico', 'Por favor, selecione um serviço');
        return false;
    }
    
    // Validação de data
    if (!data) {
        mostrarErro('data', 'Por favor, selecione uma data');
        return false;
    }
    
    // Validação de horário
    if (!horario) {
        mostrarErro('horario', 'Por favor, selecione um horário');
        return false;
    }
    
    return true;
}

function mostrarErro(campoId, mensagem) {
    const campo = document.getElementById(campoId);
    campo.style.borderColor = '#ff4444';
    
    // Criar ou atualizar mensagem de erro
    let erroMsg = campo.nextElementSibling;
    if (!erroMsg || !erroMsg.classList.contains('error-message')) {
        erroMsg = document.createElement('div');
        erroMsg.className = 'error-message';
        erroMsg.style.color = '#ff4444';
        erroMsg.style.fontSize = '0.9rem';
        erroMsg.style.marginTop = '0.5rem';
        campo.parentNode.insertBefore(erroMsg, campo.nextSibling);
    }
    
    erroMsg.textContent = mensagem;
    
    // Remover erro após 3 segundos
    setTimeout(() => {
        campo.style.borderColor = '#E0E0E0';
        if (erroMsg) {
            erroMsg.remove();
        }
    }, 3000);
}

// Adicionar estilo de erro no CSS
const style = document.createElement('style');
style.textContent = `
    .error-message {
        animation: shake 0.5s;
    }
    
    @keyframes shake {
        0%, 100% { transform: translateX(0); }
        25% { transform: translateX(-5px); }
        75% { transform: translateX(5px); }
    }
`;
document.head.appendChild(style);

// Preloader (opcional)
window.addEventListener('load', () => {
    // Você pode adicionar um preloader aqui se desejar
    document.body.style.opacity = '1';
});

// Botão voltar ao topo
function createBackToTopButton() {
    const button = document.createElement('button');
    button.innerHTML = '<i class="fas fa-arrow-up"></i>';
    button.className = 'back-to-top';
    button.style.cssText = `
        position: fixed;
        bottom: 30px;
        left: 30px;
        width: 50px;
        height: 50px;
        background: var(--accent-color);
        color: white;
        border: none;
        border-radius: 50%;
        cursor: pointer;
        font-size: 1.2rem;
        z-index: 998;
        opacity: 0;
        visibility: hidden;
        transition: all 0.3s ease;
        box-shadow: var(--shadow-medium);
    `;
    
    document.body.appendChild(button);
    
    // Mostrar/esconder botão ao rolar
    window.addEventListener('scroll', () => {
        if (window.scrollY > 500) {
            button.style.opacity = '1';
            button.style.visibility = 'visible';
        } else {
            button.style.opacity = '0';
            button.style.visibility = 'hidden';
        }
    });
    
    // Ação do botão
    button.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

// Criar botão voltar ao topo
createBackToTopButton();

// Estatísticas animadas (seção opcional)
function animateValue(element, start, end, duration) {
    let startTimestamp = null;
    const step = (timestamp) => {
        if (!startTimestamp) startTimestamp = timestamp;
        const progress = Math.min((timestamp - startTimestamp) / duration, 1);
        element.textContent = Math.floor(progress * (end - start) + start);
        if (progress < 1) {
            window.requestAnimationFrame(step);
        }
    };
    window.requestAnimationFrame(step);
}

// Adicionar evento de validação no formulário
document.getElementById('bookingForm').addEventListener('submit', function(e) {
    if (!validarFormulario()) {
        e.preventDefault();
        return false;
    }
});

