
export interface FoodItem {
  id: string;
  name: string;
  price: number;
  image: string;
  category: string;
  addons?: Addon[];
}

export interface Addon {
  name: string;
  price: number;
}

export interface CartItem {
  id: string;
  item: FoodItem;
  quantity: number;
  selectedAddons: Addon[];
  remark?: string;
}

export enum Page {
  MENU = 'MENU',
  INFO = 'INFO',
  FOOD_DETAIL = 'FOOD_DETAIL',
  CART = 'CART',
  CHECKOUT = 'CHECKOUT',
  ORDER_CONFIRMATION = 'ORDER_CONFIRMATION',
  QR_PAY = 'QR_PAY',
  PAYMENT_FAILED = 'PAYMENT_FAILED',
  LOGIN = 'LOGIN',
  SIGNUP = 'SIGNUP',
  PROFILE = 'PROFILE',
  ORDER_HISTORY = 'ORDER_HISTORY',
  ORDER_STATUS = 'ORDER_STATUS',
  STORE_CLOSED = 'STORE_CLOSED'
}

export interface User {
  email: string;
  name: string;
  phone: string;
}
