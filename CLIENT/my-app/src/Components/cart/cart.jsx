import { OrderList } from 'primereact/orderlist';
import React, { useState, useEffect } from 'react';
import  Axios  from 'axios';
import { Button } from 'primereact/button';



const Cart=()=> {
    const [products, setProducts] = useState([]);
    const[token,setToken]=useState(localStorage.getItem("token"))
    const[flag,setFlag]=useState(false)

    const deleteBagProduct=async(id)=>
    {
    try{
          const { data } = await Axios.delete("http://localhost:1000/api/bag", {data: { productId: id },headers: { Authorization: `Bearer ${token}` }})  
          console.log(data);
          getBag()         
    }
    catch(err)
    {
          const err3= err.response?.data?.massage
          console.log("err3 delete:"+err3)
    }}
     


    const getBag=async()=>
    {
    try{
        const { data } = await Axios.get("http://localhost:1000/api/bag",{headers:{Authorization:`Bearer ${token}`}})
        setProducts(data)
        setFlag(false)
        
    }
    catch(err)
    {
     const err2= err.response?.data?.massage
      console.log("err2 get:"+err2)
      if(err2==="no objects found")
      {
        setFlag(true)
        setProducts([])       
      }
    }
    }

    useEffect(() => {
      getBag()
    }, []);


    const itemTemplate = (item) => {
        return (
            <div className="flex flex-wrap p-2 align-items-center gap-3">
                <img className="w-4rem shadow-2 flex-shrink-0 border-round" src={`http://localhost:1000/${item.picture}`} alt={item.productName} />
                <div className="flex-1 flex flex-column gap-2 xl:mr-8">
                    <span className="font-bold">{item.productName}</span>
                    <div className="flex align-items-center gap-2">
                        <i className="pi pi-cart-arrow-down"></i>
                        <span>{item.amount}</span>
                    </div>
                </div>
                <span className="font-bold text-900">${item.totalPrice}</span>
                <span className="font-bold text-900"><Button onClick={()=>{deleteBagProduct(item.productId)}} icon="pi pi-times" rounded text raised severity="danger" aria-label="Cancel" /></span>

            </div>
        );
    };
    
    return (

        <div className="card xl:flex xl:justify-content-center">
            <OrderList  dataKey="id" value={products} onChange={(e) => setProducts(e.value)} itemTemplate={itemTemplate} header={flag===false?"My-Bag":"Your Bag iS Empty..."}></OrderList>
        </div>
    )
}
  
export default Cart