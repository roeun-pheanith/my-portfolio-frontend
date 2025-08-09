export interface CommentResponse {
  id: number;
  content: string;
  postId: number;
  userId: number | null;
  username: string | null;
  createdAt: Date | null; // Dates from the backend are strings
}
