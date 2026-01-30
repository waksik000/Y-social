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
        followersList: [],
        followingList: [],
        isVerified: false,
        status: USER_STATUS.ONLINE,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        }

    return newUser;
};


const updateUserProfile = (user, updatedData) => {
    return {
        ...user,
        ...updatedData,
        updatedAt: new Date().toISOString(),
    }
};

const followUser = (currentUser, targetUser) => {
    if (currentUser.followingList.includes(targetUser.id)){
        return null
    }

    const updatedCurrent = {
        ...currentUser,
        followingList: [...currentUser.followingList, targetUser.id],
        following: currentUser.following + 1,
        updatedAt: new Date().toISOString(),
    }

    const updatedTarget = {
        ...targetUser,
        followersList: [...targetUser.followersList, currentUser.id],
        followers: targetUser.followers + 1,
        updatedAt: new Date().toISOString(),
    }

    return { updatedCurrent, updatedTarget};
};

const unfollowUser = (currentUser, targetUser) => {
    if (!currentUser.followingList.includes(targetUser.id)) {
        return null;
    }

    const updatedCurrent = {
        ...currentUser,
        followingList: currentUser.followingList.filter(id => id !== targetUser.id),
        following: currentUser.following - 1,
        updatedAt: new Date().toISOString()
    };

    const updatedTarget = {
        ...targetUser,
        followersList: targetUser.followersList.filter(id => id !== currentUser.id),
        followers: targetUser.followers - 1,
        updatedAt: new Date().toISOString()
    };

    return { updatedCurrent, updatedTarget };
};

const isFollowing = (currentUser, targetUserId) => {
    return currentUser.followingList.includes(targetUserId);
};

const searchUsers = (query, allUsers) => {
    if (!query || query.trim() === '') {
        return [];
    }

    const searchTerm = query.toLowerCase();
    return allUsers.filter(user => 
        user.username.toLowerCase().includes(searchTerm) ||
        user.fullName.toLowerCase().includes(searchTerm)
    );
};

const checkUsernameExists = (username, allUsers) => {
    return allUsers.some(user => user.username.toLowerCase() === username.toLowerCase());
};

const checkEmailExists = (email, allUsers) => {
    return allUsers.some(user => user.email.toLowerCase() === email.toLowerCase());
};

const getUserById = (userId, allUsers) => {
    return allUsers.find(user => user.id === userId) || null;
};

const getFollowersList = (user, allUsers) => {
    return user.followersList
        .map(followerId => getUserById(followerId, allUsers))
        .filter(follower => follower !== null);
};

const getFollowingList = (user, allUsers) => {
    return user.followingList
        .map(followingId => getUserById(followingId, allUsers))
        .filter(following => following !== null);
};

const isValidUser = (user) => {
    return user &&
           user.id &&
           user.username &&
           user.email &&
           user.fullName &&
           user.password;
};