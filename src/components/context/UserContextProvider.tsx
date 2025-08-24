"use client";
import { gqlClient } from "@/services/gql";
import { gql } from "graphql-request";
import React, { createContext, useEffect, useState } from "react";
import { User } from "../../../generated/prisma";

type userType = {
  user: User | null;
  setUser: ((value: User | null) => void) | null;
};

export const UserContext = createContext<userType>({
  user: null,
  setUser: null,
});

const CURR_USER = gql`
  query CurrUser {
    currUser {
      id
      name
      email
    }
  }
`;

function UserContextProvider({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    const handleUser = async () => {
      const getUser: {
        currUser: User;
      } = await gqlClient.request(CURR_USER);
      if (getUser.currUser) setUser(getUser.currUser);
    };
    handleUser();
  }, []);
  return (
    <div>
      <UserContext.Provider value={{ user, setUser }}>
        {children}
      </UserContext.Provider>
    </div>
  );
}

export default UserContextProvider;
