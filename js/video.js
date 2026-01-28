// YouTube Clone - Video Player Module

const VideoPlayer = {
    player: null,
    video: null,
    isPlaying: false,
    isMuted: false,
    volume: 1,
    currentTime: 0,
    duration: 0,

    // Initialize video player
    init(videoId) {
        const videoData = DataStore.getVideo(videoId);
        if (!videoData) {
            UI.showError('Video not found');
            return null;
        }

        this.video = videoData;

        // Add to history
        if (Auth.isLoggedIn()) {
            DataStore.addToHistory(videoId);
        }

        // Increment view count
        DataStore.updateVideo(videoId, { views: videoData.views + 1 });

        return videoData;
    },

    // Setup player controls
    setupControls(playerElement) {
        this.player = playerElement;
        const videoEl = playerElement.querySelector('video');

        if (!videoEl) return;

        // Play/Pause
        videoEl.addEventListener('play', () => {
            this.isPlaying = true;
            this.updatePlayButton();
        });

        videoEl.addEventListener('pause', () => {
            this.isPlaying = false;
            this.updatePlayButton();
        });

        // Time update
        videoEl.addEventListener('timeupdate', () => {
            this.currentTime = videoEl.currentTime;
            this.updateProgressBar();
            this.updateTimeDisplay();
        });

        // Duration
        videoEl.addEventListener('loadedmetadata', () => {
            this.duration = videoEl.duration;
            this.updateTimeDisplay();
        });

        // Volume
        videoEl.addEventListener('volumechange', () => {
            this.volume = videoEl.volume;
            this.isMuted = videoEl.muted;
            this.updateVolumeUI();
        });

        // Ended
        videoEl.addEventListener('ended', () => {
            this.isPlaying = false;
            this.updatePlayButton();
        });

        // Click on video to toggle play
        videoEl.addEventListener('click', () => this.togglePlay());

        // Setup control buttons
        this.setupControlButtons();
    },

    setupControlButtons() {
        const controls = this.player.querySelector('.video-controls');
        if (!controls) return;

        // Play button
        const playBtn = controls.querySelector('[data-action="play"]');
        if (playBtn) {
            playBtn.addEventListener('click', () => this.togglePlay());
        }

        // Mute button
        const muteBtn = controls.querySelector('[data-action="mute"]');
        if (muteBtn) {
            muteBtn.addEventListener('click', () => this.toggleMute());
        }

        // Fullscreen button
        const fullscreenBtn = controls.querySelector('[data-action="fullscreen"]');
        if (fullscreenBtn) {
            fullscreenBtn.addEventListener('click', () => this.toggleFullscreen());
        }

        // Progress bar
        const progressBar = controls.querySelector('.video-controls__progress');
        if (progressBar) {
            progressBar.addEventListener('click', (e) => this.seek(e));
        }

        // Volume slider
        const volumeSlider = controls.querySelector('.video-controls__volume-slider');
        if (volumeSlider) {
            volumeSlider.addEventListener('click', (e) => this.setVolume(e));
        }
    },

    togglePlay() {
        const videoEl = this.player.querySelector('video');
        if (!videoEl) return;

        if (this.isPlaying) {
            videoEl.pause();
        } else {
            videoEl.play();
        }
    },

    toggleMute() {
        const videoEl = this.player.querySelector('video');
        if (!videoEl) return;

        videoEl.muted = !videoEl.muted;
    },

    toggleFullscreen() {
        if (!document.fullscreenElement) {
            this.player.requestFullscreen();
        } else {
            document.exitFullscreen();
        }
    },

    seek(e) {
        const videoEl = this.player.querySelector('video');
        const progressBar = e.currentTarget;
        if (!videoEl || !progressBar) return;

        const rect = progressBar.getBoundingClientRect();
        const pos = (e.clientX - rect.left) / rect.width;
        videoEl.currentTime = pos * videoEl.duration;
    },

    setVolume(e) {
        const videoEl = this.player.querySelector('video');
        const slider = e.currentTarget;
        if (!videoEl || !slider) return;

        const rect = slider.getBoundingClientRect();
        const pos = (e.clientX - rect.left) / rect.width;
        videoEl.volume = Math.max(0, Math.min(1, pos));
        videoEl.muted = false;
    },

    updatePlayButton() {
        const playBtn = this.player.querySelector('[data-action="play"]');
        if (playBtn) {
            playBtn.innerHTML = `<span class="material-icons">${this.isPlaying ? 'pause' : 'play_arrow'}</span>`;
        }

        const overlayBtn = this.player.querySelector('.video-player__play-btn');
        if (overlayBtn) {
            overlayBtn.innerHTML = `<span class="material-icons">${this.isPlaying ? 'pause' : 'play_arrow'}</span>`;
        }

        this.player.classList.toggle('paused', !this.isPlaying);
    },

    updateProgressBar() {
        const progressBar = this.player.querySelector('.video-controls__progress-bar');
        if (progressBar && this.duration > 0) {
            const percent = (this.currentTime / this.duration) * 100;
            progressBar.style.width = `${percent}%`;
        }

        const handle = this.player.querySelector('.video-controls__progress-handle');
        if (handle && this.duration > 0) {
            const percent = (this.currentTime / this.duration) * 100;
            handle.style.left = `${percent}%`;
        }
    },

    updateTimeDisplay() {
        const timeDisplay = this.player.querySelector('.video-controls__time');
        if (timeDisplay) {
            timeDisplay.textContent = `${Utils.formatDuration(this.currentTime)} / ${Utils.formatDuration(this.duration)}`;
        }
    },

    updateVolumeUI() {
        const muteBtn = this.player.querySelector('[data-action="mute"]');
        if (muteBtn) {
            let icon = 'volume_up';
            if (this.isMuted || this.volume === 0) {
                icon = 'volume_off';
            } else if (this.volume < 0.5) {
                icon = 'volume_down';
            }
            muteBtn.innerHTML = `<span class="material-icons">${icon}</span>`;
        }

        const volumeLevel = this.player.querySelector('.video-controls__volume-level');
        if (volumeLevel) {
            volumeLevel.style.width = `${this.isMuted ? 0 : this.volume * 100}%`;
        }
    },

    // Like video
    likeVideo(videoId) {
        if (!Auth.isLoggedIn()) {
            UI.showNotification('Please sign in to like videos', 'info');
            return;
        }

        const currentStatus = DataStore.getVideoLikeStatus(videoId);
        const video = DataStore.getVideo(videoId);

        if (currentStatus === 'like') {
            // Unlike
            DataStore.setVideoLike(videoId, null);
            DataStore.updateVideo(videoId, { likes: video.likes - 1 });
        } else {
            // Like
            if (currentStatus === 'dislike') {
                DataStore.updateVideo(videoId, {
                    likes: video.likes + 1,
                    dislikes: video.dislikes - 1
                });
            } else {
                DataStore.updateVideo(videoId, { likes: video.likes + 1 });
            }
            DataStore.setVideoLike(videoId, 'like');
        }

        this.updateLikeButtons(videoId);
    },

    // Dislike video
    dislikeVideo(videoId) {
        if (!Auth.isLoggedIn()) {
            UI.showNotification('Please sign in to dislike videos', 'info');
            return;
        }

        const currentStatus = DataStore.getVideoLikeStatus(videoId);
        const video = DataStore.getVideo(videoId);

        if (currentStatus === 'dislike') {
            // Remove dislike
            DataStore.setVideoLike(videoId, null);
            DataStore.updateVideo(videoId, { dislikes: video.dislikes - 1 });
        } else {
            // Dislike
            if (currentStatus === 'like') {
                DataStore.updateVideo(videoId, {
                    likes: video.likes - 1,
                    dislikes: video.dislikes + 1
                });
            } else {
                DataStore.updateVideo(videoId, { dislikes: video.dislikes + 1 });
            }
            DataStore.setVideoLike(videoId, 'dislike');
        }

        this.updateLikeButtons(videoId);
    },

    updateLikeButtons(videoId) {
        const video = DataStore.getVideo(videoId);
        const status = DataStore.getVideoLikeStatus(videoId);

        const likeBtn = document.querySelector('.like-dislike-btn__like');
        const dislikeBtn = document.querySelector('.like-dislike-btn__dislike');

        if (likeBtn) {
            likeBtn.classList.toggle('active', status === 'like');
            const countEl = likeBtn.querySelector('span:last-child');
            if (countEl) countEl.textContent = Utils.formatViews(video.likes);
        }

        if (dislikeBtn) {
            dislikeBtn.classList.toggle('active', status === 'dislike');
        }
    },

    // Download video
    downloadVideo(videoId) {
        const video = DataStore.getVideo(videoId);
        if (!video) return;

        // Add to downloads
        DataStore.addDownload(videoId);

        // Create download link
        const link = document.createElement('a');
        link.href = video.videoUrl;
        link.download = video.title + '.mp4';
        link.target = '_blank';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);

        UI.showNotification('Download started', 'success');
    }
};

// Export
window.VideoPlayer = VideoPlayer;
