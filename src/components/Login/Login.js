// import React ,{useState}from 'react'
// import { Button, Form } from 'react-bootstrap'
// import { authentication } from '../Firebase/Firebase'
// import { signInWithEmailAndPassword } from 'firebase/auth'
// import { useNavigate } from 'react-router-dom'


// const Login = () => {
//          const [logindetails,setLogindetails]=useState({
//              email:"",
//              password:"",
//          })

//      const navigate=useNavigate()
     

//        const logindetailschange=(a)=>{
//              setLogindetails({...logindetails,[a.target.name]:a.target.value})
//          }
//          console.log(logindetails)
//          const { email, password } = logindetails; 
     
//          const loginsubmit=async()=>{
//              try{
//                  await signInWithEmailAndPassword(authentication,email,password)
//                  alert("done")
//                  navigate("/dashboard")
//              }catch(err){
//                  alert(err)
//              }
     
//          }
     
//   return (
//     <div>
//     <Form style={{width:"30%"}}>
//          <Form.Group className="mb-3" controlId="exampleForm.ControlInput1">
//               <Form.Label>Email address</Form.Label>
//               <Form.Control type="email" name='email' autoFocus onChange={logindetailschange} />
//          </Form.Group>
//          <Form.Group className="mb-3" controlId="exampleForm.ControlInput1">
//               <Form.Label>password</Form.Label>
//               <Form.Control type="text"  name='password' autoFocus onChange={logindetailschange}/>
//          </Form.Group>
//          <Button onClick={loginsubmit}>Submit</Button>
      
//     </Form>
        
//     </div>
//   )
// }

// export default Login



import React, { useState } from 'react'
import { Form, FormGroup , Button } from 'react-bootstrap'
import {signInWithEmailAndPassword} from "firebase/auth"
import { author, db } from '../Firebase/Firebase'
import { useNavigate } from 'react-router-dom'
import { get, ref } from 'firebase/database'

const Login = () => {

    const [logInDetails,setLogInDetails] = useState({
        email:'',
        password:''
    })

    const {email,password} = logInDetails

    const navigate = useNavigate()

    const HandleLogInChanges = (x)=>{
        setLogInDetails({...logInDetails,[x.target.name]:x.target.value})
    }

    // console.log(logInDetails);

    const HandleLogInSubmit = async (z)=>{
        z.preventDefault()
        try{
            const UserCred = await signInWithEmailAndPassword(author,email,password)
            console.log(UserCred);

            const LogInUser = UserCred.user.displayName

            const Admin = ref(db,`Data/Admins/${LogInUser}`)
            const User = ref(db,`Data/Users/${LogInUser}`)

            const AdminData = await get(Admin)
            const UserData = await get(User)

            // console.log(AdminData,"AdminData");
            // console.log(UserData,"UserData");
        

            if(AdminData.exists()){
                navigate("/Dashboard",{state:{ PersonData: AdminData.val(), role:"Admins" }})
            }else if(UserData.exists()){
                navigate("/Dashboard",{state:{ PersonData: UserData.val(), role:"Users"}})
            }else{
                alert("No Data Found")
            }
            
            alert("Login SucessFull")
            // navigate("/Dashboard")    
        }catch(err){
            console.log(err);
            alert("LogIn failed email or password wronge")
        }
    }

  return (
    <div style={{display:"flex",justifyContent:"center"}}>
        <Form style={{width:500}} onSubmit={HandleLogInSubmit}>
            <FormGroup>
                <Form.Label>Email:</Form.Label>
                <Form.Control type='email' name='email' onChange={HandleLogInChanges}/>
            </FormGroup>
            <FormGroup>
                <Form.Label>Password:</Form.Label>
                <Form.Control type='password' name='password' onChange={HandleLogInChanges}/>
            </FormGroup>
            <Button type='submit' style={{margin:10}}>Login</Button>
        </Form>
    </div>
  )
}


export default Login



