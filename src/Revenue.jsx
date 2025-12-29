import './Revenue.css'

function Revenue() {
  return (
    <div className="revenue-page">
      <h1 className="revenue-heading">Revenue</h1>

      <h1>Revenue</h1>

      <div className="revenue-cards">
        <div className="rev-card">
          <h3>Today</h3>
          <p>₹1,200</p>
        </div>

        <div className="rev-card">
          <h3>This Month</h3>
          <p>₹15,000</p>
        </div>

        <div className="rev-card">
          <h3>This Year</h3>
           <p>₹1,80,000</p>
         </div>
       </div>

       <table>
         <thead>
           <tr>
             <th>Date</th>
             <th>Order ID</th>
             <th>Customer</th>
             <th>Amount</th>
           </tr>
         </thead>

         <tbody>
           <tr>
             <td>29-12-2025</td>
             <td>101</td>
             <td>Payal There</td>
             <td>₹500</td>
           </tr>

           <tr>
             <td>28-12-2025</td>
             <td>102</td>
             <td>Rahul Patil</td>
             <td>₹350</td>
           </tr>

          <tr>
             <td>27-12-2025</td>
             <td>103</td>
             <td>Anita Deshmukh</td>
             <td>₹420</td>
           </tr>
        </tbody>
       </table>
     </div>
  )
 }

 export default Revenue

