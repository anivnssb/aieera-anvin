export type UserInfo = {
  name: string;
  email: string;
  role: string;
  password: string;
};
export type LoginResponse = {
  Data: UserInfo;
  token: string;
};
