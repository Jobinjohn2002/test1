import { Component, ElementRef, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

interface Product {
  productID: number;
  productName: string;
  productPrice: number;
  carrier: string;
}

interface Vendor {
  po_Supplier_No: string;
  po_Supplier: string;
}

@Component({
  selector: 'app-sample',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './sample.component.html',
  styleUrls: ['./sample.component.scss']
})
export class SampleComponent {
  productList: Product[] = [
    { productID: 1, productName: 'Product A', productPrice: 20.00, carrier: 'Carrier X' },
    { productID: 2, productName: 'Product B', productPrice: 30.00, carrier: 'Carrier Y' },
    { productID: 3, productName: 'Product C', productPrice: 40.00, carrier: 'Carrier Z' }
  ]; // TODO: Replace with data from API
  showModal: boolean = false;
  showPopup: boolean = false;
  quantity: number = 1;
  selectedItem: Product | null = null;
  vendorList: Vendor[] = [
    { po_Supplier_No: '123', po_Supplier: 'Vendor A' },
    { po_Supplier_No: '456', po_Supplier: 'Vendor B' }
  ]; // TODO: Replace with data from API
  carrierSearchTerm: string = '';

  @ViewChild('showPopupButton') showPopupButton!: ElementRef;

  openModal(item: Product) {
    this.selectedItem = item;
    this.showModal = true;
  }

  closeModal() {
    this.showModal = false;
    this.selectedItem = null;
    this.quantity = 1;
  }

  addToCart() {
    // TODO: Implement add to cart logic (likely an API call)
    console.log(`Added ${this.quantity} of ${this.selectedItem?.productName} to cart`);
    this.closeModal();
  }

  openPopup() {
    this.showPopup = true;
    //this.showPopupButton.nativeElement.click(); //Programmatically click the hidden button
  }

  closePopup() {
    this.showPopup = false;
  }

  searchCarrier() {
    // TODO: Implement search carrier logic (likely an API call)
    console.log(`Searching for carrier: ${this.carrierSearchTerm}`);
  }
}