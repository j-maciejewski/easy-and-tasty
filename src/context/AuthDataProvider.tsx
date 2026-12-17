"use client";

import { usePathname } from "next/navigation";
import {
  ChangeEvent,
  createContext,
  ReactNode,
  useEffect,
  useState,
} from "react";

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

  const handleChangeAuthData = (evt: ChangeEvent<HTMLInputElement>) =>
    setAuthData((prev) => ({ ...prev, [evt.target.name]: evt.target.value }));

  // biome-ignore lint/correctness/useExhaustiveDependencies: reset password only on navigation
  useEffect(() => {
    setAuthData((prev) => ({ ...prev, password: "" }));
  }, [pathname]);

  return (
    <AuthDataContext.Provider
      value={{ authData, handleChangeAuthData }}
      {...props}
    />
  );
};

const AuthDataContext = createContext<IAuthDataContext | undefined>(undefined);

export { AuthDataContext, AuthDataProvider };
