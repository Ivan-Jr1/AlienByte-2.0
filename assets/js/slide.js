(function () {
  const slider = document.querySelector(".slider");
  const track = document.querySelector(".slider-content");
  const radios = document.querySelectorAll('input[name="btn-radio"]');
  const slides = track ? track.querySelectorAll(".slide-box") : [];
  if (!slider || !track || !radios.length || !slides.length) return;

  const AUTO_MS = 5000;
  const slideCount = slides.length;
  // quem pediu "reduzir movimento" no sistema troca de slide só pelas setas, pontos ou swipe
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let position = 0;
  let timer;
  let isHovered = false;
  let hasFocus = false;

  // copiar uma <img> já dispara o download; as lazy escondidas (ex.: variantes de outros eventos) saem do slide durante a cópia
  function cloneWithoutHiddenLazyImages(slide) {
    const hiddenLazyImages = [...slide.querySelectorAll('img[loading="lazy"]')]
      .filter((img) => !img.getClientRects().length);
    const markers = hiddenLazyImages.map((img) => {
      const marker = document.createComment("");
      img.replaceWith(marker);
      return marker;
    });
    const clone = slide.cloneNode(true);
    markers.forEach((marker, index) => marker.replaceWith(hiddenLazyImages[index]));
    return clone;
  }

  // cópia do 1º slide no fim: do último slide o carrossel segue em frente, sem "rebobinar" por todos
  const firstSlideClone = cloneWithoutHiddenLazyImages(slides[0]);
  firstSlideClone.setAttribute("aria-hidden", "true");
  firstSlideClone.inert = true;
  slides[slideCount - 1].after(firstSlideClone);

  // imagens lazy fora da tela só carregariam no meio da transição; as exibidas no slider já carregam agora
  track.querySelectorAll('img[loading="lazy"]').forEach((img) => {
    if (img.getClientRects().length) img.loading = "eager";
  });

  function setPosition(newPosition, animate = true) {
    track.style.transition = animate ? "" : "none";
    position = newPosition;
    track.style.transform = `translateX(-${position * 100}%)`;
    radios[position % slideCount].checked = true;
    // força o navegador a aplicar o salto antes que a próxima transição comece
    if (!animate) void track.offsetWidth;
  }

  // a cópia é idêntica ao 1º slide, então trocar uma pelo outro sem animação não aparece na tela
  function leaveClone() {
    if (position === slideCount) setPosition(0, false);
  }

  function goTo(index) {
    leaveClone();
    setPosition(index);
  }

  function next() {
    leaveClone();
    setPosition(position + 1);
  }

  function prev() {
    if (position === 0) setPosition(slideCount, false);
    setPosition(position - 1);
  }

  function stopAuto() {
    clearInterval(timer);
  }

  // não volta a rodar enquanto o visitante está com o mouse ou o foco no slider
  function startAuto() {
    stopAuto();
    if (prefersReducedMotion || isHovered || hasFocus) return;
    timer = setInterval(next, AUTO_MS);
  }

  track.addEventListener("transitionend", (event) => {
    if (event.target === track) leaveClone();
  });

  radios.forEach((radio, index) => {
    radio.addEventListener("change", () => {
      goTo(index);
      startAuto();
    });
  });

  const prevBtn = document.querySelector(".slider-arrow--prev");
  const nextBtn = document.querySelector(".slider-arrow--next");
  prevBtn?.addEventListener("click", () => {
    prev();
    startAuto();
  });
  nextBtn?.addEventListener("click", () => {
    next();
    startAuto();
  });

  slider.addEventListener("mouseenter", () => {
    isHovered = true;
    stopAuto();
  });
  slider.addEventListener("mouseleave", () => {
    isHovered = false;
    startAuto();
  });
  slider.addEventListener("focusin", () => {
    hasFocus = true;
    stopAuto();
  });
  slider.addEventListener("focusout", (event) => {
    if (slider.contains(event.relatedTarget)) return;
    hasFocus = false;
    startAuto();
  });
  slider.addEventListener("keydown", (event) => {
    if (event.key === "ArrowRight") {
      next();
      startAuto();
    }
    if (event.key === "ArrowLeft") {
      prev();
      startAuto();
    }
  });

  // SWIPE (mobile): arrasta na horizontal para trocar de slide
  const SWIPE_THRESHOLD = 40;
  let touchStartX = 0;
  let touchStartY = 0;
  let touchDeltaX = 0;
  let isSwiping = false;

  slider.addEventListener("touchstart", (event) => {
    const touch = event.touches[0];
    touchStartX = touch.clientX;
    touchStartY = touch.clientY;
    touchDeltaX = 0;
    isSwiping = false;
    stopAuto();
  }, { passive: true });

  slider.addEventListener("touchmove", (event) => {
    const touch = event.touches[0];
    touchDeltaX = touch.clientX - touchStartX;
    const deltaY = touch.clientY - touchStartY;

    if (!isSwiping && Math.abs(touchDeltaX) > Math.abs(deltaY) && Math.abs(touchDeltaX) > 10) {
      isSwiping = true;
    }

    // só bloqueia o scroll vertical da página quando o gesto é claramente horizontal
    if (isSwiping) {
      event.preventDefault();
    }
  }, { passive: false });

  slider.addEventListener("touchend", () => {
    if (isSwiping && Math.abs(touchDeltaX) > SWIPE_THRESHOLD) {
      touchDeltaX < 0 ? next() : prev();
    }
    isSwiping = false;
    startAuto();
  });

  setPosition(0, false);
  startAuto();
})();
