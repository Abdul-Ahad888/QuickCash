(function ($) {
    "use strict";

    // Spinner
    var spinner = function () {
        setTimeout(function () {
            if ($('#spinner').length > 0) {
                $('#spinner').removeClass('show');
            }
        }, 1);
    };
    spinner();


    // Initiate the wowjs
    new WOW().init();


    // Fixed Navbar
    // $(window).scroll(function () {
    //     if ($(window).width() < 992) {
    //         if ($(this).scrollTop() > 45) {
    //             $('.fixed-top').addClass('bg-white shadow');
    //         } else {
    //             $('.fixed-top').removeClass('bg-white shadow');
    //         }
    //     } else {
    //         if ($(this).scrollTop() > 45) {
    //             $('.fixed-top').addClass('bg-white shadow').css('top', -45);
    //         } else {
    //             $('.fixed-top').removeClass('bg-white shadow').css('top', 0);
    //         }
    //     }
    // });


    // RegSteps

    var animateButton = document.getElementById('animateButton');
    var animateTarget = document.getElementById('animateTarget');

    let currentStep = 1;
    const totalSteps = 3;

    // Next button functionality
    document.querySelectorAll('.next-btn').forEach(button => {
        button.addEventListener('click', function () {
            if (currentStep < totalSteps) {
                document.getElementById(`regStep${currentStep}`).style.display = 'none';

                currentStep++;

                document.getElementById(`step${currentStep}`).style.filter = 'grayscale(0%)';

                document.getElementById(`regStep${currentStep}`).style.display = 'flex';
            }
        });
    });

    // Previous button functionality
    document.querySelectorAll('.previous-btn').forEach(button => {
        button.addEventListener('click', function () {
            if (currentStep > 1) {
                document.getElementById(`regStep${currentStep}`).style.display = 'none';

                document.getElementById(`step${currentStep}`).style.filter = 'grayscale(100%)';

                currentStep--;


                document.getElementById(`regStep${currentStep}`).style.display = 'flex';
            }
        });
    });





    // Back to top button
    $(window).scroll(function () {
        if ($(this).scrollTop() > 300) {
            $('.back-to-top').fadeIn('slow');
        } else {
            $('.back-to-top').fadeOut('slow');
        }
    });
    $('.back-to-top').click(function () {
        $('html, body').animate({ scrollTop: 0 }, 1000, 'easeInOutExpo');
        return false;
    });


    // Facts counter
    $('[data-toggle="counter-up-1"]').counterUp({
        delay: 10,
        time: 1000
    });

    $('[data-toggle="counter-up-2"]').counterUp({
        delay: 10,
        time: 2000
    });

    $('[data-toggle="counter-up-3"]').counterUp({
        delay: 10,
        time: 2000
    });

    $('[data-toggle="counter-up-4"]').counterUp({
        delay: 10,
        time: 2000
    });


    // Project carousel
    $(".project-carousel").owlCarousel({
        autoplay: true,
        smartSpeed: 1000,
        margin: 25,
        loop: true,
        center: true,
        dots: false,
        nav: true,
        navText: [
            '<i class="bi bi-chevron-left"></i>',
            '<i class="bi bi-chevron-right"></i>'
        ],
        responsive: {
            0: {
                items: 1
            },
            576: {
                items: 1
            },
            768: {
                items: 2
            },
            992: {
                items: 3
            }
        }
    });


    // Testimonials carousel
    $(".testimonial-carousel").owlCarousel({
        autoplay: true,
        smartSpeed: 1000,
        center: true,
        margin: 24,
        dots: true,
        loop: true,
        nav: false,
        responsive: {
            0: {
                items: 1
            },
            576: {
                items: 1
            },
            768: {
                items: 2
            },
            992: {
                items: 3
            }
        }
    });


})(jQuery);





let x = document.getElementById("company-intelligance-select")
document.getElementById('company-intelligence').addEventListener('click', function () {
    var selectedValue = this.value;

    if (selectedValue === "CompanyIntelligence") {
        x.style.display = "block"
    }
});

document.getElementById('industry-intelligence').addEventListener('click', function () {
    var selectedValue = this.value;

    if (selectedValue != "CompanyIntelligence") {
        x.style.display = "none"
    }
});

document.getElementById('others').addEventListener('click', function () {
    var selectedValue = this.value;

    if (selectedValue != "CompanyIntelligence") {
        x.style.display = "none"
    }
});


document.getElementById('select-category').addEventListener('click', function () {
    var selectedValue = this.value;

    if (selectedValue != "CompanyIntelligence") {
        x.style.display = "none"
    }
});



