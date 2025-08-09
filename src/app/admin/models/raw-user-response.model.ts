export interface RawUserResponse {
  id: number;
  username: string;
  email: string;
  firstName: string;
  lastName: string;
  profileImageUrl: string;
  isEnabled: boolean;
  createdAt: number[] | null;
  updatedAt: number[] | null;
  roles: String[];
}