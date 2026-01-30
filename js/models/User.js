const generateId = () => {
  return `user_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
};

const createUser = (username, email, fullName, password) => {
    const newUser = {
        id: generateId(),
        username: username,
        email: email,
        fullName: fullName,
        password: password,
        bio: '',
        avatarUrl: DEFAULTS.AVATAR_URL,
        coverUrl: DEFAULTS.COVER_URL,
        followers: 0,
        following: 0,
        followerList: [],
        followingList: [],
        isVerifed: false,
        status: USER_STATUS.ONLINE,
        createdAt: new Date().toISOString(),
        updatetAt: new Date().toISOString(),
        }

    return newUser;
};


const updateUserProfile(user, updatedData) => {
    return {
        ...user,
        ...updatedData,
        updatetAt: new Date().toISOString(),
    }
}