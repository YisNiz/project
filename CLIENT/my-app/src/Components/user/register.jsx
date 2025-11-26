
import React from 'react'; 
import { InputText } from 'primereact/inputtext';
import 'primeicons/primeicons.css';
import { Button } from 'primereact/button';
import { useState } from 'react';
import Axios from "axios"
import { Message } from 'primereact/message';
import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

 function Register() {

    const navigate=useNavigate()
    const[name,setName]=useState("");
    const[userName,setUserName]=useState("");
    const[phone,setPhone]=useState("");
    const[email,setEmail]=useState("");
    const[password,setPassword]=useState("");
    const[err2,setErr2]=useState("");
    const[flag,setFlag]=useState(false)


    const submitForm=async(e)=>
    {

        e.preventDefault()
        try{
        const {data}=await Axios.post("http://localhost:1000/api/user/register",{userName,password,name,email,phone})
        navigate("../login")
        }
        catch(err){
        const err1=err?.response?.data?.massage
            setErr2("שם משתמש תפוס")
            console.log(err1)
            setFlag(true)     
        }
    }

        useEffect(() => {
            {
             setFlag(false)
            }
        }, [userName])
        
    return (
        <form className="card flex flex-row md:flex-column gap-1 " onSubmit={submitForm}>
         
            <div className="p-inputgroup flex-1">
                <span  className="p-inputgroup-addon"><i className="pi pi-user-edit"></i></span>
                <InputText placeholder="Name" required onChange={(e)=>setName(e.target.value)}/>
            </div>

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

            <div className="p-inputgroup flex-1">
                <span  className="p-inputgroup-addon"><i className="pi pi-envelope"></i></span>
                <InputText type='email' placeholder="Email" onChange={(e)=>setEmail(e.target.value)}/>
            </div>

             <div className="p-inputgroup flex-1">
                <span  className="p-inputgroup-addon"><i className="pi pi-phone"></i></span>
                <InputText type='phone'  placeholder="Phone" min={10} onChange={(e)=>setPhone(e.target.value)}/>
            </div>

            <div className="card flex justify-content-center ">
                <Button label="Submit"/>
            </div>

       {flag==true?<Message severity="error" text={err2} />:<></>}
        </form>
    )
}
 export default Register       