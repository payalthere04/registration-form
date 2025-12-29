import './TotalUsers.css'

function TotalUsers() {
  return (
    <div className="users-page">
      <h1 className="total-users-heading">Total Users</h1>


      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Email</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>1</td>
            <td>Payal There</td>
            <td>payal@gmail.com</td>
          </tr>
          <tr>
            <td>2</td>
            <td>Rahul Patil</td>
            <td>rahul@gmail.com</td>
          </tr>
          <tr>
            <td>3</td>
            <td>Anita Deshmukh</td>
            <td>anita@gmail.com</td>
          </tr>
        </tbody>
      </table>
    </div>
  )
}

export default TotalUsers
