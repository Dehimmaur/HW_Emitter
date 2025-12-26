export type User = {
    id: number;
    username: string;
}

let users: User[] = [{id:1, username:'admin'}, {id:2, username:'user1'}];

export const getAllUsers = () => [...users];

export const addUser = (user: User) => {
    if (users.findIndex((item) => item.id === user.id) !== -1) {
        return false;
        users.push(user);
        return true;
    }
}

export const removeUser = (id: number): boolean => {
    const index = users.findIndex(item => item.id === id);
    if (index === -1) {
        return false;
    }
    users.splice(index, 1);
    return true;
}

export function updateUser(id: number, data: Partial<User>): User | null {
    const user = users.find(u => u.id === id);
    if (!user) {
        return null;
    }

    Object.assign(user, data);
    return user;
}




