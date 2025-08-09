export interface Page<T> {
  content: T[];
  pageable: any; // You can define a more specific type if needed
  totalPages: number;
  totalElements: number;
  last: boolean;
  size: number;
  number: number;
  sort: any; // Define a specific sort type if needed
  numberOfElements: number;
  first: boolean;
  empty: boolean;
}
