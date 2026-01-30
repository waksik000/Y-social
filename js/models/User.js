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


const updateUserProfile = (user, updatedData) => {
    return {
        ...user,
        ...updatedData,
        updatetAt: new Date().toISOString(),
    }
}

const followUser = (currentUser, targetUser) => {
    // Если уже подписан, то ничего не делаем
    if (currentUser.followingList.includes(targetUser.id)){
        return null
    }

    // Добавляем подписку

    const updatedCurrent = {
        ...currentUser,
        followingList: [...currentUser.followingList, targetUser.id],
        following: currentUser.following + 1,
        updatetAt: new Date().toISOString(),
    }
}