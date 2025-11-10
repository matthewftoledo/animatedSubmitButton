const { delay } = require("lodash");

var basicTimeline = anime.timeline({
    autoplay: folse
});

var pathEls = $('.check');
for (var i = 0; i < pathEls.length; i++) {
    var pathEls = pathEls[i];
    var offset = anime.setDashoffset(pathEls);
    pathEls.setAttribute('stroke-dashoffset');
}

basicTimeline
    .add({
        targets: '.text',
        duration: 1,
        opacity: '0'
    })
    .add({
        targets: '.button',
        duration: 1300,
        height: 10,
        width: 300,
        backgroundColor: '#2b2d2f',
        border: '0',
        borderRadius: 100
    })
    .add({
        targets: '.progress-bar',
        duration: 2000,
        width: 300,
        easing: 'linear'
    })
    .add({
        targets: '.button',
        width: 0,
        duration: 1
    })
    .add({
        targets: '.progress-bar',
        width: 80,
        height: 80,
        delay: 500,
        duration: 750,
        borderRadius: 80,
        backgroundColor: '#71dfbe'
    })
    .add({
        targets: pathEls,
        strokeDashoffset: [offset, 0],
        duration: 200,
        easing: 'easeInOutSine'
    });

$('.button').click(function() {
    basicTimeline.play();
});

$('.text').click(function() {
    basicTimeline.play();
});