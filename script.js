let condition = true;
let start = 0;
let end = 0;
let comments = [];
$('.menu_small_icon').click(function(){
    if (condition) {
        forward();
    } else {
        backward();
    }
});

function forward() {
    anime({
        targets: '.menu-small',
        translateX: ['-100%','0'],
        easing: 'easeInOutQuad',
        direction: 'alternative',
        duration: 1000,
        loop: false,
    });
    condition = false;
    $('footer').css('display', 'none');
    $('main').css('display', 'none');
}

function backward() {
    anime({
        targets: '.menu-small',
        translateX: ['0','-100%'],
        easing: 'easeInOutQuad',
        direction: 'alternative',
        duration: 1000,
        loop: false,
    }); 
    condition = true;
    $('footer').css('display', 'block');
    $('main').css('display', 'block');
}

$('body').on('touchstart', function(event) {
    start = event.originalEvent.touches[0].pageX;
})

$('body').on('touchend', function(event) {
    end = event.originalEvent.changedTouches[0].pageX;
    if (end - start >= 100 && condition) {
        forward();
    } else if (start - end >= 100 && !condition) {
        backward();
    }
});

let place = document.querySelector('textarea');
let button = document.querySelector('.btn');
button.addEventListener('click', function(){
    pv = place.value();
    comments.push(pv);
});