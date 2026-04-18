$(document).ready(function(){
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
        nextEl: '.jury .swipe-next',
        prevEl: '.jury .swipe-prev',
      },
      breakpoints: {
        991: {
          slidesPerView: 'auto',
        },
      },
    });
  }

  if ($('.what').length) {
    const whatSliderThumbs = new Swiper('.what__slider-add', {
      loop: false,
      grabCursor: true,
      slidesPerView: 'auto',
      spaceBetween: 0,
      centeredSlides: false,
      slideToClickedSlide: true,
      watchSlidesProgress: true,
      watchSlidesVisibility: true,
      breakpoints: {
        991: {
          slidesPerView: 'auto',
          spaceBetween: 0,
        },
      },
    });

    const whatSliderMain = new Swiper('.what__slider-main', {
      loop: false,
      effect: 'fade',
      fadeEffect: {
        crossFade: true
      },
      grabCursor: true,
      slidesPerView: 1,
      spaceBetween: 0,
      navigation: {
        nextEl: '.what .swipe-next',
        prevEl: '.what .swipe-prev',
      },
      thumbs: {
        swiper: whatSliderThumbs // Теперь whatSliderThumbs уже определена
      }
    });

    // Дополнительная синхронизация (опционально)
    whatSliderMain.on('slideChange', function() {
      whatSliderThumbs.slideTo(whatSliderMain.activeIndex);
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

          // Находим соответствующие табы для этого селектора
          let $targetTabs, $innerTabs;

          if (isUpSelector) {
            // Для верхнего селектора ищем табы в том же разделе nominations
            $targetTabs = $selector.closest('.nominations').find('.nav-tabs');
          } else if (isDownSelector) {
            // Для нижнего селектора ищем внутренние табы в том же tab-pane
            $innerTabs = $selector.closest('.tab-pane').find('.nav-tabs[id*="nominationsTabs_inn"]');
          }

          // Открыть/закрыть список плавно
          $btn.on('click', function (e) {
            e.preventDefault();
            e.stopPropagation();
            if ($list.is(':visible')) {
              $list.stop(true, true).slideUp(200);
              $selector.removeClass('open');
            } else {
              // Закрываем другие открытые селекторы того же типа
              $('.nav-tabs__selector.open').not($selector).removeClass('open')
                  .find('.nav-tabs__selector--list').stop(true, true).slideUp(200);
              $list.stop(true, true).slideDown(200);
              $selector.addClass('open');
            }
          });

          // Клик по пункту списка
          $list.on('click', 'li', function () {
            const $clickedItem = $(this);
            let tabId = $clickedItem.data('tab');

            if (isUpSelector && $targetTabs.length) {
              // Активируем основной таб в соответствующем разделе
              const $tabBtn = $targetTabs.find('#' + tabId);
              if ($tabBtn.length) {
                $tabBtn.trigger('click');
                $btn.text($clickedItem.text());
                $list.find('li').removeClass('active');
                $clickedItem.addClass('active');
                $list.stop(true, true).slideUp(200);
                $selector.removeClass('open');
              }
            } else if (isDownSelector && $innerTabs.length) {
              // Для нижних селекторов data-tab содержит полный ID таба
              const $tabBtn = $innerTabs.find('#' + tabId + '-tab');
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
          if (isUpSelector && $targetTabs.length) {
            const activeTabId = $targetTabs.find('.nav-link.active').attr('id');
            if (activeTabId) {
              const $activeLi = $list.find(`li[data-tab="${activeTabId}"]`);
              if ($activeLi.length) {
                $btn.text($activeLi.text());
                $list.find('li').removeClass('active');
                $activeLi.addClass('active');
              }
            }
          } else if (isDownSelector && $innerTabs.length) {
            const activeTabId = $innerTabs.find('.nav-link.active').attr('id');
            if (activeTabId) {
              // Для нижних селекторов убираем суффикс -tab
              const cleanTabId = activeTabId.replace('-tab', '');
              const $activeLi = $list.find(`li[data-tab="${cleanTabId}"]`);
              if ($activeLi.length) {
                $btn.text($activeLi.text());
                $list.find('li').removeClass('active');
                $activeLi.addClass('active');
              }
            }
          }
        }

        // Инициализируем каждый селектор индивидуально
        $('.nav-tabs__selector').each(function() {
          initSelector($(this));
        });

        // Обработчик изменения основных табов для обновления соответствующего верхнего селектора
        $('.nav-tabs .nav-link').on('shown.bs.tab', function (e) {
          const $activeTab = $(e.target);
          const activeTabId = $activeTab.attr('id');

          // Находим верхний селектор в том же разделе nominations
          const $upSelector = $activeTab.closest('.nominations').find('.nav-tabs__selector--up');
          const $list = $upSelector.find('.nav-tabs__selector--list');
          const $btn = $upSelector.find('.nav-tabs__selector--btn');
          const $activeLi = $list.find(`li[data-tab="${activeTabId}"]`);

          if ($activeLi.length) {
            $btn.text($activeLi.text());
            $list.find('li').removeClass('active');
            $activeLi.addClass('active');
          }
        });

        // Обработчик изменения внутренних табов для обновления соответствующего нижнего селектора
        $(document).on('shown.bs.tab', '.nav-tabs[id*="nominationsTabs_inn"] .nav-link', function (e) {
          const $activeTab = $(e.target);
          const activeTabId = $activeTab.attr('id').replace('-tab', '');

          // Находим нижний селектор в том же tab-pane
          const $downSelector = $activeTab.closest('.tab-pane').find('.nav-tabs__selector--down');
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