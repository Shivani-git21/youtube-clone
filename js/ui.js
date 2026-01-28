// YouTube Clone - UI Rendering Module

const UI = {
    // Notification
    showNotification(message, type = 'info') {
        const existing = document.querySelector('.notification');
        if (existing) existing.remove();

        const notification = document.createElement('div');
        notification.className = `notification ${type}`;
        notification.textContent = message;
        document.body.appendChild(notification);

        setTimeout(() => notification.classList.add('show'), 10);
        setTimeout(() => {
            notification.classList.remove('show');
            setTimeout(() => notification.remove(), 300);
        }, 3000);
    },

    // Show error page
    showError(message) {
        const mainContent = document.querySelector('.main-content');
        mainContent.innerHTML = `
            <div class="error-page">
                <span class="error-page__icon material-icons">error_outline</span>
                <h1 class="error-page__title">Something went wrong</h1>
                <p class="error-page__text">${Utils.sanitizeHTML(message)}</p>
                <button class="btn btn--primary" onclick="App.navigate('home')">Go Home</button>
            </div>
        `;
    },

    // Render video card
    renderVideoCard(video) {
        const channel = DataStore.getChannel(video.channelId);
        return `
            <div class="video-card" data-video-id="${video.id}" onclick="App.navigate('watch', '${video.id}')">
                <div class="video-card__thumbnail">
                    <img src="${video.thumbnail}" alt="${Utils.sanitizeHTML(video.title)}" loading="lazy">
                    <span class="video-card__duration">${Utils.formatDuration(video.duration)}</span>
                </div>
                <div class="video-card__content">
                    <div class="video-card__avatar" onclick="event.stopPropagation(); App.navigate('channel', '${video.channelId}')">
                        <img src="${channel?.avatar || 'https://picsum.photos/100'}" alt="${channel?.name || 'Channel'}">
                    </div>
                    <div class="video-card__info">
                        <h3 class="video-card__title">${Utils.sanitizeHTML(video.title)}</h3>
                        <p class="video-card__channel" onclick="event.stopPropagation(); App.navigate('channel', '${video.channelId}')">${channel?.name || 'Unknown Channel'}</p>
                        <p class="video-card__meta">
                            <span>${Utils.formatViews(video.views)} views</span>
                            <span>${Utils.formatDate(video.uploadDate)}</span>
                        </p>
                    </div>
                </div>
            </div>
        `;
    },

    // Render sidebar video (for recommendations)
    renderSidebarVideo(video) {
        const channel = DataStore.getChannel(video.channelId);
        return `
            <div class="sidebar-video" onclick="App.navigate('watch', '${video.id}')">
                <div class="sidebar-video__thumbnail">
                    <img src="${video.thumbnail}" alt="${Utils.sanitizeHTML(video.title)}" loading="lazy">
                    <span class="sidebar-video__duration">${Utils.formatDuration(video.duration)}</span>
                </div>
                <div class="sidebar-video__info">
                    <h4 class="sidebar-video__title">${Utils.sanitizeHTML(video.title)}</h4>
                    <p class="sidebar-video__channel">${channel?.name || 'Unknown'}</p>
                    <p class="sidebar-video__meta">${Utils.formatViews(video.views)} views • ${Utils.formatDate(video.uploadDate)}</p>
                </div>
            </div>
        `;
    },

    // Render home page
    renderHome(category = 'All') {
        const videos = category === 'All' ? DataStore.getVideos() : DataStore.getVideosByCategory(category);
        const categories = DataStore.getCategories();

        const mainContent = document.querySelector('.main-content');
        mainContent.innerHTML = `
            <div class="category-bar">
                ${categories.map(cat => `
                    <button class="category-pill ${cat === category ? 'active' : ''}" onclick="App.filterByCategory('${cat}')">${cat}</button>
                `).join('')}
            </div>
            <div class="video-grid">
                ${videos.map(v => this.renderVideoCard(v)).join('')}
            </div>
        `;
    },

    // Render watch page
    renderWatch(videoId) {
        const video = VideoPlayer.init(videoId);
        if (!video) return;

        const channel = DataStore.getChannel(video.channelId);
        const comments = DataStore.getComments(videoId);
        const recommendations = DataStore.getVideos().filter(v => v.id !== videoId).slice(0, 10);
        const isSubscribed = DataStore.isSubscribed(video.channelId);
        const likeStatus = DataStore.getVideoLikeStatus(videoId);
        const user = Auth.getCurrentUser();
        const isOwner = user && channel && channel.ownerId === user.id;

        const mainContent = document.querySelector('.main-content');
        mainContent.innerHTML = `
            <div class="video-page">
                <div class="video-page__main">
                    <div class="video-player" id="video-player">
                        <video src="${video.videoUrl}" poster="${video.thumbnail}"></video>
                        <div class="video-player__overlay" onclick="VideoPlayer.togglePlay()">
                            <button class="video-player__play-btn">
                                <span class="material-icons">play_arrow</span>
                            </button>
                        </div>
                        <div class="video-controls">
                            <div class="video-controls__progress">
                                <div class="video-controls__progress-bar" style="width: 0%"></div>
                                <div class="video-controls__progress-handle" style="left: 0%"></div>
                            </div>
                            <div class="video-controls__buttons">
                                <div class="video-controls__left">
                                    <button class="video-controls__btn" data-action="play">
                                        <span class="material-icons">play_arrow</span>
                                    </button>
                                    <div class="video-controls__volume">
                                        <button class="video-controls__btn" data-action="mute">
                                            <span class="material-icons">volume_up</span>
                                        </button>
                                        <div class="video-controls__volume-slider">
                                            <div class="video-controls__volume-level" style="width: 100%"></div>
                                        </div>
                                    </div>
                                    <span class="video-controls__time">0:00 / 0:00</span>
                                </div>
                                <div class="video-controls__right">
                                    <button class="video-controls__btn" data-action="fullscreen">
                                        <span class="material-icons">fullscreen</span>
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div class="video-info">
                        <h1 class="video-info__title">${Utils.sanitizeHTML(video.title)}</h1>
                        <div class="video-info__actions">
                            <div class="video-info__channel">
                                <div class="video-info__channel-avatar" onclick="App.navigate('channel', '${video.channelId}')">
                                    <img src="${channel?.avatar}" alt="${channel?.name}">
                                </div>
                                <div class="video-info__channel-details">
                                    <span class="video-info__channel-name" onclick="App.navigate('channel', '${video.channelId}')">${channel?.name}</span>
                                    <span class="video-info__channel-subs">${Utils.formatSubscribers(channel?.subscribers || 0)}</span>
                                </div>
                                <button class="subscribe-btn ${isSubscribed ? 'subscribed' : ''}" onclick="App.toggleSubscribe('${video.channelId}')">
                                    ${isSubscribed ? 'Subscribed' : 'Subscribe'}
                                </button>
                            </div>
                            <div class="video-info__buttons">
                                <div class="like-dislike-btn">
                                    <button class="like-dislike-btn__like ${likeStatus === 'like' ? 'active' : ''}" onclick="VideoPlayer.likeVideo('${videoId}')">
                                        <span class="material-icons">thumb_up</span>
                                        <span>${Utils.formatViews(video.likes)}</span>
                                    </button>
                                    <div class="like-dislike-btn__divider"></div>
                                    <button class="like-dislike-btn__dislike ${likeStatus === 'dislike' ? 'active' : ''}" onclick="VideoPlayer.dislikeVideo('${videoId}')">
                                        <span class="material-icons">thumb_down</span>
                                    </button>
                                </div>
                                <button class="action-btn" onclick="App.shareVideo('${videoId}')">
                                    <span class="material-icons">share</span>
                                    Share
                                </button>
                                <button class="action-btn" onclick="VideoPlayer.downloadVideo('${videoId}')">
                                    <span class="material-icons">download</span>
                                    Download
                                </button>
                                <button class="action-btn" onclick="App.addToWatchLater('${videoId}')">
                                    <span class="material-icons">watch_later</span>
                                    Save
                                </button>
                                ${isOwner ? `
                                    <button class="action-btn" onclick="App.deleteVideo('${videoId}')" style="color: var(--error)">
                                        <span class="material-icons">delete</span>
                                        Delete
                                    </button>
                                ` : ''}
                            </div>
                        </div>
                    </div>

                    <div class="video-description" onclick="this.classList.toggle('expanded')">
                        <div class="video-description__meta">
                            <span>${Utils.formatViews(video.views)} views</span>
                            <span>${Utils.formatDate(video.uploadDate)}</span>
                        </div>
                        <p class="video-description__text">${Utils.sanitizeHTML(video.description)}</p>
                    </div>

                    <div class="comments-section">
                        <div class="comments-section__header">
                            <span class="comments-section__count">${comments.length} Comments</span>
                        </div>
                        
                        ${user ? `
                            <div class="add-comment" id="add-comment">
                                <div class="add-comment__avatar">
                                    <img src="${user.avatar}" alt="${user.username}">
                                </div>
                                <div class="add-comment__form">
                                    <input type="text" class="add-comment__input" placeholder="Add a comment..." 
                                        onfocus="document.getElementById('add-comment').classList.add('active')"
                                        id="comment-input">
                                    <div class="add-comment__actions">
                                        <button class="btn btn--text" onclick="document.getElementById('add-comment').classList.remove('active'); document.getElementById('comment-input').value = ''">Cancel</button>
                                        <button class="btn btn--secondary" onclick="App.addComment('${videoId}')">Comment</button>
                                    </div>
                                </div>
                            </div>
                        ` : `
                            <p style="color: var(--text-secondary); margin-bottom: var(--space-xl)">
                                <a href="#" onclick="App.showModal('login')" style="color: var(--text-link)">Sign in</a> to add a comment
                            </p>
                        `}

                        <div class="comments-list">
                            ${comments.map(c => this.renderComment(c, user)).join('')}
                        </div>
                    </div>
                </div>

                <div class="video-page__sidebar">
                    ${recommendations.map(v => this.renderSidebarVideo(v)).join('')}
                </div>
            </div>
        `;

        // Setup video player
        setTimeout(() => {
            const playerElement = document.getElementById('video-player');
            if (playerElement) {
                VideoPlayer.setupControls(playerElement);
            }
        }, 100);
    },

    // Render comment
    renderComment(comment, currentUser) {
        const isOwner = currentUser && (comment.userId === currentUser.id || comment.username === currentUser.username);
        return `
            <div class="comment" data-comment-id="${comment.id}">
                <div class="comment__avatar">
                    <img src="${comment.avatar}" alt="${comment.username}">
                </div>
                <div class="comment__body">
                    <div class="comment__header">
                        <span class="comment__author">${Utils.sanitizeHTML(comment.username)}</span>
                        <span class="comment__time">${Utils.formatDate(comment.timestamp)}</span>
                    </div>
                    <p class="comment__text">${Utils.sanitizeHTML(comment.text)}</p>
                    <div class="comment__actions">
                        <button class="comment__action-btn">
                            <span class="material-icons">thumb_up</span>
                            ${comment.likes || 0}
                        </button>
                        <button class="comment__action-btn">
                            <span class="material-icons">thumb_down</span>
                        </button>
                        ${isOwner ? `
                            <button class="comment__action-btn comment__delete-btn" onclick="App.deleteComment('${comment.id}')">
                                <span class="material-icons">delete</span>
                            </button>
                        ` : ''}
                    </div>
                </div>
            </div>
        `;
    },

    // Render channel page
    renderChannel(channelId) {
        const channel = DataStore.getChannel(channelId);
        if (!channel) {
            this.showError('Channel not found');
            return;
        }

        const videos = DataStore.getChannelVideos(channelId);
        const isSubscribed = DataStore.isSubscribed(channelId);
        const user = Auth.getCurrentUser();
        const isOwner = user && channel.ownerId === user.id;

        const mainContent = document.querySelector('.main-content');
        mainContent.innerHTML = `
            <div class="channel-page">
                <div class="channel-banner">
                    <img src="${channel.banner}" alt="Banner">
                </div>
                <div class="channel-header">
                    <div class="channel-header__avatar">
                        <img src="${channel.avatar}" alt="${channel.name}">
                    </div>
                    <div class="channel-header__info">
                        <h1 class="channel-header__name">${Utils.sanitizeHTML(channel.name)}</h1>
                        <p class="channel-header__handle">${channel.handle}</p>
                        <p class="channel-header__stats">
                            <span>${Utils.formatSubscribers(channel.subscribers)}</span>
                            <span>${videos.length} videos</span>
                        </p>
                        <p class="channel-header__description">${Utils.sanitizeHTML(channel.description || 'No description')}</p>
                    </div>
                    <div class="channel-header__actions">
                        ${isOwner ? `
                            <button class="btn btn--secondary" onclick="App.showModal('upload')">
                                <span class="material-icons">upload</span>
                                Upload Video
                            </button>
                        ` : `
                            <button class="subscribe-btn ${isSubscribed ? 'subscribed' : ''}" onclick="App.toggleSubscribe('${channelId}')">
                                ${isSubscribed ? 'Subscribed' : 'Subscribe'}
                            </button>
                        `}
                    </div>
                </div>
                <div class="channel-tabs">
                    <button class="channel-tabs__tab active">Videos</button>
                </div>
                <div class="video-grid">
                    ${videos.length > 0 ? videos.map(v => this.renderVideoCard(v)).join('') : `
                        <div class="empty-state">
                            <span class="empty-state__icon material-icons">video_library</span>
                            <h3 class="empty-state__title">No videos yet</h3>
                            <p class="empty-state__text">This channel hasn't uploaded any videos.</p>
                        </div>
                    `}
                </div>
            </div>
        `;
    },

    // Render search results
    renderSearch(query) {
        const videos = DataStore.searchVideos(query);

        const mainContent = document.querySelector('.main-content');
        mainContent.innerHTML = `
            <div class="search-results">
                <div class="search-results__header">
                    <h2 class="search-results__query">Search results for "${Utils.sanitizeHTML(query)}"</h2>
                </div>
                ${videos.length > 0 ? `
                    <div class="search-results__list">
                        ${videos.map(v => this.renderSearchResult(v)).join('')}
                    </div>
                ` : `
                    <div class="empty-state">
                        <span class="empty-state__icon material-icons">search_off</span>
                        <h3 class="empty-state__title">No results found</h3>
                        <p class="empty-state__text">Try different keywords or check for typos</p>
                    </div>
                `}
            </div>
        `;
    },

    // Render search result
    renderSearchResult(video) {
        const channel = DataStore.getChannel(video.channelId);
        return `
            <div class="search-result" onclick="App.navigate('watch', '${video.id}')">
                <div class="search-result__thumbnail">
                    <img src="${video.thumbnail}" alt="${Utils.sanitizeHTML(video.title)}">
                    <span class="video-card__duration">${Utils.formatDuration(video.duration)}</span>
                </div>
                <div class="search-result__info">
                    <h3 class="search-result__title">${Utils.sanitizeHTML(video.title)}</h3>
                    <p class="search-result__meta">${Utils.formatViews(video.views)} views • ${Utils.formatDate(video.uploadDate)}</p>
                    <div class="search-result__channel">
                        <div class="search-result__channel-avatar">
                            <img src="${channel?.avatar}" alt="${channel?.name}">
                        </div>
                        <span class="search-result__channel-name">${channel?.name}</span>
                    </div>
                    <p class="search-result__description">${Utils.truncate(video.description, 150)}</p>
                </div>
            </div>
        `;
    },

    // Render history page
    renderHistory() {
        const history = DataStore.getHistory();
        const videos = history.map(h => DataStore.getVideo(h.videoId)).filter(Boolean);

        const mainContent = document.querySelector('.main-content');
        mainContent.innerHTML = `
            <div class="page-header">
                <h1 class="page-title">Watch History</h1>
                ${history.length > 0 ? `
                    <button class="btn btn--text" onclick="App.clearHistory()">Clear all watch history</button>
                ` : ''}
            </div>
            ${videos.length > 0 ? `
                <div class="video-grid">
                    ${videos.map(v => this.renderVideoCard(v)).join('')}
                </div>
            ` : `
                <div class="empty-state">
                    <span class="empty-state__icon material-icons">history</span>
                    <h3 class="empty-state__title">No watch history</h3>
                    <p class="empty-state__text">Videos you watch will appear here</p>
                </div>
            `}
        `;
    },

    // Render watch later page
    renderWatchLater() {
        const watchLater = DataStore.getWatchLater();
        const videos = watchLater.map(id => DataStore.getVideo(id)).filter(Boolean);

        const mainContent = document.querySelector('.main-content');
        mainContent.innerHTML = `
            <h1 class="page-title">Watch Later</h1>
            ${videos.length > 0 ? `
                <div class="video-grid">
                    ${videos.map(v => this.renderVideoCard(v)).join('')}
                </div>
            ` : `
                <div class="empty-state">
                    <span class="empty-state__icon material-icons">watch_later</span>
                    <h3 class="empty-state__title">No videos saved</h3>
                    <p class="empty-state__text">Save videos to watch later</p>
                </div>
            `}
        `;
    },

    // Render liked videos page
    renderLikedVideos() {
        const liked = DataStore.getLikedVideos();
        const videoIds = Object.keys(liked).filter(id => liked[id] === 'like');
        const videos = videoIds.map(id => DataStore.getVideo(id)).filter(Boolean);

        const mainContent = document.querySelector('.main-content');
        mainContent.innerHTML = `
            <h1 class="page-title">Liked Videos</h1>
            ${videos.length > 0 ? `
                <div class="video-grid">
                    ${videos.map(v => this.renderVideoCard(v)).join('')}
                </div>
            ` : `
                <div class="empty-state">
                    <span class="empty-state__icon material-icons">thumb_up</span>
                    <h3 class="empty-state__title">No liked videos</h3>
                    <p class="empty-state__text">Videos you like will appear here</p>
                </div>
            `}
        `;
    },

    // Render subscriptions page
    renderSubscriptions() {
        const subs = DataStore.getSubscriptions();
        const channels = subs.map(id => DataStore.getChannel(id)).filter(Boolean);
        let allVideos = [];
        channels.forEach(ch => {
            const videos = DataStore.getChannelVideos(ch.id);
            allVideos = allVideos.concat(videos);
        });
        allVideos.sort((a, b) => new Date(b.uploadDate) - new Date(a.uploadDate));

        const mainContent = document.querySelector('.main-content');
        mainContent.innerHTML = `
            <h1 class="page-title">Subscriptions</h1>
            ${allVideos.length > 0 ? `
                <div class="video-grid">
                    ${allVideos.map(v => this.renderVideoCard(v)).join('')}
                </div>
            ` : `
                <div class="empty-state">
                    <span class="empty-state__icon material-icons">subscriptions</span>
                    <h3 class="empty-state__title">No subscriptions</h3>
                    <p class="empty-state__text">Channels you subscribe to will show here</p>
                </div>
            `}
        `;
    },

    // Render downloads page
    renderDownloads() {
        const downloads = DataStore.getDownloads();
        const videos = downloads.map(id => DataStore.getVideo(id)).filter(Boolean);

        const mainContent = document.querySelector('.main-content');
        mainContent.innerHTML = `
            <h1 class="page-title">Downloads</h1>
            ${videos.length > 0 ? `
                <div class="video-grid">
                    ${videos.map(v => this.renderVideoCard(v)).join('')}
                </div>
            ` : `
                <div class="empty-state">
                    <span class="empty-state__icon material-icons">download</span>
                    <h3 class="empty-state__title">No downloads</h3>
                    <p class="empty-state__text">Downloaded videos will appear here</p>
                </div>
            `}
        `;
    },

    // Update header based on auth state
    updateHeader() {
        const user = Auth.getCurrentUser();
        const userSection = document.querySelector('.header__user-section');

        if (userSection) {
            if (user) {
                userSection.innerHTML = `
                    <button class="header__icon-btn" onclick="App.showModal('upload')">
                        <span class="material-icons">video_call</span>
                    </button>
                    <button class="header__icon-btn">
                        <span class="material-icons">notifications</span>
                    </button>
                    <button class="header__user-btn" onclick="App.toggleUserMenu()">
                        <img src="${user.avatar}" alt="${user.username}">
                    </button>
                    <div class="user-menu" id="user-menu">
                        <div class="user-menu__header">
                            <img class="user-menu__avatar" src="${user.avatar}" alt="${user.username}">
                            <div class="user-menu__info">
                                <div class="user-menu__name">${user.username}</div>
                                <div class="user-menu__email">${user.email}</div>
                                <a class="user-menu__channel-link" href="#" onclick="App.navigate('channel', '${user.channelId}')">View your channel</a>
                            </div>
                        </div>
                        <div class="user-menu__divider"></div>
                        <div class="user-menu__item" onclick="App.navigate('channel', '${user.channelId}')">
                            <span class="material-icons">account_circle</span>
                            Your channel
                        </div>
                        <div class="user-menu__item" onclick="App.logout()">
                            <span class="material-icons">logout</span>
                            Sign out
                        </div>
                    </div>
                `;
            } else {
                userSection.innerHTML = `
                    <button class="header__signin-btn" onclick="App.showModal('login')">
                        <span class="material-icons">account_circle</span>
                        Sign in
                    </button>
                `;
            }
        }
    },

    // Update sidebar subscriptions
    updateSidebarSubscriptions() {
        const subs = DataStore.getSubscriptions();
        const subsContainer = document.querySelector('.sidebar__subscriptions');

        if (subsContainer && subs.length > 0) {
            const channels = subs.map(id => DataStore.getChannel(id)).filter(Boolean);
            subsContainer.innerHTML = channels.map(ch => `
                <div class="sidebar__subscription" onclick="App.navigate('channel', '${ch.id}')">
                    <img class="sidebar__subscription-avatar" src="${ch.avatar}" alt="${ch.name}">
                    <span class="sidebar__subscription-name">${ch.name}</span>
                </div>
            `).join('');
            subsContainer.parentElement.classList.remove('hidden');
        } else if (subsContainer) {
            subsContainer.parentElement.classList.add('hidden');
        }
    }
};

// Export
window.UI = UI;
