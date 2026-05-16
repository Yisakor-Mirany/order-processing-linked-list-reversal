class Order {
  constructor(orderId, customerName, orderDetails, orderDate, status = 'pending') {
    this.orderId = orderId;
    this.customerName = customerName;
    this.orderDetails = orderDetails;
    this.orderDate = orderDate instanceof Date ? orderDate : new Date(orderDate);
    this.status = status;
  }

  toString() {
    return (
      `Order #${this.orderId} | Customer: ${this.customerName} | ` +
      `Details: ${this.orderDetails} | Date: ${this.orderDate.toISOString().split('T')[0]} | ` +
      `Status: ${this.status}`
    );
  }
}

module.exports = Order;
