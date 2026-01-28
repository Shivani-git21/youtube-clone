// YouTube Clone - Sample Data & Storage

const DataStore = {
    // Storage keys
    KEYS: {
        USERS: 'yt_users',
        CURRENT_USER: 'yt_current_user',
        VIDEOS: 'yt_videos',
        CHANNELS: 'yt_channels',
        COMMENTS: 'yt_comments',
        HISTORY: 'yt_history',
        WATCH_LATER: 'yt_watch_later',
        LIKED_VIDEOS: 'yt_liked_videos',
        SUBSCRIPTIONS: 'yt_subscriptions',
        DOWNLOADS: 'yt_downloads'
    },

    // Initialize with sample data if empty
    init() {
        if (!localStorage.getItem(this.KEYS.VIDEOS)) {
            this.seedData();
        }
    },

    // Seed sample data
    seedData() {
        // Sample channels
        const channels = [
            { id: 'ch1', name: 'TechVision', handle: '@techvision', avatar: 'https://picsum.photos/seed/ch1/100', banner: 'https://picsum.photos/seed/ch1b/1200/200', subscribers: 2450000, description: 'Tech reviews, tutorials, and the latest in technology.' },
            { id: 'ch2', name: 'GameZone', handle: '@gamezone', avatar: 'https://picsum.photos/seed/ch2/100', banner: 'https://picsum.photos/seed/ch2b/1200/200', subscribers: 890000, description: 'Gaming news, reviews, and gameplay videos.' },
            { id: 'ch3', name: 'CookingMaster', handle: '@cookingmaster', avatar: 'https://picsum.photos/seed/ch3/100', banner: 'https://picsum.photos/seed/ch3b/1200/200', subscribers: 1200000, description: 'Delicious recipes from around the world.' },
            { id: 'ch4', name: 'FitLife', handle: '@fitlife', avatar: 'https://picsum.photos/seed/ch4/100', banner: 'https://picsum.photos/seed/ch4b/1200/200', subscribers: 560000, description: 'Fitness tips, workouts, and healthy living.' },
            { id: 'ch5', name: 'MusicVibes', handle: '@musicvibes', avatar: 'https://picsum.photos/seed/ch5/100', banner: 'https://picsum.photos/seed/ch5b/1200/200', subscribers: 3100000, description: 'Music covers, originals, and behind the scenes.' },
            { id: 'ch6', name: 'TravelDiaries', handle: '@traveldiaries', avatar: 'https://picsum.photos/seed/ch6/100', banner: 'https://picsum.photos/seed/ch6b/1200/200', subscribers: 780000, description: 'Exploring the world one destination at a time.' },
            { id: 'ch7', name: 'ScienceHub', handle: '@sciencehub', avatar: 'https://picsum.photos/seed/ch7/100', banner: 'https://picsum.photos/seed/ch7b/1200/200', subscribers: 1500000, description: 'Making science accessible and fun for everyone.' },
            { id: 'ch8', name: 'ArtStudio', handle: '@artstudio', avatar: 'https://picsum.photos/seed/ch8/100', banner: 'https://picsum.photos/seed/ch8b/1200/200', subscribers: 420000, description: 'Digital art tutorials and creative inspiration.' }
        ];

        // Sample videos
        const videos = [
            { id: 'v1', title: 'The Future of AI: What to Expect in 2025', channelId: 'ch1', thumbnail: 'https://picsum.photos/seed/v1/640/360', duration: 845, views: 1250000, likes: 45000, dislikes: 890, uploadDate: '2024-01-15T10:30:00Z', description: 'In this video, we explore the cutting-edge developments in AI and what they mean for our future. From autonomous vehicles to advanced language models, the world of artificial intelligence is evolving rapidly.\n\nTopics covered:\n- Machine Learning advances\n- Natural Language Processing\n- Computer Vision\n- Ethical considerations\n\nDon\'t forget to like and subscribe!', category: 'Technology', videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4' },
            { id: 'v2', title: 'Building a Gaming PC in 2024 - Ultimate Guide', channelId: 'ch1', thumbnail: 'https://picsum.photos/seed/v2/640/360', duration: 1523, views: 890000, likes: 32000, dislikes: 450, uploadDate: '2024-01-10T14:00:00Z', description: 'Complete guide to building your own gaming PC with the latest components.', category: 'Technology', videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4' },
            { id: 'v3', title: 'Top 10 Games You MUST Play This Year', channelId: 'ch2', thumbnail: 'https://picsum.photos/seed/v3/640/360', duration: 1245, views: 2100000, likes: 89000, dislikes: 2100, uploadDate: '2024-01-20T08:00:00Z', description: 'Our picks for the best games of the year so far!', category: 'Gaming', videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4' },
            { id: 'v4', title: 'Elden Ring DLC First Impressions', channelId: 'ch2', thumbnail: 'https://picsum.photos/seed/v4/640/360', duration: 2156, views: 560000, likes: 28000, dislikes: 340, uploadDate: '2024-01-18T16:30:00Z', description: 'My first impressions of the new Elden Ring expansion.', category: 'Gaming', videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4' },
            { id: 'v5', title: 'Perfect Homemade Pizza Recipe', channelId: 'ch3', thumbnail: 'https://picsum.photos/seed/v5/640/360', duration: 678, views: 3400000, likes: 156000, dislikes: 1200, uploadDate: '2024-01-05T12:00:00Z', description: 'Learn how to make restaurant-quality pizza at home!', category: 'Food', videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4' },
            { id: 'v6', title: '30-Minute Full Body Workout', channelId: 'ch4', thumbnail: 'https://picsum.photos/seed/v6/640/360', duration: 1834, views: 780000, likes: 42000, dislikes: 280, uploadDate: '2024-01-12T06:00:00Z', description: 'A complete workout you can do at home with no equipment.', category: 'Fitness', videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4' },
            { id: 'v7', title: 'Acoustic Cover: Popular Songs Mashup', channelId: 'ch5', thumbnail: 'https://picsum.photos/seed/v7/640/360', duration: 456, views: 4500000, likes: 230000, dislikes: 3400, uploadDate: '2024-01-08T20:00:00Z', description: 'Acoustic covers of this year\'s biggest hits!', category: 'Music', videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4' },
            { id: 'v8', title: 'Exploring Japan: Tokyo to Kyoto', channelId: 'ch6', thumbnail: 'https://picsum.photos/seed/v8/640/360', duration: 1567, views: 1200000, likes: 67000, dislikes: 890, uploadDate: '2024-01-14T09:00:00Z', description: 'Join me on an incredible journey through Japan!', category: 'Travel', videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4' },
            { id: 'v9', title: 'How Black Holes Actually Work', channelId: 'ch7', thumbnail: 'https://picsum.photos/seed/v9/640/360', duration: 923, views: 2800000, likes: 145000, dislikes: 1100, uploadDate: '2024-01-16T11:00:00Z', description: 'Understanding the mysteries of black holes.', category: 'Science', videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4' },
            { id: 'v10', title: 'Digital Art Tutorial for Beginners', channelId: 'ch8', thumbnail: 'https://picsum.photos/seed/v10/640/360', duration: 1234, views: 450000, likes: 28000, dislikes: 190, uploadDate: '2024-01-19T15:00:00Z', description: 'Start your digital art journey with this beginner-friendly tutorial.', category: 'Art', videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4' },
            { id: 'v11', title: 'iPhone 16 Pro Max Review', channelId: 'ch1', thumbnail: 'https://picsum.photos/seed/v11/640/360', duration: 1089, views: 5600000, likes: 234000, dislikes: 4500, uploadDate: '2024-01-22T10:00:00Z', description: 'Complete review of Apple\'s latest flagship phone.', category: 'Technology', videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4' },
            { id: 'v12', title: 'Easy Pasta Recipes for Busy Weeknights', channelId: 'ch3', thumbnail: 'https://picsum.photos/seed/v12/640/360', duration: 534, views: 980000, likes: 52000, dislikes: 340, uploadDate: '2024-01-21T18:00:00Z', description: 'Quick and delicious pasta dishes for any night of the week.', category: 'Food', videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4' }
        ];

        // Sample comments
        const comments = [
            { id: 'c1', videoId: 'v1', userId: null, username: 'TechEnthusiast', avatar: 'https://picsum.photos/seed/u1/100', text: 'This is an amazing breakdown of AI developments! Can\'t wait to see what 2025 brings.', likes: 234, timestamp: '2024-01-15T12:00:00Z' },
            { id: 'c2', videoId: 'v1', userId: null, username: 'FutureThinker', avatar: 'https://picsum.photos/seed/u2/100', text: 'The part about ethical AI was really thought-provoking. Great content!', likes: 156, timestamp: '2024-01-15T14:30:00Z' },
            { id: 'c3', videoId: 'v1', userId: null, username: 'CodeMaster', avatar: 'https://picsum.photos/seed/u3/100', text: 'As a developer, I find these predictions very realistic. Subscribed!', likes: 89, timestamp: '2024-01-16T09:00:00Z' },
            { id: 'c4', videoId: 'v5', userId: null, username: 'FoodLover', avatar: 'https://picsum.photos/seed/u4/100', text: 'Made this last night and my family loved it! The dough was perfect.', likes: 567, timestamp: '2024-01-06T20:00:00Z' },
            { id: 'c5', videoId: 'v5', userId: null, username: 'HomeCook', avatar: 'https://picsum.photos/seed/u5/100', text: 'Best pizza recipe on YouTube! Clear instructions and amazing results.', likes: 423, timestamp: '2024-01-07T11:00:00Z' }
        ];

        // Save to localStorage
        localStorage.setItem(this.KEYS.CHANNELS, JSON.stringify(channels));
        localStorage.setItem(this.KEYS.VIDEOS, JSON.stringify(videos));
        localStorage.setItem(this.KEYS.COMMENTS, JSON.stringify(comments));
        localStorage.setItem(this.KEYS.USERS, JSON.stringify([]));
        localStorage.setItem(this.KEYS.HISTORY, JSON.stringify([]));
        localStorage.setItem(this.KEYS.WATCH_LATER, JSON.stringify([]));
        localStorage.setItem(this.KEYS.LIKED_VIDEOS, JSON.stringify({}));
        localStorage.setItem(this.KEYS.SUBSCRIPTIONS, JSON.stringify([]));
        localStorage.setItem(this.KEYS.DOWNLOADS, JSON.stringify([]));
    },

    // Generic get/set methods
    get(key) {
        const data = localStorage.getItem(key);
        return data ? JSON.parse(data) : null;
    },

    set(key, data) {
        localStorage.setItem(key, JSON.stringify(data));
    },

    // Video methods
    getVideos() {
        return this.get(this.KEYS.VIDEOS) || [];
    },

    getVideo(id) {
        const videos = this.getVideos();
        return videos.find(v => v.id === id);
    },

    addVideo(video) {
        const videos = this.getVideos();
        videos.unshift(video);
        this.set(this.KEYS.VIDEOS, videos);
        return video;
    },

    updateVideo(id, updates) {
        const videos = this.getVideos();
        const index = videos.findIndex(v => v.id === id);
        if (index !== -1) {
            videos[index] = { ...videos[index], ...updates };
            this.set(this.KEYS.VIDEOS, videos);
            return videos[index];
        }
        return null;
    },

    deleteVideo(id) {
        const videos = this.getVideos();
        const filtered = videos.filter(v => v.id !== id);
        this.set(this.KEYS.VIDEOS, filtered);
    },

    // Channel methods
    getChannels() {
        return this.get(this.KEYS.CHANNELS) || [];
    },

    getChannel(id) {
        const channels = this.getChannels();
        return channels.find(c => c.id === id);
    },

    updateChannel(id, updates) {
        const channels = this.getChannels();
        const index = channels.findIndex(c => c.id === id);
        if (index !== -1) {
            channels[index] = { ...channels[index], ...updates };
            this.set(this.KEYS.CHANNELS, channels);
            return channels[index];
        }
        return null;
    },

    getChannelVideos(channelId) {
        const videos = this.getVideos();
        return videos.filter(v => v.channelId === channelId);
    },

    // Comment methods
    getComments(videoId) {
        const comments = this.get(this.KEYS.COMMENTS) || [];
        return comments.filter(c => c.videoId === videoId);
    },

    addComment(comment) {
        const comments = this.get(this.KEYS.COMMENTS) || [];
        comments.unshift(comment);
        this.set(this.KEYS.COMMENTS, comments);
        return comment;
    },

    deleteComment(id) {
        const comments = this.get(this.KEYS.COMMENTS) || [];
        const filtered = comments.filter(c => c.id !== id);
        this.set(this.KEYS.COMMENTS, filtered);
    },

    // History methods
    getHistory() {
        return this.get(this.KEYS.HISTORY) || [];
    },

    addToHistory(videoId) {
        const history = this.getHistory();
        const filtered = history.filter(h => h.videoId !== videoId);
        filtered.unshift({ videoId, timestamp: new Date().toISOString() });
        this.set(this.KEYS.HISTORY, filtered.slice(0, 100));
    },

    clearHistory() {
        this.set(this.KEYS.HISTORY, []);
    },

    // Watch Later methods
    getWatchLater() {
        return this.get(this.KEYS.WATCH_LATER) || [];
    },

    addToWatchLater(videoId) {
        const watchLater = this.getWatchLater();
        if (!watchLater.includes(videoId)) {
            watchLater.push(videoId);
            this.set(this.KEYS.WATCH_LATER, watchLater);
        }
    },

    removeFromWatchLater(videoId) {
        const watchLater = this.getWatchLater();
        const filtered = watchLater.filter(id => id !== videoId);
        this.set(this.KEYS.WATCH_LATER, filtered);
    },

    isInWatchLater(videoId) {
        return this.getWatchLater().includes(videoId);
    },

    // Liked videos methods
    getLikedVideos() {
        return this.get(this.KEYS.LIKED_VIDEOS) || {};
    },

    setVideoLike(videoId, status) {
        const liked = this.getLikedVideos();
        if (status === null) {
            delete liked[videoId];
        } else {
            liked[videoId] = status;
        }
        this.set(this.KEYS.LIKED_VIDEOS, liked);
    },

    getVideoLikeStatus(videoId) {
        const liked = this.getLikedVideos();
        return liked[videoId] || null;
    },

    // Subscription methods
    getSubscriptions() {
        return this.get(this.KEYS.SUBSCRIPTIONS) || [];
    },

    subscribe(channelId) {
        const subs = this.getSubscriptions();
        if (!subs.includes(channelId)) {
            subs.push(channelId);
            this.set(this.KEYS.SUBSCRIPTIONS, subs);
            const channel = this.getChannel(channelId);
            if (channel) {
                this.updateChannel(channelId, { subscribers: channel.subscribers + 1 });
            }
        }
    },

    unsubscribe(channelId) {
        const subs = this.getSubscriptions();
        const filtered = subs.filter(id => id !== channelId);
        this.set(this.KEYS.SUBSCRIPTIONS, filtered);
        const channel = this.getChannel(channelId);
        if (channel) {
            this.updateChannel(channelId, { subscribers: Math.max(0, channel.subscribers - 1) });
        }
    },

    isSubscribed(channelId) {
        return this.getSubscriptions().includes(channelId);
    },

    // Downloads methods
    getDownloads() {
        return this.get(this.KEYS.DOWNLOADS) || [];
    },

    addDownload(videoId) {
        const downloads = this.getDownloads();
        if (!downloads.includes(videoId)) {
            downloads.push(videoId);
            this.set(this.KEYS.DOWNLOADS, downloads);
        }
    },

    // Search
    searchVideos(query) {
        const videos = this.getVideos();
        const channels = this.getChannels();
        const lowerQuery = query.toLowerCase();

        return videos.filter(video => {
            const channel = channels.find(c => c.id === video.channelId);
            return (
                video.title.toLowerCase().includes(lowerQuery) ||
                video.description.toLowerCase().includes(lowerQuery) ||
                video.category.toLowerCase().includes(lowerQuery) ||
                (channel && channel.name.toLowerCase().includes(lowerQuery))
            );
        });
    },

    // Filter by category
    getVideosByCategory(category) {
        const videos = this.getVideos();
        if (category === 'All') return videos;
        return videos.filter(v => v.category === category);
    },

    // Get categories
    getCategories() {
        const videos = this.getVideos();
        const categories = new Set(videos.map(v => v.category));
        return ['All', ...Array.from(categories)];
    }
};

// Initialize data store
DataStore.init();

// Export
window.DataStore = DataStore;
