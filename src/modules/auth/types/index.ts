export interface User {
  id: string;
  name: string;
  surname: string;
  email: string;
  emailVerified: Date;
  password: string;
  image: string;
  createdAt: Date;
  updatedAt: Date;
}
