export interface UserResponse {
  id: number;
  username: string;
  email: string;
  firstName: string;
  lastName: string;
  profileImageUrl: string;
  isEnabled: boolean;
  createdAt: Date | null;
  updatedAt: Date | null;
  roles: String[];
}
