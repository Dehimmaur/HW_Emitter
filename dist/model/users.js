let users = [{ id: 1, username: 'admin' }, { id: 2, username: 'user1' }];
export const getAllUsers = () => [...users];
export const addUser = (user) => {
    if (users.findIndex((item) => item.id === user.id) !== -1) {
        return false;
        users.push(user);
        return true;
    }
};
export const removeUser = (id) => {
    const index = users.findIndex(item => item.id === id);
    if (index === -1) {
        return false;
    }
    users.splice(index, 1);
    return true;
};
export function updateUser(id, data) {
    const user = users.find(u => u.id === id);
    if (!user) {
        return null;
    }
    Object.assign(user, data);
    return user;
}
//# sourceMappingURL=users.js.map