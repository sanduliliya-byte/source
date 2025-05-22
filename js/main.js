$(document).ready(function(){

  const lenis = new Lenis({
    autoRaf: true,
  });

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
        const $collapse = $this.next('.faq__collapse');

        // Переключаем класс active сразу
        $this.parent().toggleClass('active', !$collapse.is(':visible'));

        // Переключаем состояние текущего блока
        $collapse.slideToggle(400);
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

    $('.js-example--categoy').select2({
        minimumResultsForSearch: Infinity,
        dropdownParent: $('.form-selector--categoy')
    }).on('change', function () {
        const $this = $(this);
        const placeholder = $this.find('option[selected][disabled]');

        // Удаляем заглушку из <select>
        if (placeholder.length) {
            placeholder.remove();
            $this.trigger('change.select2'); // Обновим select2 после удаления
        }

        // Добавляем/удаляем класс для изменения цвета текста
        if ($this.val()) {
            $this.next('.select2-container').addClass('has-value');
        } else {
            $this.next('.select2-container').removeClass('has-value');
        }
    });
    $('.js-example--nomination').select2({
        minimumResultsForSearch: Infinity,
        dropdownParent: $('.form-selector--nomination')
    }).on('change', function () {
        const $this = $(this);
        const placeholder = $this.find('option[selected][disabled]');

        // Удаляем заглушку из <select>
        if (placeholder.length) {
            placeholder.remove();
            $this.trigger('change.select2'); // Обновим select2 после удаления
        }

        // Добавляем/удаляем класс для изменения цвета текста
        if ($this.val()) {
            $this.next('.select2-container').addClass('has-value');
        } else {
            $this.next('.select2-container').removeClass('has-value');
        }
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

  if ($('.form-file').length) {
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
  }

  var md = new MobileDetect(window.navigator.userAgent);

  if (!md.mobile() && $(window).width() > 992) {

  } else {
    if ($('.nominations').length) {
      $(function () {
        const $selector = $('.nav-tabs__selector');
        const $btn = $selector.find('.nav-tabs__selector--btn');
        const $list = $selector.find('.nav-tabs__selector--list');

        // Открыть/закрыть список
        $btn.on('click', function (e) {
          e.preventDefault();
          $selector.toggleClass('open');
        });

        // Клик по пункту списка
        $list.on('click', 'li', function () {
          const $clickedItem = $(this);
          const tabId = $clickedItem.data('tab'); // например: "tab3-tab"
          const $tabBtn = $('#' + tabId);

          if ($tabBtn.length) {
            $tabBtn.trigger('click'); // Активируем таб Bootstrap

            // Обновляем текст кнопки
            $btn.text($clickedItem.text());

            // Обновляем активный класс в списке
            $list.find('li').removeClass('active');
            $clickedItem.addClass('active');

            $selector.removeClass('open');
          }
        });

        // Закрытие при клике вне
        $(document).on('click', function (e) {
          if (!$(e.target).closest('.nav-tabs__selector').length) {
            $selector.removeClass('open');
          }
        });

        // Инициализация: установить текст и активный элемент из текущей активной вкладки
        const activeTabId = $('.nav-tabs .nav-link.active').attr('id'); // "tab1-tab"
        const $activeLi = $list.find(`li[data-tab="${activeTabId}"]`);
        if ($activeLi.length) {
          $btn.text($activeLi.text());
          $list.find('li').removeClass('active');
          $activeLi.addClass('active');
        }
      });
    }
  }

  $('.scrollbar-inner').scrollbar({
      "showArrows": false,
      "scrollx": "advanced",
      "scrolly": "advanced"
  });
});