(() => {
  const ID = 'nMQXOVa84zE';
  const stage = document.getElementById('video-stage');
  const chapters = [...document.querySelectorAll('.chapter-list button')];
  let frame = null;
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
  function play(start, scroll = false) {
    if (!frame) {
      frame = document.createElement('iframe');
      frame.title = 'Oleksandr Chukhmanenko — Game Audio Demo';
      frame.setAttribute('allow', 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share');
      frame.allowFullscreen = true;
      frame.referrerPolicy = 'strict-origin-when-cross-origin';
      stage.replaceChildren(frame);
    }
    const params = new URLSearchParams({autoplay:'1',start:String(start),rel:'0',playsinline:'1'});
    frame.src = 'https://www.youtube-nocookie.com/embed/' + ID + '?' + params.toString();
    for (const chapter of chapters) {
      if (Number(chapter.dataset.play) === start) chapter.setAttribute('aria-current', 'true');
      else chapter.removeAttribute('aria-current');
    }
    if (scroll) document.getElementById('showreel').scrollIntoView({behavior:reduceMotion?'instant':'smooth',block:'center'});
  }
  for (const button of document.querySelectorAll('[data-play]')) {
    button.addEventListener('click', () => play(Number(button.dataset.play), !button.closest('#showreel')));
  }
  for (const link of document.querySelectorAll('[data-play-link]')) {
    link.addEventListener('click', event => {event.preventDefault();play(Number(link.dataset.playLink),true);});
  }
  const wave = document.querySelector('.wave-art');
  if (wave) {
    for(let i=0;i<42;i++) {
      const bar = document.createElement('i');
      const height=5+51*Math.abs(Math.sin(i*.47)*Math.cos(i*.13)*(.69+.31*Math.cos(i*.7)));
      bar.style.height=height+'%';
      wave.append(bar);
    }
  }
  document.getElementById('copy-email').addEventListener('click', async () => {
    const status = document.getElementById('copy-status');
    try {
      await navigator.clipboard.writeText('achukhmanenkoo@gmail.com');
      status.textContent = 'Email copied.';
    } catch (error) {
      status.textContent = 'Select the email address above to copy it.';
    }
  });
})();
