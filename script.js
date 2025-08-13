// Esperar que o DOM esteja completamente carregado
document.addEventListener("DOMContentLoaded", () => {
  // Inicializar todas as funcionalidades
  initMobileMenu()
  initScrollHeader()
  initScrollToTop()
  initIntegrationHub()
  initCarousel()
  initAnimations()
  initFormValidation()
  initCounters()
  initCanvasCaptcha()
  initModals()

  // INICIALIZAR BANNER DE COOKIES COM DELAY PARA GARANTIR VISIBILIDADE
  setTimeout(() => {
    initCookieBanner()
  }, 500)

  // Adicionar listener para redimensionamento da janela
  window.addEventListener("resize", () => {
    initIntegrationHub()
    adjustResponsiveElements()
  })
})

// Função para inicializar o banner de cookies - VERSÃO CORRIGIDA
function initCookieBanner() {
  const cookieBanner = document.getElementById("cookie-banner")
  const acceptBtn = document.getElementById("accept-cookies")
  const rejectBtn = document.getElementById("reject-cookies")

  if (!cookieBanner) {
    console.error("Cookie banner element not found")
    return
  }

  console.log("Initializing cookie banner...")

  // Verificar se o usuário já fez uma escolha válida
  const cookieChoice = localStorage.getItem("flepic_cookie_choice")
  console.log("Current cookie choice:", cookieChoice)

  // APENAS esconder se a escolha for EXATAMENTE "accepted" ou "rejected"
  if (cookieChoice === "accepted" || cookieChoice === "rejected") {
    console.log("Valid cookie choice found, hiding banner")
    cookieBanner.style.display = "none"
    cookieBanner.classList.remove("show")
    return
  }

  // Se chegou até aqui, significa que NÃO há escolha válida
  console.log("No valid choice found, showing banner")

  // FORÇAR a exibição do banner
  cookieBanner.style.display = "block"
  cookieBanner.style.opacity = "1"
  cookieBanner.style.visibility = "visible"
  cookieBanner.style.position = "fixed"
  cookieBanner.style.bottom = "0"
  cookieBanner.style.left = "0"
  cookieBanner.style.right = "0"
  cookieBanner.style.zIndex = "1000"

  // Garantir que a classe show esteja presente após um pequeno delay
  setTimeout(() => {
    cookieBanner.classList.add("show")
    console.log("Banner should be visible now with show class")
  }, 100)

  // Event listener para aceitar
  if (acceptBtn) {
    acceptBtn.addEventListener("click", (e) => {
      e.preventDefault()
      e.stopPropagation()
      console.log("Accept button clicked - hiding banner")

      // Salvar escolha no localStorage com chave única
      localStorage.setItem("flepic_cookie_choice", "accepted")
      localStorage.setItem("flepic_cookie_timestamp", Date.now().toString())

      // Animar saída do banner
      cookieBanner.classList.remove("show")
      setTimeout(() => {
        cookieBanner.style.display = "none"
      }, 400)

      console.log("Cookies accepted and saved")
    })
  }

  // Event listener para rejeitar
  if (rejectBtn) {
    rejectBtn.addEventListener("click", (e) => {
      e.preventDefault()
      e.stopPropagation()
      console.log("Reject button clicked - hiding banner")

      // Salvar escolha no localStorage com chave única
      localStorage.setItem("flepic_cookie_choice", "rejected")
      localStorage.setItem("flepic_cookie_timestamp", Date.now().toString())

      // Animar saída do banner
      cookieBanner.classList.remove("show")
      setTimeout(() => {
        cookieBanner.style.display = "none"
      }, 400)

      console.log("Cookies rejected and saved")
    })
  }

  // Prevenir que o banner seja escondido por outros eventos
  cookieBanner.addEventListener("click", (e) => {
    e.stopPropagation()
  })

  // Log final para debug
  console.log("Cookie banner initialization complete")
}

// Função para inicializar modais
function initModals() {
  const modals = document.querySelectorAll(".modal")
  const closeButtons = document.querySelectorAll(".modal-close")

  // Fechar modal ao clicar no X
  closeButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const modal = button.closest(".modal")
      modal.style.display = "none"
    })
  })

  // Fechar modal ao clicar fora dele
  modals.forEach((modal) => {
    modal.addEventListener("click", (e) => {
      if (e.target === modal) {
        modal.style.display = "none"
      }
    })
  })
}

// Funções para abrir modais
function openPrivacyPolicy() {
  document.getElementById("privacy-modal").style.display = "block"
}

function openTermsOfService() {
  document.getElementById("terms-modal").style.display = "block"
}

function openCookiePolicy() {
  document.getElementById("cookie-modal").style.display = "block"
}

// Tornar funções globais
window.openPrivacyPolicy = openPrivacyPolicy
window.openTermsOfService = openTermsOfService
window.openCookiePolicy = openCookiePolicy

// Função para inicializar o menu mobile
function initMobileMenu() {
  const mobileMenuBtn = document.querySelector(".mobile-menu-btn")
  const mobileMenu = document.querySelector(".mobile-menu")
  const mobileMenuClose = document.querySelector(".mobile-menu-close")
  const mobileMenuOverlay = document.querySelector(".mobile-menu-overlay")

  if (!mobileMenuBtn || !mobileMenu || !mobileMenuClose || !mobileMenuOverlay) return

  mobileMenuBtn.addEventListener("click", () => {
    mobileMenu.classList.add("active")
    mobileMenuOverlay.style.display = "block"
    setTimeout(() => {
      mobileMenuOverlay.classList.add("active")
    }, 10)
    document.body.style.overflow = "hidden"
  })

  function closeMenu() {
    mobileMenu.classList.remove("active")
    mobileMenuOverlay.classList.remove("active")
    setTimeout(() => {
      mobileMenuOverlay.style.display = "none"
    }, 300)
    document.body.style.overflow = ""
  }

  mobileMenuClose.addEventListener("click", closeMenu)
  mobileMenuOverlay.addEventListener("click", closeMenu)

  // Fechar menu ao clicar em links internos
  const mobileMenuLinks = mobileMenu.querySelectorAll('a[href^="#"]')
  mobileMenuLinks.forEach((link) => {
    link.addEventListener("click", closeMenu)
  })
}

// Função para inicializar o efeito de header ao rolar
function initScrollHeader() {
  const header = document.getElementById("header")
  if (!header) return

  window.addEventListener("scroll", () => {
    if (window.scrollY > 50) {
      header.classList.add("scrolled")
    } else {
      header.classList.remove("scrolled")
    }
  })
}

// Função para inicializar o botão de voltar ao topo
function initScrollToTop() {
  const scrollToTopBtn = document.querySelector(".scroll-to-top")
  if (!scrollToTopBtn) return

  window.addEventListener("scroll", () => {
    if (window.scrollY > 500) {
      scrollToTopBtn.classList.add("visible")
    } else {
      scrollToTopBtn.classList.remove("visible")
    }
  })

  scrollToTopBtn.addEventListener("click", () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    })
  })
}

// Função para inicializar o hub de integração
function initIntegrationHub() {
  const hub = document.querySelector(".integration-hub")
  if (!hub) return

  // Adicionar efeito de hover aos badges
  const badges = hub.querySelectorAll(".system-badge")
  badges.forEach((badge) => {
    badge.addEventListener("mouseenter", function () {
      this.style.zIndex = "20"
    })

    badge.addEventListener("mouseleave", function () {
      this.style.zIndex = "1"
    })
  })

  // Animar entrada dos elementos
  const connectionItems = hub.querySelectorAll(".connection-item")
  connectionItems.forEach((item, index) => {
    item.style.animationDelay = `${index * 0.1}s`
  })
}

// Função para inicializar o carrossel
function initCarousel() {
  const slides = document.querySelectorAll(".carousel-slide")
  const indicators = document.querySelectorAll(".indicator")
  let currentSlide = 0

  if (slides.length === 0) return

  function showSlide(index) {
    // Remover classe active de todos os slides e indicadores
    slides.forEach((slide) => slide.classList.remove("active"))
    indicators.forEach((indicator) => indicator.classList.remove("active"))

    // Adicionar classe active ao slide e indicador atual
    slides[index].classList.add("active")
    indicators[index].classList.add("active")
  }

  function nextSlide() {
    currentSlide = (currentSlide + 1) % slides.length
    showSlide(currentSlide)
  }

  // Adicionar event listeners aos indicadores
  indicators.forEach((indicator, index) => {
    indicator.addEventListener("click", () => {
      currentSlide = index
      showSlide(currentSlide)
    })
  })

  // Auto-play: mudar slide a cada 10 segundos
  setInterval(nextSlide, 10000)
}

// Função para inicializar animações gerais
function initAnimations() {
  // Animação para os elementos que entram na tela
  const animateOnScroll = () => {
    const elements = document.querySelectorAll(".animate-on-scroll")

    elements.forEach((element) => {
      const elementTop = element.getBoundingClientRect().top
      const elementBottom = element.getBoundingClientRect().bottom
      const windowHeight = window.innerHeight

      if (elementTop < windowHeight - 100 && elementBottom > 0) {
        element.classList.add("animated")
      }
    })
  }

  // Executar uma vez no carregamento
  animateOnScroll()

  // Adicionar ao evento de scroll
  window.addEventListener("scroll", animateOnScroll)
}

// Função para validação de formulários
function initFormValidation() {
  const form = document.getElementById("contactForm")
  if (!form) return

  // Máscara para telefone
  const phoneInput = document.getElementById("phone")
  if (phoneInput) {
    phoneInput.addEventListener("input", (e) => {
      let value = e.target.value.replace(/\D/g, "")
      if (value.length <= 11) {
        value = value.replace(/(\d{2})(\d{5})(\d{4})/, "($1) $2-$3")
        if (value.length < 14) {
          value = value.replace(/(\d{2})(\d{4})(\d{4})/, "($1) $2-$3")
        }
      }
      e.target.value = value
    })
  }

  // Validação em tempo real
  const inputs = form.querySelectorAll("input, select, textarea")
  inputs.forEach((input) => {
    input.addEventListener("blur", () => validateField(input))
    input.addEventListener("input", () => clearFieldError(input))
  })

  // Validação de sistema selecionado
  const systemRadios = form.querySelectorAll('input[name="system"]')
  systemRadios.forEach((radio) => {
    radio.addEventListener("change", validateSystems)
  })

  // Submit do formulário
  form.addEventListener("submit", handleFormSubmit)
}

function validateField(field) {
  const value = field.value.trim()
  const fieldName = field.name
  let isValid = true
  let errorMessage = ""

  // Limpar erro anterior
  clearFieldError(field)

  // Validação por tipo de campo
  switch (fieldName) {
    case "name":
      if (!value) {
        errorMessage = "Nome é obrigatório"
        isValid = false
      } else if (value.length < 2) {
        errorMessage = "Deve ter pelo menos 2 caracteres"
        isValid = false
      }
      break

    case "email":
      if (!value) {
        errorMessage = "Email é obrigatório"
        isValid = false
      } else if (!isValidEmail(value)) {
        errorMessage = "Digite um email válido"
        isValid = false
      }
      break

    case "company":
      if (!value) {
        errorMessage = "Nome da empresa é obrigatório"
        isValid = false
      }
      break

    case "phone":
      if (value && !isValidPhone(value)) {
        errorMessage = "Digite um telefone válido"
        isValid = false
      }
      break

    case "message":
      if (!value) {
        errorMessage = "Descrição do projeto é obrigatória"
        isValid = false
      } else if (value.length < 20) {
        errorMessage = "Descreva seu projeto com mais detalhes (mín. 20 caracteres)"
        isValid = false
      }
      break

    case "captcha":
      if (!value) {
        errorMessage = "Digite o código de verificação"
        isValid = false
      } else if (!validateCanvasCaptcha()) {
        errorMessage = "Código de verificação incorreto"
        isValid = false
      }
      break

    case "privacy":
      if (!field.checked) {
        errorMessage = "Você deve concordar com a política de privacidade"
        isValid = false
      }
      break
  }

  if (!isValid) {
    showFieldError(field, errorMessage)
  }

  return isValid
}

function validateSystems() {
  const systemRadios = document.querySelectorAll('input[name="system"]')
  const checkedSystem = Array.from(systemRadios).find((radio) => radio.checked)
  const systemsGroup = document.querySelector(".integration-systems-grid").closest(".form-group")

  clearFieldError(systemsGroup)

  if (!checkedSystem) {
    showFieldError(systemsGroup, "Selecione um sistema para integrar")
    return false
  }

  return true
}

function showFieldError(field, message) {
  field.classList.add("error")
  const errorElement = field.querySelector(".form-error") || field.closest(".form-group").querySelector(".form-error")
  if (errorElement) {
    errorElement.textContent = message
    errorElement.style.display = "block"
  }
}

function clearFieldError(field) {
  field.classList.remove("error")
  const errorElement = field.querySelector(".form-error") || field.closest(".form-group").querySelector(".form-error")
  if (errorElement) {
    errorElement.textContent = ""
    errorElement.style.display = "none"
  }
}

function isValidEmail(email) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return emailRegex.test(email)
}

function isValidPhone(phone) {
  const phoneRegex = /^$$\d{2}$$\s\d{4,5}-\d{4}$/
  return phoneRegex.test(phone)
}

async function handleFormSubmit(event) {
  event.preventDefault()

  const form = event.target
  const submitBtn = form.querySelector(".submit-btn")

  // Validar todos os campos
  let isValid = true
  const requiredFields = form.querySelectorAll("input[required], textarea[required]")

  requiredFields.forEach((field) => {
    if (!validateField(field)) {
      isValid = false
    }
  })

  // Validar sistemas
  if (!validateSystems()) {
    isValid = false
  }

  // Validar captcha canvas
  const captchaInput = document.getElementById("captcha-input")
  if (captchaInput && !validateField(captchaInput)) {
    isValid = false
  }

  // Validar reCAPTCHA
  if (!validateRecaptcha()) {
    isValid = false
  }

  if (!isValid) {
    // Scroll para o primeiro erro
    const firstError = form.querySelector(".error")
    if (firstError) {
      firstError.scrollIntoView({ behavior: "smooth", block: "center" })
    }
    return
  }

  // Mostrar loading
  submitBtn.classList.add("loading")
  submitBtn.disabled = true

  try {
    // Simular envio (substituir por chamada real da API)
    await new Promise((resolve) => setTimeout(resolve, 2000))

    // Mostrar mensagem de sucesso
    showSuccessMessage()
  } catch (error) {
    console.error("Erro ao enviar formulário:", error)
    alert("Erro ao enviar formulário. Tente novamente.")
  } finally {
    submitBtn.classList.remove("loading")
    submitBtn.disabled = false
  }
}

function showSuccessMessage() {
  const form = document.getElementById("contactForm")
  const successMessage = document.getElementById("success-message")

  form.style.display = "none"
  successMessage.style.display = "block"

  // Scroll para a mensagem de sucesso
  successMessage.scrollIntoView({ behavior: "smooth", block: "center" })
}

function resetForm() {
  const form = document.getElementById("contactForm")
  const successMessage = document.getElementById("success-message")

  form.reset()
  form.style.display = "block"
  successMessage.style.display = "none"

  // Limpar erros
  const errorElements = form.querySelectorAll(".form-error")
  errorElements.forEach((error) => {
    error.textContent = ""
    error.style.display = "none"
  })

  // Gerar novo captcha
  generateCanvasCaptcha()
}

// Tornar a função resetForm global
window.resetForm = resetForm

function validateRecaptcha() {
  const recaptchaResponse = window.grecaptcha.getResponse()
  const recaptchaContainer = document.querySelector(".recaptcha-container")
  const errorElement = recaptchaContainer.querySelector(".form-error")

  if (!recaptchaResponse) {
    if (errorElement) {
      errorElement.textContent = "Por favor, complete a verificação"
      errorElement.style.display = "block"
    }
    return false
  }

  if (errorElement) {
    errorElement.textContent = ""
    errorElement.style.display = "none"
  }

  return true
}

// Função para inicializar contadores
function initCounters() {
  const counters = document.querySelectorAll(".counter")
  if (counters.length === 0) return

  const options = {
    threshold: 0.5,
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const counter = entry.target
        const target = Number.parseInt(counter.getAttribute("data-target"))
        const duration = 2000 // 2 segundos
        const step = Math.ceil(target / (duration / 16)) // 60fps

        let current = 0
        const timer = setInterval(() => {
          current += step
          counter.textContent = current.toLocaleString()

          if (current >= target) {
            counter.textContent = target.toLocaleString()
            clearInterval(timer)
          }
        }, 16)

        observer.unobserve(counter)
      }
    })
  }, options)

  counters.forEach((counter) => {
    observer.observe(counter)
  })
}

// Função para ajustar elementos responsivos
function adjustResponsiveElements() {
  // Ajustar reCAPTCHA em telas pequenas
  const recaptchaContainer = document.querySelector(".g-recaptcha")
  if (recaptchaContainer) {
    if (window.innerWidth < 400) {
      recaptchaContainer.style.transform = "scale(0.8)"
      recaptchaContainer.style.transformOrigin = "0 0"
    } else {
      recaptchaContainer.style.transform = ""
    }
  }
}

// Funções para o Canvas Captcha
let captchaText = ""

function initCanvasCaptcha() {
  const canvas = document.getElementById("captcha-canvas")
  const refreshBtn = document.getElementById("refresh-captcha")

  if (!canvas || !refreshBtn) return

  generateCanvasCaptcha()

  refreshBtn.addEventListener("click", generateCanvasCaptcha)

  // Validar captcha ao digitar
  const captchaInput = document.getElementById("captcha-input")
  if (captchaInput) {
    captchaInput.addEventListener("input", () => {
      if (captchaInput.value.toUpperCase() === captchaText) {
        captchaInput.style.borderColor = "#22c55e"
      } else {
        captchaInput.style.borderColor = ""
      }
    })
  }
}

function generateCanvasCaptcha() {
  const canvas = document.getElementById("captcha-canvas")
  if (!canvas) return

  const ctx = canvas.getContext("2d")
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789"
  captchaText = ""

  // Gerar texto aleatório
  for (let i = 0; i < 6; i++) {
    captchaText += chars.charAt(Math.floor(Math.random() * chars.length))
  }

  // Limpar canvas
  ctx.clearRect(0, 0, canvas.width, canvas.height)

  // Desenhar fundo
  ctx.fillStyle = "#f8fafc"
  ctx.fillRect(0, 0, canvas.width, canvas.height)

  // Adicionar ruído
  for (let i = 0; i < 100; i++) {
    ctx.fillStyle = `rgba(${Math.random() * 255}, ${Math.random() * 255}, ${Math.random() * 255}, 0.1)`
    ctx.fillRect(Math.random() * canvas.width, Math.random() * canvas.height, 2, 2)
  }

  // Adicionar linhas
  for (let i = 0; i < 5; i++) {
    ctx.strokeStyle = `rgba(${Math.random() * 255}, ${Math.random() * 255}, ${Math.random() * 255}, 0.3)`
    ctx.lineWidth = 1
    ctx.beginPath()
    ctx.moveTo(Math.random() * canvas.width, Math.random() * canvas.height)
    ctx.lineTo(Math.random() * canvas.width, Math.random() * canvas.height)
    ctx.stroke()
  }

  // Desenhar texto
  ctx.font = "bold 24px Arial"
  ctx.textAlign = "center"
  ctx.textBaseline = "middle"

  for (let i = 0; i < captchaText.length; i++) {
    ctx.save()

    const x = 30 + i * 25 + (Math.random() * 10 - 5)
    const y = 30 + (Math.random() * 10 - 5)
    const rotation = Math.random() * 0.4 - 0.2

    ctx.translate(x, y)
    ctx.rotate(rotation)

    const colors = ["#f97316", "#334155", "#1e293b", "#ea580c"]
    ctx.fillStyle = colors[Math.floor(Math.random() * colors.length)]

    ctx.fillText(captchaText[i], 0, 0)
    ctx.restore()
  }

  // Limpar input
  const captchaInput = document.getElementById("captcha-input")
  if (captchaInput) {
    captchaInput.value = ""
    captchaInput.style.borderColor = ""
  }
}

function validateCanvasCaptcha() {
  const captchaInput = document.getElementById("captcha-input")
  if (!captchaInput) return false

  return captchaInput.value.toUpperCase() === captchaText
}

// Função para resetar cookies (para teste)
function resetCookieChoice() {
  localStorage.removeItem("flepic_cookie_choice")
  localStorage.removeItem("flepic_cookie_timestamp")
  const cookieBanner = document.getElementById("cookie-banner")
  if (cookieBanner) {
    cookieBanner.style.display = "block"
    cookieBanner.classList.add("show")
  }
  console.log("Cookie choice reset - banner should be visible again")
}

// Tornar função global para teste
window.resetCookieChoice = resetCookieChoice
