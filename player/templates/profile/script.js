function deleteCard(button) {
    const card = button.closest('.video-card');
    card.remove();
    checkVideos();
}

function checkVideos() {
    const container = document.getElementById('videos-container');
    const message = document.getElementById('no-videos');

    if (container.children.length === 0) {
        message.style.display = "block";
    } else {
        message.style.display = "none";
    }
}
// Получаем контейнеры
const savedContainer = document.getElementById('saved-videos');
const availableContainer = document.getElementById('available_videos');
const noVideosMessage = document.getElementById('no-videos');
noVideosMessage.style.display = savedContainer.children.length === 0 ? 'block' : 'none';

// Проверка на пустой блок сохраненных видео
function checkNoVideos() {
    if (savedContainer.children.length === 0) {
        noVideosMessage.style.display = 'block';
    } else {
        noVideosMessage.style.display = 'none';
    }
}

// Обработчик кнопок "Сохранить" и "Удалить"
document.addEventListener('click', (e) => {
    if (e.target.classList.contains('save-btn') || e.target.classList.contains('delete-btn')) {
        const card = e.target.closest('.video-card');

        if (e.target.classList.contains('save-btn')) {
            // Перемещаем видео в сохраненные
            savedContainer.appendChild(card);
            e.target.textContent = 'Удалить';
            e.target.classList.remove('save-btn');
            e.target.classList.add('delete-btn');
        } else {
            // Перемещаем видео обратно в доступные
            availableContainer.appendChild(card);
            e.target.textContent = 'Сохранить';
            e.target.classList.remove('delete-btn');
            e.target.classList.add('save-btn');
        }

        checkNoVideos();
    }
});

// Автозапуск при загрузке страницы
window.addEventListener('load', checkNoVideos);

// Предпросмотр видео при наведении
document.querySelectorAll('video').forEach(video => {
    video.addEventListener('mouseenter', () => video.play());
    video.addEventListener('mouseleave', () => {
        video.pause();
        video.currentTime = 0;
    });

    // Полноэкран при клике
    video.addEventListener('click', () => {
        if (video.requestFullscreen) video.requestFullscreen();
        else if (video.webkitRequestFullscreen) video.webkitRequestFullscreen();
        else if (video.msRequestFullscreen) video.msRequestFullscreen();
        video.play();
    });
});
