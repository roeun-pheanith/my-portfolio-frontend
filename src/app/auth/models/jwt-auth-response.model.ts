export interface JwtAuthResponse {
  accessToken?: string;
  tokenType?: string;
  expiresIn?: number;
  roles?: string[];
}