// YouTube Clone - Main Application

const App = {
    currentPage: 'home',
    currentVideoId: null,
    currentChannelId: null,
    currentCategory: 'All',
    sidebarOpen: true,

    // Initialize application
    init() {
        // Initialize data
        DataStore.init();

        // Setup event listeners
        this.setupEventListeners();

        // Update UI based on auth state
        UI.updateHeader();
        UI.updateSidebarSubscriptions();

        // Handle initial route
        this.handleRoute();

        // Listen for browser navigation
        window.addEventListener('popstate', () => this.handleRoute());
    },

    // Setup global event listeners
    setupEventListeners() {
        // Search form
        const searchForm = document.querySelector('.search-form');
        if (searchForm) {
            searchForm.addEventListener('submit', (e) => {
                e.preventDefault();
                const input = searchForm.querySelector('.search-form__input');
                if (input && input.value.trim()) {
                    this.navigate('search', input.value.trim());
                }
            });
        }

        // Mobile search
        const mobileSearchBtn = document.querySelector('.header__search-btn');
        if (mobileSearchBtn) {
            mobileSearchBtn.addEventListener('click', () => {
                document.querySelector('.mobile-search')?.classList.add('show');
            });
        }

        const mobileSearchBack = document.querySelector('.mobile-search__back');
        if (mobileSearchBack) {
            mobileSearchBack.addEventListener('click', () => {
                document.querySelector('.mobile-search')?.classList.remove('show');
            });
        }

        const mobileSearchForm = document.querySelector('.mobile-search__form');
        if (mobileSearchForm) {
            mobileSearchForm.addEventListener('submit', (e) => {
                e.preventDefault();
                const input = mobileSearchForm.querySelector('.mobile-search__input');
                if (input && input.value.trim()) {
                    this.navigate('search', input.value.trim());
                    document.querySelector('.mobile-search')?.classList.remove('show');
                }
            });
        }

        // Sidebar toggle
        const menuBtn = document.querySelector('.header__menu-btn');
        if (menuBtn) {
            menuBtn.addEventListener('click', () => this.toggleSidebar());
        }

        // Close sidebar overlay on mobile
        const sidebarOverlay = document.querySelector('.sidebar-overlay');
        if (sidebarOverlay) {
            sidebarOverlay.addEventListener('click', () => this.toggleSidebar());
        }

        // Modal close on backdrop click
        document.addEventListener('click', (e) => {
            if (e.target.classList.contains('modal-overlay')) {
                this.hideModal();
            }
        });

        // Close user menu when clicking outside
        document.addEventListener('click', (e) => {
            const userMenu = document.getElementById('user-menu');
            const userBtn = document.querySelector('.header__user-btn');
            if (userMenu && !userMenu.contains(e.target) && !userBtn?.contains(e.target)) {
                userMenu.classList.remove('show');
            }
        });

        // Keyboard shortcuts
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                this.hideModal();
            }
        });
    },

    // Handle URL routing
    handleRoute() {
        const params = Utils.getUrlParams();
        const page = params.page || 'home';

        switch (page) {
            case 'watch':
                if (params.v) {
                    this.currentVideoId = params.v;
                    UI.renderWatch(params.v);
                } else {
                    this.navigate('home');
                }
                break;
            case 'channel':
                if (params.c) {
                    this.currentChannelId = params.c;
                    UI.renderChannel(params.c);
                } else {
                    this.navigate('home');
                }
                break;
            case 'search':
                if (params.q) {
                    UI.renderSearch(params.q);
                } else {
                    this.navigate('home');
                }
                break;
            case 'history':
                UI.renderHistory();
                break;
            case 'watchlater':
                UI.renderWatchLater();
                break;
            case 'liked':
                UI.renderLikedVideos();
                break;
            case 'subscriptions':
                UI.renderSubscriptions();
                break;
            case 'downloads':
                UI.renderDownloads();
                break;
            case 'home':
            default:
                UI.renderHome(this.currentCategory);
                break;
        }

        this.currentPage = page;
        this.updateActiveNav();
    },

    // Navigate to a page
    navigate(page, param = null) {
        let url = `?page=${page}`;

        switch (page) {
            case 'watch':
                url += `&v=${param}`;
                break;
            case 'channel':
                url += `&c=${param}`;
                break;
            case 'search':
                url += `&q=${encodeURIComponent(param)}`;
                break;
        }

        window.history.pushState({}, '', url);
        this.handleRoute();

        // Scroll to top
        window.scrollTo(0, 0);
    },

    // Filter videos by category
    filterByCategory(category) {
        this.currentCategory = category;
        UI.renderHome(category);
    },

    // Toggle sidebar
    toggleSidebar() {
        const sidebar = document.querySelector('.sidebar');
        const mainContent = document.querySelector('.main-content');
        const sidebarOverlay = document.querySelector('.sidebar-overlay');

        if (window.innerWidth <= 768) {
            // Mobile: toggle open class
            sidebar?.classList.toggle('open');
            sidebarOverlay?.classList.toggle('show');
        } else {
            // Desktop: toggle collapsed class
            sidebar?.classList.toggle('collapsed');
            mainContent?.classList.toggle('sidebar-collapsed');
            this.sidebarOpen = !this.sidebarOpen;
        }
    },

    // Update active navigation item
    updateActiveNav() {
        const navItems = document.querySelectorAll('.sidebar__item');
        navItems.forEach(item => {
            const itemPage = item.dataset.page;
            item.classList.toggle('active', itemPage === this.currentPage);
        });
    },

    // Toggle user menu
    toggleUserMenu() {
        const userMenu = document.getElementById('user-menu');
        userMenu?.classList.toggle('show');
    },

    // Show modal
    showModal(type) {
        const modalOverlay = document.getElementById('modal-overlay');
        const modalContent = document.getElementById('modal-content');

        if (!modalOverlay || !modalContent) return;

        let content = '';

        switch (type) {
            case 'login':
                content = this.getLoginModalContent();
                break;
            case 'signup':
                content = this.getSignupModalContent();
                break;
            case 'upload':
                if (!Auth.isLoggedIn()) {
                    UI.showNotification('Please sign in to upload videos', 'info');
                    this.showModal('login');
                    return;
                }
                content = this.getUploadModalContent();
                break;
        }

        modalContent.innerHTML = content;
        modalOverlay.classList.add('show');
    },

    // Hide modal
    hideModal() {
        const modalOverlay = document.getElementById('modal-overlay');
        modalOverlay?.classList.remove('show');
    },

    // Login modal content
    getLoginModalContent() {
        return `
            <div class="modal">
                <div class="modal__header">
                    <h2 class="modal__title">Sign in</h2>
                    <button class="modal__close" onclick="App.hideModal()">
                        <span class="material-icons">close</span>
                    </button>
                </div>
                <div class="modal__body">
                    <form id="login-form" onsubmit="App.handleLogin(event)">
                        <div class="form-group">
                            <label class="form-label">Email</label>
                            <input type="email" class="form-input" name="email" required placeholder="Enter your email">
                        </div>
                        <div class="form-group">
                            <label class="form-label">Password</label>
                            <input type="password" class="form-input" name="password" required placeholder="Enter your password">
                        </div>
                        <div id="login-error" class="form-error" style="display: none"></div>
                        <button type="submit" class="btn btn--primary" style="width: 100%; margin-top: var(--space-md)">Sign in</button>
                    </form>
                    <p style="text-align: center; margin-top: var(--space-lg); color: var(--text-secondary)">
                        Don't have an account? 
                        <a href="#" onclick="App.showModal('signup')" style="color: var(--text-link)">Sign up</a>
                    </p>
                </div>
            </div>
        `;
    },

    // Signup modal content
    getSignupModalContent() {
        return `
            <div class="modal">
                <div class="modal__header">
                    <h2 class="modal__title">Create account</h2>
                    <button class="modal__close" onclick="App.hideModal()">
                        <span class="material-icons">close</span>
                    </button>
                </div>
                <div class="modal__body">
                    <form id="signup-form" onsubmit="App.handleSignup(event)">
                        <div class="form-group">
                            <label class="form-label">Username</label>
                            <input type="text" class="form-input" name="username" required placeholder="Choose a username" minlength="3" maxlength="30">
                        </div>
                        <div class="form-group">
                            <label class="form-label">Email</label>
                            <input type="email" class="form-input" name="email" required placeholder="Enter your email">
                        </div>
                        <div class="form-group">
                            <label class="form-label">Password</label>
                            <input type="password" class="form-input" name="password" required placeholder="Create a password" minlength="6">
                        </div>
                        <div id="signup-error" class="form-error" style="display: none"></div>
                        <button type="submit" class="btn btn--primary" style="width: 100%; margin-top: var(--space-md)">Create account</button>
                    </form>
                    <p style="text-align: center; margin-top: var(--space-lg); color: var(--text-secondary)">
                        Already have an account? 
                        <a href="#" onclick="App.showModal('login')" style="color: var(--text-link)">Sign in</a>
                    </p>
                </div>
            </div>
        `;
    },

    // Upload modal content
    getUploadModalContent() {
        return `
            <div class="modal modal--large">
                <div class="modal__header">
                    <h2 class="modal__title">Upload video</h2>
                    <button class="modal__close" onclick="App.hideModal()">
                        <span class="material-icons">close</span>
                    </button>
                </div>
                <div class="modal__body">
                    <form id="upload-form" onsubmit="App.handleUpload(event)">
                        <div class="form-group">
                            <label class="form-label">Video Title</label>
                            <input type="text" class="form-input" name="title" required placeholder="Enter video title">
                        </div>
                        <div class="form-group">
                            <label class="form-label">Description</label>
                            <textarea class="form-input form-textarea" name="description" placeholder="Tell viewers about your video"></textarea>
                        </div>
                        <div class="form-group">
                            <label class="form-label">Thumbnail URL</label>
                            <input type="url" class="form-input" name="thumbnail" placeholder="https://example.com/thumbnail.jpg" value="https://picsum.photos/seed/${Date.now()}/640/360">
                        </div>
                        <div class="form-group">
                            <label class="form-label">Video URL</label>
                            <input type="url" class="form-input" name="videoUrl" placeholder="https://example.com/video.mp4" value="https://www.w3schools.com/html/mov_bbb.mp4">
                        </div>
                        <div class="form-group">
                            <label class="form-label">Category</label>
                            <select class="form-input" name="category">
                                <option value="Technology">Technology</option>
                                <option value="Gaming">Gaming</option>
                                <option value="Music">Music</option>
                                <option value="Food">Food</option>
                                <option value="Travel">Travel</option>
                                <option value="Science">Science</option>
                                <option value="Art">Art</option>
                                <option value="Fitness">Fitness</option>
                                <option value="Other">Other</option>
                            </select>
                        </div>
                        <button type="submit" class="btn btn--primary" style="width: 100%">Upload Video</button>
                    </form>
                </div>
            </div>
        `;
    },

    // Handle login form submission
    handleLogin(event) {
        event.preventDefault();
        const form = event.target;
        const email = form.email.value;
        const password = form.password.value;

        const result = Auth.login(email, password);

        if (result.success) {
            this.hideModal();
            UI.updateHeader();
            UI.updateSidebarSubscriptions();
            UI.showNotification('Welcome back!', 'success');
            this.handleRoute(); // Refresh current page
        } else {
            const errorEl = document.getElementById('login-error');
            if (errorEl) {
                errorEl.textContent = result.error;
                errorEl.style.display = 'block';
            }
        }
    },

    // Handle signup form submission
    handleSignup(event) {
        event.preventDefault();
        const form = event.target;
        const username = form.username.value;
        const email = form.email.value;
        const password = form.password.value;

        const result = Auth.signup(email, password, username);

        if (result.success) {
            this.hideModal();
            UI.updateHeader();
            UI.updateSidebarSubscriptions();
            UI.showNotification('Account created! Welcome to YouTube Clone!', 'success');
            this.handleRoute();
        } else {
            const errorEl = document.getElementById('signup-error');
            if (errorEl) {
                errorEl.textContent = result.error;
                errorEl.style.display = 'block';
            }
        }
    },

    // Handle video upload
    handleUpload(event) {
        event.preventDefault();
        const form = event.target;
        const user = Auth.getCurrentUser();

        if (!user) {
            UI.showNotification('Please sign in to upload', 'error');
            return;
        }

        const video = {
            id: 'v_' + Utils.generateId(),
            title: form.title.value,
            description: form.description.value || '',
            thumbnail: form.thumbnail.value || `https://picsum.photos/seed/${Date.now()}/640/360`,
            videoUrl: form.videoUrl.value || 'https://www.w3schools.com/html/mov_bbb.mp4',
            category: form.category.value,
            channelId: user.channelId,
            duration: Utils.randomNumber(120, 1800),
            views: 0,
            likes: 0,
            dislikes: 0,
            uploadDate: new Date().toISOString()
        };

        DataStore.addVideo(video);
        this.hideModal();
        UI.showNotification('Video uploaded successfully!', 'success');
        this.navigate('channel', user.channelId);
    },

    // Logout
    logout() {
        Auth.logout();
        UI.updateHeader();
        UI.showNotification('Signed out', 'info');
        this.navigate('home');
    },

    // Toggle subscribe
    toggleSubscribe(channelId) {
        if (!Auth.isLoggedIn()) {
            UI.showNotification('Please sign in to subscribe', 'info');
            this.showModal('login');
            return;
        }

        const user = Auth.getCurrentUser();
        const channel = DataStore.getChannel(channelId);

        // Can't subscribe to your own channel
        if (channel && channel.ownerId === user.id) {
            UI.showNotification('You can\'t subscribe to your own channel', 'info');
            return;
        }

        if (DataStore.isSubscribed(channelId)) {
            DataStore.unsubscribe(channelId);
            UI.showNotification('Unsubscribed', 'info');
        } else {
            DataStore.subscribe(channelId);
            UI.showNotification('Subscribed!', 'success');
        }

        UI.updateSidebarSubscriptions();
        this.handleRoute(); // Refresh current page to update UI
    },

    // Add comment
    addComment(videoId) {
        const input = document.getElementById('comment-input');
        if (!input || !input.value.trim()) return;

        const user = Auth.getCurrentUser();
        if (!user) {
            UI.showNotification('Please sign in to comment', 'info');
            return;
        }

        const comment = {
            id: 'c_' + Utils.generateId(),
            videoId: videoId,
            userId: user.id,
            username: user.username,
            avatar: user.avatar,
            text: input.value.trim(),
            likes: 0,
            timestamp: new Date().toISOString()
        };

        DataStore.addComment(comment);
        input.value = '';
        document.getElementById('add-comment')?.classList.remove('active');

        // Re-render comments
        const commentsList = document.querySelector('.comments-list');
        if (commentsList) {
            commentsList.innerHTML = UI.renderComment(comment, user) + commentsList.innerHTML;
        }

        // Update comment count
        const countEl = document.querySelector('.comments-section__count');
        if (countEl) {
            const count = DataStore.getComments(videoId).length;
            countEl.textContent = `${count} Comments`;
        }

        UI.showNotification('Comment added', 'success');
    },

    // Delete comment
    deleteComment(commentId) {
        DataStore.deleteComment(commentId);

        const commentEl = document.querySelector(`[data-comment-id="${commentId}"]`);
        if (commentEl) {
            commentEl.remove();
        }

        UI.showNotification('Comment deleted', 'info');
    },

    // Delete video
    deleteVideo(videoId) {
        if (!confirm('Are you sure you want to delete this video?')) return;

        const user = Auth.getCurrentUser();
        const video = DataStore.getVideo(videoId);
        const channel = DataStore.getChannel(video?.channelId);

        if (!user || !channel || channel.ownerId !== user.id) {
            UI.showNotification('You can only delete your own videos', 'error');
            return;
        }

        DataStore.deleteVideo(videoId);
        UI.showNotification('Video deleted', 'info');
        this.navigate('channel', user.channelId);
    },

    // Add to watch later
    addToWatchLater(videoId) {
        if (!Auth.isLoggedIn()) {
            UI.showNotification('Please sign in to save videos', 'info');
            this.showModal('login');
            return;
        }

        if (DataStore.isInWatchLater(videoId)) {
            DataStore.removeFromWatchLater(videoId);
            UI.showNotification('Removed from Watch Later', 'info');
        } else {
            DataStore.addToWatchLater(videoId);
            UI.showNotification('Saved to Watch Later', 'success');
        }
    },

    // Share video
    shareVideo(videoId) {
        const url = window.location.origin + window.location.pathname + `?page=watch&v=${videoId}`;

        if (navigator.share) {
            navigator.share({
                title: DataStore.getVideo(videoId)?.title || 'Check out this video',
                url: url
            });
        } else if (navigator.clipboard) {
            navigator.clipboard.writeText(url);
            UI.showNotification('Link copied to clipboard', 'success');
        } else {
            UI.showNotification('Sharing not supported', 'error');
        }
    },

    // Clear history
    clearHistory() {
        if (!confirm('Clear all watch history?')) return;
        DataStore.clearHistory();
        UI.renderHistory();
        UI.showNotification('Watch history cleared', 'info');
    }
};

// Initialize app when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    App.init();
});

// Export
window.App = App;
