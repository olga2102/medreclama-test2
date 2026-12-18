document.addEventListener('DOMContentLoaded', () => {

    const openModalBtn = document.querySelector('.hero__button');
    const modal = document.querySelector('#promo-modal');
    const closeModalBtn = modal.querySelector('.modal__close');

    openModalBtn.addEventListener('click', () => {
        modal.classList.add('active');
        document.body.classList.add('modal-open');
    });

    closeModalBtn.addEventListener('click', () => {
        modal.classList.remove('active');
        document.body.classList.remove('modal-open');
    });

    modal.addEventListener('click', (event) => {
        if (event.target === modal) {
            modal.classList.remove('active');
            document.body.classList.remove('modal-open');
        }
    });

    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape') {
            modal.classList.remove('active');
            document.body.classList.remove('modal-open');
        }
    });


  const swiperReviews = document.querySelector('.reviews__swiper');

  if (swiperReviews) {
    new Swiper(swiperReviews, {
        slidesPerView: 1,
        spaceBetween: 16,
        watchOverflow: true,
        navigation: {
        prevEl: '.reviews__prev',
        nextEl: '.reviews__next',
        },
        pagination: {
        el: '.reviews__pagination',
        type: 'fraction',
        },
        breakpoints: {
            1024: {
                slidesPerView: 2,
            },
        },
    });
  }

    

    const swiperDoctors = document.querySelector('.doctors__swiper');
    if (swiperDoctors) {
        new Swiper(swiperDoctors, {
            slidesPerView: 1,
            spaceBetween: 24,
            watchOverflow: true,
            navigation: {
            prevEl: '.doctors__prev',
            nextEl: '.doctors__next',
            },
            pagination: {
            el: '.doctors__pagination',
            type: 'fraction',
            },
            breakpoints: {
            768: {
                slidesPerView: 3,
                spaceBetween: 16,
            },
            1280: {
                slidesPerView: 4,
                spaceBetween: 20,
            },
            },
        });
    }
  
    

    const phoneInput = document.querySelector('#phone');

    const phoneMask = IMask(phoneInput, {
        mask: '+{7} 000 000-00-00',
        placeholderChar: '_'
    });
});