// YouTube Clone - Authentication Module

const Auth = {
    KEYS: {
        USERS: 'yt_users',
        CURRENT_USER: 'yt_current_user',
        SESSION: 'yt_session'
    },

    // Sign up new user
    signup(email, password, username) {
        const users = this.getUsers();

        // Check if email already exists
        if (users.find(u => u.email === email)) {
            return { success: false, error: 'Email already registered' };
        }

        // Check if username already exists
        if (users.find(u => u.username === username)) {
            return { success: false, error: 'Username already taken' };
        }

        // Create new user
        const user = {
            id: Utils.generateId(),
            email: email,
            username: username,
            password: Utils.simpleHash(password),
            avatar: `https://picsum.photos/seed/${Utils.generateId()}/100`,
            channelId: null,
            createdAt: new Date().toISOString()
        };

        // Create channel for user
        const channel = {
            id: 'ch_' + user.id,
            name: username,
            handle: '@' + username.toLowerCase().replace(/\s+/g, ''),
            avatar: user.avatar,
            banner: `https://picsum.photos/seed/${Utils.generateId()}/1200/200`,
            subscribers: 0,
            description: '',
            ownerId: user.id
        };

        user.channelId = channel.id;

        // Save user
        users.push(user);
        localStorage.setItem(this.KEYS.USERS, JSON.stringify(users));

        // Save channel
        const channels = DataStore.getChannels();
        channels.push(channel);
        DataStore.set(DataStore.KEYS.CHANNELS, channels);

        // Auto login
        this.setCurrentUser(user);

        return { success: true, user: this.sanitizeUser(user) };
    },

    // Login user
    login(email, password) {
        const users = this.getUsers();
        const hashedPassword = Utils.simpleHash(password);

        const user = users.find(u => u.email === email && u.password === hashedPassword);

        if (!user) {
            return { success: false, error: 'Invalid email or password' };
        }

        this.setCurrentUser(user);
        return { success: true, user: this.sanitizeUser(user) };
    },

    // Logout user
    logout() {
        localStorage.removeItem(this.KEYS.CURRENT_USER);
        localStorage.removeItem(this.KEYS.SESSION);
        return { success: true };
    },

    // Get current logged in user
    getCurrentUser() {
        const userData = localStorage.getItem(this.KEYS.CURRENT_USER);
        if (!userData) return null;

        const user = JSON.parse(userData);
        return this.sanitizeUser(user);
    },

    // Check if user is logged in
    isLoggedIn() {
        return this.getCurrentUser() !== null;
    },

    // Get all users
    getUsers() {
        const data = localStorage.getItem(this.KEYS.USERS);
        return data ? JSON.parse(data) : [];
    },

    // Set current user
    setCurrentUser(user) {
        localStorage.setItem(this.KEYS.CURRENT_USER, JSON.stringify(user));
        localStorage.setItem(this.KEYS.SESSION, Utils.generateId());
    },

    // Remove sensitive data from user object
    sanitizeUser(user) {
        const { password, ...safeUser } = user;
        return safeUser;
    },

    // Update user profile
    updateProfile(updates) {
        const user = JSON.parse(localStorage.getItem(this.KEYS.CURRENT_USER));
        if (!user) return { success: false, error: 'Not logged in' };

        const updatedUser = { ...user, ...updates };

        // Update in users array
        const users = this.getUsers();
        const index = users.findIndex(u => u.id === user.id);
        if (index !== -1) {
            users[index] = updatedUser;
            localStorage.setItem(this.KEYS.USERS, JSON.stringify(users));
        }

        // Update current user
        this.setCurrentUser(updatedUser);

        // Update channel if avatar changed
        if (updates.avatar && user.channelId) {
            DataStore.updateChannel(user.channelId, { avatar: updates.avatar });
        }

        return { success: true, user: this.sanitizeUser(updatedUser) };
    },

    // Validate email format
    isValidEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    },

    // Validate password strength
    isValidPassword(password) {
        return password.length >= 6;
    },

    // Validate username
    isValidUsername(username) {
        return username.length >= 3 && username.length <= 30;
    }
};

// Export
window.Auth = Auth;
