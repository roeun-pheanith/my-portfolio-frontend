export interface RawCommentResponse {
  id: number;
  content: string;
  postId: number;
  userId: number | null;
  username: string | null;
  createdAt: number[] | null; // Dates from the backend are strings
}
