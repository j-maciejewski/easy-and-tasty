"use client";

import { usePathname } from "next/navigation";
import { ChangeEvent, createContext, ReactNode, useState } from "react";

export interface AuthData {
  name: string;
  email: string;
  password: string;
}

const initialAuthData: AuthData = {
  name: "",
  email: "",
  password: "",
};

interface IAuthDataContext {
  authData: AuthData;
  handleChangeAuthData: (evt: ChangeEvent<HTMLInputElement>) => void;
}

const AuthDataProvider = (props: { children: ReactNode }) => {
  const pathname = usePathname();
  const [authData, setAuthData] = useState<AuthData>(initialAuthData);
  const [lastPathname, setLastPathname] = useState(pathname);

  if (lastPathname !== pathname) {
    setLastPathname(pathname);
    setAuthData((prev) => ({ ...prev, password: "" }));
  }

  const handleChangeAuthData = (evt: ChangeEvent<HTMLInputElement>) =>
    setAuthData((prev) => ({ ...prev, [evt.target.name]: evt.target.value }));

  return (
    <AuthDataContext.Provider
      value={{ authData, handleChangeAuthData }}
      {...props}
    />
  );
};

const AuthDataContext = createContext<IAuthDataContext | undefined>(undefined);

export { AuthDataContext, AuthDataProvider };
