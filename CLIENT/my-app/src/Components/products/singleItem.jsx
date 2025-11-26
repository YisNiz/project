import { Card } from 'primereact/card';
import { Button } from 'primereact/button';
import { useNavigate, useParams } from 'react-router-dom';
import { useState } from 'react';
import { useEffect } from 'react';
import  Axios  from 'axios';
import { InputNumber } from 'primereact/inputnumber';
import { Link } from 'react-router-dom';
import { Message } from 'primereact/message';
import Products from '../products/products';
const SingleItem=()=> {
   const navigate=useNavigate()

    const [value3, setValue3] = useState(1);
    const [data, setData] = useState();
    const [allProducts, setAllProducts] = useState([]);
    const [product, setProduct] = useState({});
    const [err1, setErr1] = useState(null);
    const { id } = useParams();
    const[token,setToken]=useState(localStorage.getItem("token"))
    const[flag1,setFlag1] =useState(false)
    const[flag2,setFlag2] =useState(false)


  const addToBag=async()=>
  {

      try{
        const { data } = await Axios.post("http://localhost:1000/api/bag",{productId:id, amount:value3},{headers:{Authorization:`Bearer ${token}`}})
        console.log(data)
         }
      catch(err){
 
        
           console.log(err.response?.data?.massage)
           const err2= err.response?.data?.massage
           console.log(err2)
            
            if(err.response.data.massage==="the token didnt execute whit the program password or the token is invalid")
               setFlag1(true)
            if(err.response.data.massage==="too many products")
               setFlag2(true)
              //לדאוג לזה שאם הורדתי מספר מוצרים בעגלה זה יפסיק את הודעת השגיאה           
      }
  }

  const getProducts = async () => {
    try {
      const { data } = await Axios.get("http://localhost:1000/api/product");

      setAllProducts(data);
    } catch (err) {
      setErr1("שגיאה בהבאת מוצרים "+err );
    }
  };

  const findOne = () => {
    const found = allProducts.find((p) => p._id.toString() === id);
    if (found) {
      setProduct(found);
    } else {
      setErr1("לא נמצא מוצר עם id: " + id);
    }
  };

  useEffect(() => {
    getProducts();
  }, [id]);

  useEffect(() => {
    {
      findOne();
    }
  }, [allProducts]);

  useEffect(() => {
    {
      if(value3==null || value3==="")
        setValue3(1)
    }
  }, [value3]);

    const header = (
      <>
     <img src={`http://localhost:1000/` + product.picture} />
     </>
    );
    const footer = (
        
         <div className="card flex justify-content-center gap-3 ">

          <Button label="Add to bag" onClick={addToBag} disabled={product.isExist?false:true}/>
            <InputNumber className="font-bold"  value={value3} onValueChange={(e) =>setValue3(e.value)} showButtons min={1} max={20} />
            
        </div>
        
        
   
    );

    return (
        <div className="card flex justify-content-center">
        <Card title={product.name} subTitle={product.typeOfProduct} footer={footer} header={header} className="md:w-30rem">
          {product.isExist?<p className="m-0">{`the `+product.name+` is exist`}</p>:<p className="m-0" >{`the `+product.name+` is not exist`}</p>} 
          {flag1===true?<Message severity="error" style={{marginTop:"10px"}}text={<Link to="../login" style={{color:"red",fontSize:"17px"}}>you need to login first!!</Link>}/>:<></>}
          {flag2===true?<Message severity="error" style={{marginTop:"10px",marginBottom:"10px"}} text="you can not have more than 20 items in your bag!!"/>:<></>}

          <div className="card flex justify-content-end">
          {product.isDairy?<Button label="Dairy" severity="info"  disabled/>:<Button label="Parve." severity="warning"  disabled/>} 
         </div>
         <span className="text-2xl font-semibold">${product.price}</span>

        </Card>
        </div>

    )
}
export default SingleItem