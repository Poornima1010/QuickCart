
import { Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class Cart {

  cartItems = signal<any[]>([]);

  addToCart(product: any): void {
    const items = [...this.cartItems()];
    const existingItem = items.find(item => item.id === product.id);

    if (existingItem) {
      if (existingItem.quantity < product.stock) {
        existingItem.quantity++;
      } else {
        alert('Available stock limit reached!');
      }
    } else {
      items.push({
        ...product,
        quantity: 1
      });
    }

    this.cartItems.set(items);
  }

  increaseQuantity(productId: number): void {
    this.cartItems.update(items =>
      items.map(item =>
        item.id === productId && item.quantity < item.stock
          ? { ...item, quantity: item.quantity + 1 }
          : item
      )
    );
  }

  decreaseQuantity(productId: number): void {
    this.cartItems.update(items =>
      items
        .map(item =>
          item.id === productId
            ? { ...item, quantity: item.quantity - 1 }
            : item
        )
        .filter(item => item.quantity > 0)
    );
  }

  removeFromCart(productId: number): void {
    this.cartItems.update(items =>
      items.filter(item => item.id !== productId)
    );
  }

  getTotal(): number {
    return this.cartItems().reduce(
      (total, item) => total + item.price * item.quantity,
      0
    );
  }

  clearCart(): void {
    this.cartItems.set([]);
  }
}
