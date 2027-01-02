export const USER_REPOSITORY = Symbol('USER_REPOSITORY');

export interface CreateUserInput {
  name: string;
  email: string;
  passwordHash: string;
}

export interface UserRecord {
  id: string;
  name: string;
  email: string;
  passwordHash: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface UserRepository {
  create(input: CreateUserInput): Promise<void>;
  findByEmail(email: string): Promise<UserRecord | null>;
  findById(id: string): Promise<UserRecord | null>;
}

export class UserEmailAlreadyExistsError extends Error {
  constructor() {
    super('User email already exists.');
    this.name = 'UserEmailAlreadyExistsError';
  }
}
