
import React from 'react'; 
import { InputText } from 'primereact/inputtext';
import 'primeicons/primeicons.css';
import { Button } from 'primereact/button';
import { useState } from 'react';
import Axios from "axios"
import { Message } from 'primereact/message';
import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { updateRole } from '../../Store/action/roleAction';
import { useDispatch } from "react-redux";
 function Login() {
const dispatch = useDispatch();

    const navigate=useNavigate()
    const[userName,setUserName]=useState("");
    const[password,setPassword]=useState("");
    const[err2,setErr2]=useState("");
    const[flag,setFlag]=useState(false)
    const role=useSelector((state)=>state.role)
    localStorage.setItem("role",role.role)
    
    
    const submitForm=async(e)=>
    {
        e.preventDefault()
        try{
        const {data}=await Axios.post("http://localhost:1000/api/user/login",{userName,password})
        localStorage.setItem("token",data.yourAccessToken)  
        
        dispatch(updateRole("role",data.roles));
     

        navigate("../products")
        }
        catch(err){
        const err1=err?.response?.data?.massage
            setErr2("שם משתשמש או סיסמא שגויים")
            console.log(err1)
            setFlag(true)     
        }
    }

        useEffect(() => {
            {
             setFlag(false)
            }
        }, [userName, password])
    return (
        <form className="card flex flex-row md:flex-column gap-1 " onSubmit={submitForm}>
         

            <div className="p-inputgroup flex-1">
                <span className="p-inputgroup-addon">
                    <i className="pi pi-user"></i>
                </span>
                <InputText placeholder="Username" required onChange={(e)=>setUserName(e.target.value)} />
            </div>

            <div className="p-inputgroup flex-1">
                <span  className="p-inputgroup-addon"><i className="pi pi-asterisk"></i></span>
                <InputText type='password' placeholder="Password" toggleMask minLength={4} required  onChange={(e)=>setPassword(e.target.value)}/>
            </div>


        <div className="card flex justify-content-center ">
            <Button label="Submit"/>
        </div>
       {flag==true?<Message severity="error" text={err2} />:<></>}
        </form>
    )
}
 export default Login       