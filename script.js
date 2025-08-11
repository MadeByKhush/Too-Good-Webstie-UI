const scroll = new LocomotiveScroll({
    el: document.querySelector('.main'),
    smooth: true
});


function videoContainerAnimation() {
    var videoContainer = document.getElementById("video-ply");
    var playBtn = document.getElementById("play-btn");

    videoContainer.addEventListener("mouseenter", function () {
        gsap.to(playBtn, {
            scale: 1,
            opacity: 1
        })
    })

    videoContainer.addEventListener("mouseleave", function () {
        gsap.to(playBtn, {
            opacity: 0,
            scale: 0
        })
    })

    videoContainer.addEventListener("mousemove", function (dets) {
        gsap.to(playBtn, {
            left: dets.x - 80,
            top: dets.y - 70
        })
    });
};
videoContainerAnimation();



function textLoadingAnimation() {
    gsap.from(".page1 h1", {
        y: 80,
        opacity: 0,
        delay: 0.5,
        duration: 0.5,
        stagger: 0.2
    })
}
textLoadingAnimation();

function videoLoadingAnimation() {
    gsap.from(".page1 .video-ply", {
        y:100,
        opacity: 0,
        delay: 1,
        duration: 0.5,
    })
}
videoLoadingAnimation()

