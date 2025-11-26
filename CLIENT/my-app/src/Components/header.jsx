import { Toolbar } from 'primereact/toolbar';
import { Button } from 'primereact/button';
import { Image } from 'primereact/image';
import { Link } from "react-router-dom";
import 'primeicons/primeicons.css';
import { useNavigate } from 'react-router-dom';
import { useDispatch } from "react-redux";
import { updateRole } from '../Store/action/roleAction';

export default function Header() {

    const dispatch = useDispatch();
    const token=localStorage.getItem("token")
    const navigate=useNavigate()

  
    const role1=localStorage.getItem("role")
    
    function deleteToken()
    {
        localStorage.removeItem("token")
        dispatch(updateRole("role",""));
        localStorage.setItem("role","")
        
    }

     const  checkToken=()=>
    {
        if(!token)
        {
         alert("you need to log in first")
         navigate("/login")
        }
        else
        {
         navigate("/cart")
        }

    }

    const startContent = (   
    
           <div className="card flex justify-content-center gap-2">
        
            <Button onClick={checkToken} icon="pi pi-shopping-cart" label="" />
            
             <Link to="/register"><Button icon= "pi pi-sign-out" outlined  onClick={deleteToken}/></Link>
           </div>
    );

    const centerContent = (
        <div className="card flex flex-wrap justify-content-center gap-3">
            <Link to="/"><Button label="Home" outlined /></Link>
            <Link to="/login"><Button label="Login" outlined /></Link>
            <Link to="/register"><Button label="Register" outlined /></Link>
            <Link to="/products"><Button label="Products" outlined /></Link>
            {role1==='admin'?<Link to="/manager"><Button label="Manager" outlined/></Link>:<></> }

               
        </div>
    );

    const endContent = (

        <div className="card flex justify-content-center">
            <Image src="/LOGO-kasefet (1).png" alt="Image" width="100" />
        </div>

    );

    return (
        <div className="card">
            <Toolbar start={startContent} center={centerContent} end={endContent} className="--pink-200 shadow-2" style={{ borderRadius: '0.5rem', backgroundImage: 'linear-gradient(to right, var(--pink-100), var(--pink-300))' ,padding:'2rem'}} />
        </div>
    );
}
         
