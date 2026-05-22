export interface Product {
  id: string;
  name: string;
  price: number;
  image: string;
}

export interface CartItem extends Product {
  cartItemId: string; // ID unic generat la adăugarea în coș (rezolvă problema ștergerii dublurilor)
}