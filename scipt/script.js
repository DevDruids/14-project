const video = document.querySelector('.video-section video');
const playBtn = document.querySelector('.video-section .play-btn');
const playNowBtn = document.querySelector('.video-section .video-content-btn');

if (video && playBtn) {
  const togglePlay = () => {
    if (video.paused) {
      video.play();
      playBtn.classList.add('hide');
    } else {
      video.pause();
      playBtn.classList.remove('hide');
    }
  };

  video.addEventListener("click", togglePlay);

  playBtn.addEventListener("click", togglePlay);
}

if(playNowBtn){
  playNowBtn.addEventListener("click", () => {
    video.play();
    playBtn.classList.add('hide');
  })
}

let items = document.querySelectorAll('#recipeCarousel .carousel-item')

		items.forEach((el) => {
			const minPerSlide = 4
			let next = el.nextElementSibling
			for (var i=1; i<minPerSlide; i++) {
				if (!next) {
            // wrap carousel by using first child
            next = items[0]
        }
        let cloneChild = next.cloneNode(true)
        el.appendChild(cloneChild.children[0])
        next = next.nextElementSibling
    }
})