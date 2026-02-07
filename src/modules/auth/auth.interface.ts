export interface ILoginPayload {
  email: string;
  password: string;
}

export interface IAuthUser {
  userId: number;
  email: string;
  name: string;
}

export interface ILoginResponse {
  user: {
    id: number;
    email: string;
    name: string;
  };
  accessToken: string;
  refreshToken: string;
}
