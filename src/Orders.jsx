import './Orders.css'

function Orders() {
  return (
    <div className="orders-page">
     <h1 className="orders-heading">Orders</h1>

      <h1>Orders</h1>

      <table>
        <thead>
          <tr>
            <th>Order ID</th>
            <th>Customer</th>
            <th>Product</th>
            <th>Amount</th>
            <th>Status</th>
          </tr>
        </thead>

        <tbody>
          <tr>
            <td>101</td>
            <td>Payal There</td>
            <td>Vegetable Basket</td>
            <td>₹500</td>
            <td className="success">Completed</td>
          </tr>

          <tr>
            <td>102</td>
            <td>Rahul Patil</td>
            <td>Fruits Pack</td>
            <td>₹350</td>
            <td className="pending">Pending</td>
          </tr>

          <tr>
            <td>103</td>
            <td>Anita Deshmukh</td>
            <td>Organic Veggies</td>
            <td>₹420</td>
            <td className="cancel">Cancelled</td>
          </tr>
        </tbody>
      </table>
    </div>
  )
}

export default Orders
