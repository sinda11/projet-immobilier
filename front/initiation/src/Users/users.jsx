import { useState } from "react"

import './users.css'
import Navbar from "../Navbar/navbar"

export default () => {
    const [open,setopen]=useState(false)
    return (
        <>
        <Navbar/>
            <div className="container">
                <div style={{display:'flex',justifyContent:'flex-end'}}>
                    {
                        open?
                <div className="iconcontainer" onClick={()=>setopen(!open)} style={{background:!open ? "#DC143C":""}} >
                               
                               <i className="las la-times" />

                
                </div>

                :


                <div className="iconcontainer" onClick={()=>setopen(!open)} style={{background:!open ? "#228B22":""}}>
                              <i className="las la-plus" />

                </div>
                }
                </div>

             {
             open?

                <div className="row">
                    <div>
                        <div className="input-group mb-3">
                            <span className="input-group-text" id="basic-addon1">username</span>
                            <input type="text" className="form-control" placeholder="Username" aria-label="Username" aria-describedby="basic-addon1" />
                        </div>
                        <div className="input-group mb-3">
                            <span className="input-group-text" id="basic-addon1">email</span>
                            <input type="text" className="form-control" placeholder="Email" aria-label="Username" aria-describedby="basic-addon1" />
                        </div>
                        <div className="input-group mb-3">
                            <span className="input-group-text" id="basic-addon1">password</span>
                            <input type="password" className="form-control" placeholder="Password" aria-label="Username" aria-describedby="basic-addon1" />
                        </div>
                        <button type="button" className="btn btn-success">Success</button>

                    </div>
  </div>


:

                <div className="row">
    <table className="table">
  <thead>
    <tr>
      <th scope="col">id</th>
      <th scope="col">Username</th>
      <th scope="col">Email</th>
      <th scope="col">Actions</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <th scope="row">1</th>
      <td>Mark</td>
      <td>Otto</td>
      <td>@mdo</td>
    </tr>
    <tr>
      <th scope="row">2</th>
      <td>Jacob</td>
      <td>Thornton</td>
      <td>@fat</td>
    </tr>
    <tr>
      <th scope="row">3</th>
      <td colSpan={2}>Larry the Bird</td>
      <td>@twitter</td>
    </tr>
  </tbody>
</table>

                </div>
            }
            </div>
       



        </>


    )
}