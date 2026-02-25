let orders = ["Đơn hàng A", "Đơn hàng B", "Đơn hàng C", "Đơn hàng D", "Đơn hàng E"];
let revenues = [1500, 2800, 1200, -500, 3200];
let orderReports = orders.map((order, revenues) => {
    return order.concat(` mang về ${revenues} USD`);
});
console.log(orderReports);
let total = revenues
    .filter((revenue, index) => {
        return revenue > 0;
    });