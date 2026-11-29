const video = document.querySelector('.banner-video');

if (video) {
    const mostrarVideo = () => {
        video.play()
            .then(() => video.classList.add('pronto'))
            .catch(() => { /* se não puder tocar, a imagem continua */ });
    };

    if (video.readyState >= 4) {
        mostrarVideo();
    } else {
        video.addEventListener('canplaythrough', mostrarVideo, { once: true });
    }
}