import { User, newUser } from "../types/User";
import React, { createContext, useState } from "react";

type Props = {
    user: User;
    setUser: React.Dispatch<React.SetStateAction<User>>;
};

const init: Props = {
    user: newUser(),
    setUser: () => {},
};

const UserContext = createContext<Props>(init);

export const UserProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [user, setUser] = useState<User>(newUser());

    return <UserContext.Provider value={{ user, setUser }}>{children}</UserContext.Provider>;
};

export default UserContext;
