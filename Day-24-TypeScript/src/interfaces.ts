export interface Printable {
  print(): void;
}

export interface Address {
  city: string;
  pincode?: string; // optional
}

export class IdCard implements Printable {
  constructor(private name: string, private address: Address) {}

  print(): void {
    console.log(`ID card: ${this.name}, ${this.address.city} ${this.address.pincode ?? ''}`);
  }
}
