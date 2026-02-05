// Contains all the custom types we want to use for our application
import Kafka from './assets/images/categories/kafka.jpg';
import Confession from './assets/images/categories/confession.jpg';
import Waves from './assets/images/categories/waves.jpg';
import Cat from './assets/images/categories/cat.jpg';
import Rose from './assets/images/categories/rose.jpg';
import Farewell from './assets/images/categories/farewell.jpg';

export interface BookItem {
  bookId: number;
  title: string;
  author: string;
  price: string;
  isPublic: boolean;
  categoryId:number
}

export interface ShoppingCartItem {
  id: number;          // 書籍的唯一標識符
  items: BookItem;     // 書籍信息
  quantity: number;    // 購買數量
}

export const months: string[] = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

export const years = [0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15];
export interface CustomerForm {
  name: string;
  address: string;
  phone: string;
  email: string;
  ccNumber: string;
  ccExpiryMonth: number;
  ccExpiryYear: number;
}

export interface Order {
  orderId: number;
  amount: number;
  dateCreated: number;
  confirmationNumber: number;
  customerId: number;
}

export interface OrderDetails {
  order: Order;
  customer: Customer;
  books: BookItem[];
  lineItems: LineItem[];
}

export interface ServerErrorResponse {
  reason: string;
  message: string;
  fieldName: string;
  error: boolean;
}

export interface CustomerForm {
  name: string;
  address: string;
  phone: string;
  email: string;
  ccNumber: string;
  ccExpiryMonth: number;
  ccExpiryYear: number;
}

export interface LineItem {
  bookId: number;
  orderId: number;
  quantity: number;
}

export interface Customer {
  customerName: string;
  address: string;
  phone: string;
  email: string;
  ccNumber: string;
  ccExpDate: number;
}