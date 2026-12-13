
import { Component, OnInit, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Product } from './services/product';
import { Cart } from './services/cart';
import { Order } from './services/order';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements OnInit {

  products = signal<any[]>([]);
  orders = signal<any[]>([]);

  // Category filtering
  selectedCategory = signal('All');

  filteredProducts = computed(() => {
    const category = this.selectedCategory();

    if (category === 'All') {
      return this.products();
    }

    return this.products().filter(
      product => product.category?.name === category
    );
  });

  customerName = '';
  orderMessage = '';

  constructor(
    private productService: Product,
    public cartService: Cart,
    private orderService: Order
  ) {}

  ngOnInit(): void {
    this.productService.getProducts().subscribe({
      next: (data) => {
        this.products.set(data);
        console.log('Products loaded:', data);
      },
      error: (error) => {
        console.error('Error loading products:', error);
      }
    });

    this.loadOrders();
  }

 filterByCategory(category: string): void {
  this.selectedCategory.set(category);

  setTimeout(() => {
    document.getElementById('products')?.scrollIntoView({
      behavior: 'smooth'
    });
  }, 100);
}

  loadOrders(): void {
    this.orderService.getOrders().subscribe({
      next: (data) => {
        this.orders.set(data);
        console.log('Orders loaded:', data);
      },
      error: (error) => {
        console.error('Error loading orders:', error);
      }
    });
  }

  // Cancel Order
  cancelOrder(orderId: number): void {
    const confirmCancel = confirm(
      'Are you sure you want to cancel this order?'
    );

    if (!confirmCancel) {
      return;
    }

    this.orderService.cancelOrder(orderId).subscribe({
      next: (response) => {
        alert(response.message);
        this.loadOrders();
      },
      error: (error) => {
        console.error('Cancel order error:', error);
        alert(error.error?.message || 'Failed to cancel order.');
      }
    });
  }

  addToCart(product: any): void {
    this.cartService.addToCart(product);
    alert(product.name + ' added to cart!');
  }

  shopNow(): void {
    document.getElementById('products')?.scrollIntoView({
      behavior: 'smooth'
    });
  }

  placeOrder(): void {
    const items = this.cartService.cartItems();

    if (!this.customerName.trim()) {
      alert('Please enter your name!');
      return;
    }

    if (items.length === 0) {
      alert('Your cart is empty!');
      return;
    }

    const order = {
      customerName: this.customerName,
      totalAmount: this.cartService.getTotal(),
      status: 'Pending',
      orderDate: new Date().toISOString(),
      orderItems: items.map(item => ({
        productId: item.id,
        quantity: item.quantity,
        unitPrice: item.price
      }))
    };

    this.orderService.placeOrder(order).subscribe({
      next: (response) => {
        this.orderMessage =
          'Order placed successfully! Order ID: ' + response.id;

        this.cartService.clearCart();
        this.customerName = '';
        this.loadOrders();

        alert(this.orderMessage);
      },
      error: (error) => {
        console.error('Order error:', error);
        alert('Failed to place order. Please try again.');
      }
    });
  }
}
