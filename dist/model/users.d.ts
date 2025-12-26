export type User = {
    id: number;
    username: string;
};
export declare const getAllUsers: () => User[];
export declare const addUser: (user: User) => boolean | undefined;
export declare const removeUser: (id: number) => boolean;
export declare function updateUser(id: number, data: Partial<User>): User | null;
//# sourceMappingURL=users.d.ts.map