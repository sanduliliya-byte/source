$(document).ready(function(){

  // POPUP
  $('.applications__block .img img').on('click', function (e) {
    e.stopPropagation(); // не даём событию всплыть до .applications__block

    // Берем src и alt картинки
    var imgSrc = $(this).attr('src');
    var imgAlt = $(this).attr('alt');

    // Контейнер для картинки в модалке
    var modalBody = $('#modal-popup-gallery .modal-body');

    // Удаляем старую картинку, если есть
    modalBody.find('img').remove();

    // Создаём новую
    var newImg = $('<img>').attr({
      src: imgSrc,
      alt: imgAlt
    });

    modalBody.append(newImg);

    // Проверяем: если родитель не открывает модалку через Bootstrap — открываем вручную
    var $block = $(this).closest('.applications__block');
    if (!$block.is('[data-bs-toggle="modal"]')) {
      $('#modal-popup-gallery').modal('show');
      setTimeout(function() {
        $('.modal-backdrop').addClass('gallery-backdrop');
      }, 0);
    }
  });

  //  Увеличение картинки START
    //   $(function () {
    //     const scale = 1.85;
    //     let wasDragging = false;
    //     let isDragging = false;
    //     let currentImg = null;

    //     // --- КЛИК ПО КАРТИНКЕ ---
    //     $('.applications__block .img img').on('click', function (e) {
    //       // если только что был drag — игнорируем этот клик
    //       if (wasDragging) {
    //         wasDragging = false;
    //         return;
    //       }

    //       e.stopPropagation();
    //       const $this = $(this);

    //       // если уже активна — сброс
    //       if ($this.hasClass('active')) {
    //         resetImage($this);
    //         return;
    //       }

    //       // сбрасываем все другие
    //       $('.applications__block .img img').each(function () {
    //         resetImage($(this));
    //       });

    //       // активируем текущую
    //       const origWidth = $this.width();
    //       const origHeight = $this.height();

    //       $this.addClass('active').data({
    //         origWidth,
    //         origHeight,
    //         translateX: 0,
    //         translateY: 0
    //       });

    //       $this.css({
    //         width: origWidth * scale,
    //         height: origHeight * scale,
    //         position: 'absolute',
    //         left: '50%',
    //         top: '50%',
    //         transform: 'translate(-50%, -50%)',
    //       });
    //     });

    //     // --- СБРОС КАРТИНКИ ---
    //     function resetImage($img) {
    //       if (!$img.hasClass('active')) return;

    //       const origWidth = $img.data('origWidth') || $img.width();
    //       const origHeight = $img.data('origHeight') || $img.height();

    //       $img.removeClass('active dragging').css({
    //         width: origWidth,
    //         height: origHeight,
    //         position: '',
    //         left: '',
    //         top: '',
    //         transform: '',
    //       });

    //       $img.data({ translateX: 0, translateY: 0 });
    //     }

    //     // --- DRAG-ЛОГИКА ---
    //     function initImageDrag() {
    //       let startX, startY;

    //       $('.applications__block .img').on('mousedown touchstart', function (e) {
    //         const $img = $(this).find('img.active');
    //         if (!$img.length) return;

    //         currentImg = $img;
    //         isDragging = true;
    //         wasDragging = false;
    //         $img.addClass('dragging');

    //         const clientX = e.type === 'touchstart' ? e.originalEvent.touches[0].clientX : e.clientX;
    //         const clientY = e.type === 'touchstart' ? e.originalEvent.touches[0].clientY : e.clientY;

    //         startX = clientX - ($img.data('translateX') || 0);
    //         startY = clientY - ($img.data('translateY') || 0);

    //         e.preventDefault();
    //       });

    //       $(document).on('mousemove touchmove', function (e) {
    //         if (!isDragging || !currentImg) return;

    //         const clientX = e.type === 'touchmove' ? e.originalEvent.touches[0].clientX : e.clientX;
    //         const clientY = e.type === 'touchmove' ? e.originalEvent.touches[0].clientY : e.clientY;

    //         let translateX = clientX - startX;
    //         let translateY = clientY - startY;

    //         if (Math.abs(translateX) > 5 || Math.abs(translateY) > 5) {
    //           wasDragging = true;
    //         }

    //         const $img = currentImg;
    //         const $parent = $img.parent();

    //         const parentWidth = $parent.width();
    //         const parentHeight = $parent.height();
    //         const imgWidth = $img.width();
    //         const imgHeight = $img.height();

    //         const maxX = Math.max(0, (imgWidth - parentWidth) / 2);
    //         const maxY = Math.max(0, (imgHeight - parentHeight) / 2);

    //         translateX = Math.max(-maxX, Math.min(maxX, translateX));
    //         translateY = Math.max(-maxY, Math.min(maxY, translateY));

    //         $img.css('transform', `translate(calc(-50% + ${translateX}px), calc(-50% + ${translateY}px))`);
    //         $img.data({ translateX, translateY });
    //       });

    //       // --- ОТПУСКАНИЕ МЫШИ ---
    //       $(document).on('mouseup touchend', function (e) {
    //         if (isDragging && currentImg) {
    //           $(currentImg).removeClass('dragging');
    //         }
    //         isDragging = false;

    //         // 👇 добавляем задержку перед сбросом wasDragging,
    //         // чтобы следующий click не сработал раньше времени
    //         setTimeout(() => {
    //           wasDragging = false;
    //         }, 50);

    //         currentImg = null;
    //       });

    //       // --- КЛИК ВНЕ АКТИВНОЙ КАРТИНКИ ---
    //       $(document).on('click', function (e) {
    //         // если было перетаскивание — ничего не делаем
    //         if (wasDragging || isDragging) return;

    //         const $target = $(e.target);
    //         if (!$target.closest('.applications__block .img img.active').length) {
    //           $('.applications__block .img img').each(function () {
    //             resetImage($(this));
    //           });
    //         }
    //       });
    //     }

    //     initImageDrag();
    //   });
  //  Увеличение картинки END

  // Голосование START
    let currentSlide = 1;
    const totalSlides = 4;
    let votingHistory = [];

    // Обработчик клика на кнопку "Голосовать"
    $('.modal-vote__start .btn-purple').on('click', function(e) {
        e.preventDefault();
        $('.modal-vote__start').hide();
        $('.modal-vote__current').show();
        updateProgress();

        setTimeout(function() {
            $('.modal-vote').scrollTop(0);
        }, 10);
    });

    // Функция обновления прогрессбара
    function updateProgress() {
        const percentage = (currentSlide / totalSlides) * 100;
        $('.modal-vote__progress .modal__text').text(currentSlide + ' из ' + totalSlides);
        $('.modal-vote__progress-bar i').css('width', percentage + '%');
    }

    // Функция переключения слайда
    function nextSlide() {
        // Убираем классы голосования с контейнера
        $('.modal-vote__img')
            .removeClass('modal-vote--skip modal-vote--superlike modal-vote--like');

        $('.modal-vote__img .img.next').removeClass('clicked');

        if (currentSlide > totalSlides) {
            // Если это последний слайд, показываем завершающий экран
            $('.modal-vote__current').hide();
            $('.modal-vote__end').show();
        } else {
            // Переключаем активный слайд
            const $currentActive = $('.modal-vote__img .img.active');
            const $currentNext = $('.modal-vote__img .img.next');
            const $nextImg = $currentActive.next('.img');

            // Убираем классы у текущих элементов
            $currentActive.removeClass('active');
            $currentNext.removeClass('next');

            if ($nextImg.length) {
                // Устанавливаем новый активный слайд
                $nextImg.addClass('active');

                // Устанавливаем следующий слайд (если существует)
                const $newNext = $nextImg.next('.img');
                if ($newNext.length) {
                    $newNext.addClass('next');
                }
            }
        }
    }

    // Функция обработки голоса
    function handleVote(voteType) {
      // Записываем результат голосования
      votingHistory.push({
          slide: currentSlide,
          vote: voteType
      });

      // Добавляем класс к контейнеру с изображениями
      $('.modal-vote__img')
          .removeClass('modal-vote--skip modal-vote--superlike modal-vote--like')
          .addClass('modal-vote--' + voteType);

      // Сразу обновляем прогресс (увеличиваем текущий слайд)
      currentSlide++;
      updateProgress();

      // Через небольшую задержку переходим к следующему слайду
      setTimeout(nextSlide, 1000);
    }

    // Обработчики кликов на кнопки голосования
    $('.modal-vote__btn-skip').on('click', function() {
      $('.modal-vote__img .img.next').addClass('clicked')
        handleVote('skip');
        $(this).addClass('active');
        setTimeout( function () {
          $('.modal-vote__btns div').removeClass('active');
        },100);
    });

    $('.modal-vote__btn-superlike').on('click', function() {
      $('.modal-vote__img .img.next').addClass('clicked')
        handleVote('superlike');
        $(this).addClass('active');
        setTimeout( function () {
          $('.modal-vote__btns div').removeClass('active');
        },100);
    });

    $('.modal-vote__btn-like').on('click', function() {
      $('.modal-vote__img .img.next').addClass('clicked')
        $(this).addClass('active');
        handleVote('like');
        setTimeout( function () {
          $('.modal-vote__btns div').removeClass('active');
        },100);
    });
  // Голосование END

  // KV Высота START
    function checkKvHeight() {
      const $kvCircles = $('.kv__circles');
      const windowHeight = $(window).height();
      const blockHeight = $kvCircles.outerHeight();

      if (blockHeight > windowHeight) {
        $kvCircles.addClass('kv--taller-than-vh');
      } else {
        $kvCircles.removeClass('kv--taller-than-vh');
      }
    }

    $(document).ready(function () {
      checkKvHeight();
    });

    $(window).on('resize', function () {
      checkKvHeight();
    });
  // KV Высота END

  // Анимации header START
    // let lastScroll = 0;

    // $(window).on('scroll', function () {
    //   const currentScroll = $(this).scrollTop();
    //   const header = $('header');

    //   if (currentScroll > lastScroll) {
    //     // Любой скролл вниз — прячем
    //     header.addClass('hide').removeClass('show');
    //   } else if (currentScroll === 0) {
    //     // Только если вернулись в самый верх — показываем
    //     header.removeClass('hide').addClass('show');
    //   }

    //   lastScroll = currentScroll;
    // });
  // Анимации header END

  // header scroll START
    // function checkDarkSectionVisibility() {
    //   const $header = $('header');
    //   const $darkSection = $('.section--dark');

    //   if (!$darkSection.length || !$header.length) return;

    //   const scrollTop = $(window).scrollTop();
    //   const sectionTop = $darkSection.offset().top;

    //   // Если верх секции выше текущего скролла — значит пользователь ниже неё
    //   if (scrollTop > sectionTop + $darkSection.outerHeight()) {
    //     $header.removeClass('header--white').addClass('header--black');
    //     console.log('Вышли из .section--dark');
    //   } else {
    //     $header.removeClass('header--black').addClass('header--white');
    //     console.log('Находимся в .section--dark');
    //   }
    // }

    // $(function () {
    //   checkDarkSectionVisibility();
    //   $(window).on('scroll resize', checkDarkSectionVisibility);
    // });
  // header scroll END

  const lenis = new Lenis({
    autoRaf: true,
  });

  let lastScroll = 0;
  const scrollThreshold = 6; // Порог для безопасности

  lenis.on('scroll', () => {
    const scrollY = lenis.scroll;
    const $header = $('header');

    // small — если ушли с самого верха
    if (scrollY > 50) {
      $header.addClass('small header--black');
    } else {
      $header.removeClass('small header--black');
    }

    const delta = scrollY - lastScroll;

    if (delta > scrollThreshold) {
      $header.addClass('hide');
    } else if (delta < -scrollThreshold) {
      $header.removeClass('hide');
    }

    lastScroll = scrollY;
  });

  // Запуск анимационного цикла Lenis
  function raf(time) {
    lenis.raf(time);
    requestAnimationFrame(raf);
  }
  requestAnimationFrame(raf);

  const scrollable = document.querySelector('.modal');
  scrollable.addEventListener('wheel', e => e.stopPropagation());
  scrollable.addEventListener('touchmove', e => e.stopPropagation());

  if ($('.jury').length) {
    const jurySlider = new Swiper('.jury__slider', {
      loop: false,
      freeMode: true,
      freeModeMomentum: true, // Инерция при прокрутке
      freeModeMomentumRatio: 0.5, // Сила инерции
      freeModeMomentumBounce: true, // Отскок в конце
      freeModeMomentumVelocityRatio: 0.2, // Скорость инерции
      grabCursor: true, // Изменение курсора при наведении
      slidesPerView: 'auto',
      spaceBetween: 0,
      navigation: {
        nextEl: '.swipe-next',
        prevEl: '.swipe-prev',
      },
      breakpoints: {
        991: {
          slidesPerView: 'auto',
        },
      },
    });
  }

  if ($('.faq').length) {
    $('.faq__collapse').hide();
    $('.faq__btn').on('click', function(e) {
      e.preventDefault();

      const $this = $(this);
      const $block = $this.closest('.faq__block');
      const $collapse = $this.next('.faq__collapse');

      // Если уже открыт — просто закрываем
      if ($collapse.is(':visible')) {
          $collapse.slideUp(400);
          $block.removeClass('active');
          return;
      }

      // Закрываем все остальные
      $('.faq__collapse').slideUp(400);
      $('.faq__block').removeClass('active');

      // Открываем текущий
      $collapse.slideDown(400);
      $block.addClass('active');
    });
  }

  if ($('.form').length) {
    $('.form-group').each(function() {
      var $group = $(this);
      var $input = $group.find('input');

      function checkInput() {
          if ($input.val()) {
              $group.addClass('typed');
          } else {
              $group.removeClass('typed');
          }
      }

      checkInput();

      $input.on('input', checkInput);

      $group.find('.clear').on('click', function() {
          $input.val('');
          checkInput();
      });
    });

    const $textarea = $('.form-control.small');

    $textarea.each(function () {
      const el = this;

      // Запоминаем начальный scrollHeight (высота, нужная для одной строки с padding)
      const initialHeight = el.offsetHeight;
      const initialScrollHeight = el.scrollHeight;

      $(el).on('input', function () {
        this.style.height = initialHeight + 'px'; // Сначала сброс до начальной

        if (this.scrollHeight > initialScrollHeight) {
          this.style.height = this.scrollHeight + 'px'; // Увеличиваем только если нужно
        }
      });
    });
  }

  /*if ($('.form-file').length) {
    const allowedExtensions = ['jpeg', 'jpg', 'png'];
    const maxFileSize = 2 * 1024 * 1024; // 2MB
    const fileInput = $('#os-form-file');

    // Создаем контейнер для списка файлов
    $('.form-file').append('<div class="form-file__list"></div>');

    fileInput.attr('accept', allowedExtensions.map(ext => `.${ext}`).join(','));

    fileInput.on('change', function(event) {
        const files = event.target.files;
        if (!files || files.length === 0) return;

        const $fileList = $('.form-file__list');

        Array.from(files).forEach(file => {
            const fileExt = file.name.split('.').pop().toLowerCase();
            let isValid = true;
            let errorMessage = '';

            // Проверка расширения
            if (!allowedExtensions.includes(fileExt)) {
                isValid = false;
                errorMessage = `Ошибка: неподходящее расширение файла, принимаются только ${allowedExtensions.join(', ')}`;
            }

            // Проверка размера
            if (file.size > maxFileSize) {
                isValid = false;
                errorMessage = 'Ошибка: слишком большой вес файла, принимаются файлы весом до 2Мб';
            }

            // Создаем блок для файла
            const $fileBlock = $(`
                <div class="form-file__block ${isValid}">
                    <div class="img">
                        <img src="" alt="${file.name}">
                        <i></i>
                    </div>
                    <div class="text">
                        ${!isValid ? `<p>${errorMessage}</p>` : ''}
                        <a href="#" class="remove-file">Удалить файл <i></i></a>
                    </div>
                </div>
            `);

            $fileList.append($fileBlock);

            // Загружаем превью для всех изображений (даже невалидных)
            if (file.type.startsWith('image')) {
                const reader = new FileReader();
                reader.onload = function(e) {
                    $fileBlock.find('img').attr('src', e.target.result);
                };
                reader.readAsDataURL(file);
            }
        });

        fileInput.val('');
    });

    // Удаление файлов
    $(document).on('click', '.remove-file', function(e) {
        e.preventDefault();
        $(this).closest('.form-file__block').remove();
    });
  }*/

  // Поле пароля клик на глаз START
    $(function () {
      $('.form-eye').on('click', function () {
        const $group = $(this).closest('.form-group');
        const $input = $group.find('.form-control');
        const isVisible = $input.attr('type') === 'text';

        if (isVisible) {
          $input.attr('type', 'password');
          $group.removeClass('form-view');
        } else {
          $input.attr('type', 'text');
          $group.addClass('form-view');
        }
      });
    });
  // Поле пароля клик на глаз END

  var md = new MobileDetect(window.navigator.userAgent);

  if (!md.mobile() && $(window).width() > 992) {

  } else {

    function disablePageScroll() {
      const scrollTop = window.pageYOffset || document.documentElement.scrollTop;

      console.log('Disable scroll triggered', scrollTop);

      $('body')
        .addClass('scroll-lock')
        .css({
          position: 'fixed',
          top: -scrollTop + 'px',
          width: '100%',
        })
        .data('scroll-position', scrollTop);
    }

    function enablePageScroll() {
      const scrollTop = $('body').data('scroll-position') || 0;

      // Отключаем плавную прокрутку временно
      const $html = $('html');
      const originalScrollBehavior = $html.css('scroll-behavior');
      $html.css('scroll-behavior', 'auto');

      $('body').removeClass('scroll-lock').css({ position: '', top: '', width: '' });
      window.scrollTo(0, scrollTop);

      // Возвращаем scroll-behavior, если было
      setTimeout(() => {
        if (originalScrollBehavior) {
          $html.css('scroll-behavior', originalScrollBehavior);
        } else {
          $html.css('scroll-behavior', '');
        }
      }, 0); // или 50мс, если хочешь гарантировать
    }

    // Проверка на открытие меню
    function checkMenuScrollLock() {
      const isProfileMenuOpen = $('.profile-menu__mobile').is(':visible');
      const isNavbarOpen = $('.navbar-collapse').hasClass('show');

      if (isProfileMenuOpen || isNavbarOpen) {
        disablePageScroll();
      } else {
        enablePageScroll();
      }
    }

    // Удалить стандартное поведение Bootstrap dropdown
    $('.profile-btn').removeClass('dropdown-toggle');
    $('.profile-menu.dropdown-menu').remove();

    // Бургер: открывает меню и закрывает меню профиля
    $('.navbar-toggler').on('click', function () {
      const isBurgerOpening = !$('.navbar-collapse').hasClass('show');

      // Закрыть меню профиля, если оно открыто
      if ($('.profile-menu__mobile').is(':visible')) {
          $('.profile-menu__mobile').stop(true, true).slideUp(250);
          $('.profile-btn').removeClass('active');
      }

      if (isBurgerOpening) {
          $('header').addClass('menu-opened');
      } else {
          setTimeout(function () {
              if (!$('.profile-menu__mobile').is(':visible') && !$('.navbar-collapse').hasClass('show')) {
                  $('header').removeClass('menu-opened');
              }
          }, 300);
      }
    });

    $('.navbar-collapse').on('shown.bs.collapse', function () {
      checkMenuScrollLock();
    });

    $('.navbar-collapse').on('hidden.bs.collapse', function () {
      checkMenuScrollLock();
      if (!$('.profile-menu__mobile').is(':visible')) {
        $('header').removeClass('menu-opened');
      }
    });

    // Профиль: открывает мобильное меню и закрывает бургер
    $('.profile-btn').on('click', function (e) {
        e.preventDefault();

        const $profileMenu = $('.profile-menu__mobile');
        const isOpening = !$profileMenu.is(':visible');

        // Закрыть бургерное меню, если оно открыто
        if ($('.navbar-collapse').hasClass('show')) {
            $('.navbar-toggler').trigger('click'); // триггерим клик, чтобы Bootstrap закрыл
        }

        if (isOpening) {
            $profileMenu.stop(true, true).slideDown(250, checkMenuScrollLock);
            $(this).addClass('active');
            $('header').addClass('menu-opened');
        } else {
            $profileMenu.stop(true, true).slideUp(250, checkMenuScrollLock);
            $(this).removeClass('active');
            if (!$('.navbar-collapse').hasClass('show')) {
                $('header').removeClass('menu-opened');
            }
        }
    });

    $('.navbar-nav .nav-link').on('click', function (e) {
      const href = $(this).attr('href');

      // Проверяем, якорь ли это на текущей странице
      const isAnchorOnSamePage =
        href.startsWith('#') ||
        href.startsWith(window.location.origin + window.location.pathname + '#');

      if (isAnchorOnSamePage) {
        e.preventDefault(); // Отменяем переход

        const target = href.includes('#') ? href.split('#')[1] : '';

        // Закрываем меню
        if ($('.navbar-collapse').hasClass('show')) {
          $('.navbar-toggler').trigger('click');
        }
        if ($('.profile-menu__mobile').is(':visible')) {
          $('.profile-menu__mobile').slideUp(250);
          $('.profile-btn').removeClass('active');
        }

        // Отключаем scroll lock
        enablePageScroll();

        // Плавный скролл и скрытие хедера после появления якоря в зоне видимости
        const scrollToTarget = () => {
          requestAnimationFrame(() => {
            const targetElement = document.getElementById(target);
            if (!targetElement) return;

            // Наблюдатель, чтобы понять, когда элемент вошёл в зону видимости
            const observer = new IntersectionObserver(
              (entries, obs) => {
                if (entries[0].isIntersecting) {
                  $('header').addClass('hide');
                  obs.disconnect(); // Остановить наблюдение
                }
              },
              {
                threshold: 0.6 // 60% элемента видно
              }
            );

            observer.observe(targetElement);

            // Запускаем прокрутку
            targetElement.scrollIntoView({ behavior: 'smooth' });
          });
        };

        setTimeout(scrollToTarget, 400); // Подождать завершения slideUp
      } else {
        // Внешняя ссылка — просто закрываем меню
        if ($('.navbar-collapse').hasClass('show')) {
          $('.navbar-toggler').trigger('click');
        }
        if ($('.profile-menu__mobile').is(':visible')) {
          $('.profile-menu__mobile').slideUp(250);
          $('.profile-btn').removeClass('active');
        }
      }
    });

    $(document).on('hidden.bs.modal', function () {
      $('.profile-btn').removeClass('active');
      $('header').removeClass('menu-opened');
      if ($('.profile-menu__mobile').is(':visible')) {
        $('.profile-menu__mobile').stop(true, true).slideUp(250);
      }

      if ($('.navbar-collapse').hasClass('show')) {
        $('.navbar-toggler').trigger('click');
      }
    });

    const $body = $('body');
    const $navbarMenu = $('#navbarMenu');

    $navbarMenu.on('shown.bs.collapse', function () {
      $body.addClass('body-burger-opened');
    });

    $navbarMenu.on('hidden.bs.collapse', function () {
      $body.removeClass('body-burger-opened');
    });

    // Закрытие бургера при открытии попапа START
      const $burgerMenu = $('#navbarMenu');
      const $navbarToggler = $('.navbar-toggler');

      $burgerMenu.on('click', '[data-bs-toggle="modal"]', function () {
        if ($burgerMenu.hasClass('show')) {
          $navbarToggler.trigger('click');
        }
      });
    // Закрытие бургера при открытии попапа END

    if ($('.nominations').length) {
      $(function () {
        // Функция для инициализации селектора
        function initSelector($selector) {
          const $btn = $selector.find('.nav-tabs__selector--btn');
          const $list = $selector.find('.nav-tabs__selector--list');
          const isUpSelector = $selector.hasClass('nav-tabs__selector--up');
          const isDownSelector = $selector.hasClass('nav-tabs__selector--down');

          // Открыть/закрыть список плавно
          $btn.on('click', function (e) {
            e.preventDefault();
            if ($list.is(':visible')) {
              $list.stop(true, true).slideUp(200);
              $selector.removeClass('open');
            } else {
              $list.stop(true, true).slideDown(200);
              $selector.addClass('open');
            }
          });

          // Клик по пункту списка
          $list.on('click', 'li', function () {
            const $clickedItem = $(this);
            const tabId = $clickedItem.data('tab');

            // Определяем какой тип таба активировать
            if (isUpSelector) {
              // Активируем основной таб
              const $tabBtn = $('#' + tabId);
              if ($tabBtn.length) {
                $tabBtn.trigger('click');
                $btn.text($clickedItem.text());
                $list.find('li').removeClass('active');
                $clickedItem.addClass('active');
                $list.stop(true, true).slideUp(200);
                $selector.removeClass('open');
              }
            } else if (isDownSelector) {
              // Активируем внутренний таб
              const $tabBtn = $('#' + tabId + '-tab');
              if ($tabBtn.length) {
                $tabBtn.trigger('click');
                $btn.text($clickedItem.text());
                $list.find('li').removeClass('active');
                $clickedItem.addClass('active');
                $list.stop(true, true).slideUp(200);
                $selector.removeClass('open');
              }
            }
          });

          // Закрытие при клике вне
          $(document).on('click', function (e) {
            if (!$(e.target).closest('.nav-tabs__selector').length) {
              if ($list.is(':visible')) {
                $list.stop(true, true).slideUp(200);
                $selector.removeClass('open');
              }
            }
          });

          // Инициализация текста и активного пункта
          if (isUpSelector) {
            const activeTabId = $('.nav-tabs .nav-link.active').attr('id');
            const $activeLi = $list.find(`li[data-tab="${activeTabId}"]`);
            if ($activeLi.length) {
              $btn.text($activeLi.text());
              $list.find('li').removeClass('active');
              $activeLi.addClass('active');
            }
          } else if (isDownSelector) {
            const activeTabId = $('#nominationsTabs_inn-1 .nav-link.active').attr('id');
            const $activeLi = $list.find(`li[data-tab="${activeTabId.replace('-tab', '')}"]`);
            if ($activeLi.length) {
              $btn.text($activeLi.text());
              $list.find('li').removeClass('active');
              $activeLi.addClass('active');
            }
          }
        }

        // Инициализируем оба селектора
        $('.nav-tabs__selector--up').each(function() {
          initSelector($(this));
        });

        $('.nav-tabs__selector--down').each(function() {
          initSelector($(this));
        });

        // Обработчик изменения основных табов для обновления верхнего селектора
        $('.nav-tabs .nav-link').on('shown.bs.tab', function (e) {
          const activeTabId = $(e.target).attr('id');
          const $upSelector = $('.nav-tabs__selector--up');
          const $list = $upSelector.find('.nav-tabs__selector--list');
          const $btn = $upSelector.find('.nav-tabs__selector--btn');
          const $activeLi = $list.find(`li[data-tab="${activeTabId}"]`);
          
          if ($activeLi.length) {
            $btn.text($activeLi.text());
            $list.find('li').removeClass('active');
            $activeLi.addClass('active');
          }
        });

        // Обработчик изменения внутренних табов для обновления нижнего селектора
        $('#nominationsTabs_inn-1 .nav-link').on('shown.bs.tab', function (e) {
          const activeTabId = $(e.target).attr('id').replace('-tab', '');
          const $downSelector = $('.nav-tabs__selector--down');
          const $list = $downSelector.find('.nav-tabs__selector--list');
          const $btn = $downSelector.find('.nav-tabs__selector--btn');
          const $activeLi = $list.find(`li[data-tab="${activeTabId}"]`);
          
          if ($activeLi.length) {
            $btn.text($activeLi.text());
            $list.find('li').removeClass('active');
            $activeLi.addClass('active');
          }
        });
      });
    }

  }

  if (/iPhone/.test(navigator.userAgent) && !window.MSStream) {
    $('body').addClass('body-ios');
  }

  $('.scrollbar-inner').scrollbar({
      "showArrows": false,
      "scrollx": "advanced",
      "scrolly": "advanced"
  });
});
