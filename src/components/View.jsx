

function View() {

       
        
  return (
    <>
   <div >
            <table class="table" role="table" aria-label="Services and bookings">
    <thead>
      <tr>
        <th >customer name</th>
        <th >email</th>
        <th>serviece type</th>
        <th >status type</th>
        <th >status</th>
        <th>...</th>
        <th>Delete</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>safvan</td>
        <td>safvan@gmail.com</td>
        <td>yes</td>
        <td>pending</td>
        <td>200</td>
        <td><button className='btn btn-success'>Edit</button></td>
        <td><button className='btn btn-danger'>Delete</button></td>
      </tr>
     
    </tbody>
  </table>
        </div>


       
    </>
  )
}

export default View