function openLightbox(image, title, description) {
    const lightbox = document.getElementById("lightbox");
    const lightboxImage = document.getElementById("lightbox-image");
    const lightboxTitle = document.getElementById("lightbox-title");
    const lightboxDescription = document.getElementById("lightbox-description");

    lightboxImage.src = image;
    lightboxImage.alt = title;
    lightboxTitle.textContent = title;
    lightboxDescription.textContent = description;

    lightbox.classList.add("active");
    document.body.style.overflow = "hidden";
}

function closeLightbox(event) {
    if (
        event &&
        event.target !== document.getElementById("lightbox")
    ) {
        return;
    }

    const lightbox = document.getElementById("lightbox");

    lightbox.classList.remove("active");
    document.body.style.overflow = "";
}


function openVideoLightbox(video, title, description) {
    const lightbox = document.getElementById("video-lightbox");
    const lightboxVideo = document.getElementById("lightbox-video");
    const lightboxTitle = document.getElementById("lightbox-video-title");
    const lightboxDescription = document.getElementById("lightbox-video-description");

    lightboxVideo.src = video;
    lightboxTitle.textContent = title;
    lightboxDescription.textContent = description;

    lightbox.classList.add("active");
    document.body.style.overflow = "hidden";

    lightboxVideo.play();
}

function closeVideoLightbox(event) {
    if (
        event &&
        event.target !== document.getElementById("video-lightbox")
    ) {
        return;
    }

    const lightbox = document.getElementById("video-lightbox");
    const video = document.getElementById("lightbox-video");

    video.pause();
    video.currentTime = 0;
    video.src = "";

    lightbox.classList.remove("active");
    document.body.style.overflow = "";
}


document.addEventListener("keydown", function(event) {

    if (event.key === "Escape") {

        const imageLightbox = document.getElementById("lightbox");
        const videoLightbox = document.getElementById("video-lightbox");

        if (imageLightbox) {
            imageLightbox.classList.remove("active");
        }

        if (videoLightbox) {
            const video = document.getElementById("lightbox-video");

            if (video) {
                video.pause();
                video.currentTime = 0;
                video.src = "";
            }

            videoLightbox.classList.remove("active");
        }

        document.body.style.overflow = "";
    }

});