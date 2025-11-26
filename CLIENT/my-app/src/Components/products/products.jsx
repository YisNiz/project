import { useState, useEffect } from 'react';
import { Button } from 'primereact/button';
import { DataView, DataViewLayoutOptions } from 'primereact/dataview';
import { Rating } from 'primereact/rating';
import { Tag } from 'primereact/tag';
import { classNames } from 'primereact/utils';
import Axios from "axios"
import { Link, useNavigate} from "react-router-dom"

const  Products= () => {
        const [layout, setLayout] = useState('grid');
        const [product,setProduct]=useState([])
        const [err2,setErr2]=useState()
        const[token,setToken]=useState(localStorage.getItem("token"))


    const addToBag=async(id)=>
     {

      try{
        const { data } = await Axios.post("http://localhost:1000/api/bag",{productId:id, amount:1},{headers:{Authorization:`Bearer ${token}`}})
        console.log(data)
         }
      catch(err){
        console.log(err)        
           console.log(err.response?.data?.massage)
        //    const err2= err.response?.data?.massage
        //    console.log(err2)
            
            if(err.response.data.massage==="the token didnt execute whit the program password or the token is invalid")
            {
              alert("you need to login first!!")
              navigate=useNavigate()
              navigate('../login')
            }
    

            if(err.response.data.massage==="too many products")
            {
              alert("you can not have more than 20 items in your bag!!")
            }
      }
     }

            const getProducts=async()=>
            {
            try{
            const {data}=await Axios.get("http://localhost:1000/api/product")
            setProduct(data)
            }
            catch(err){
                setErr2(err)
                console.log(err2.response?.data?.massage)            
            }
        }
            useEffect(()=>
            {
                getProducts()
            },[])

    const getSeverity = (product) => {
        switch (product.inventoryStatus) {
            case 'INSTOCK':
                return 'success';

            case 'LOWSTOCK':
                return 'warning';

            case 'OUTOFSTOCK':
                return 'danger';

            default:
                return null;
        }
    };


    const listItem = (product, index) => {
        return (
            <div className="col-12" key={product._id}>
                <div className={classNames('flex flex-column xl:flex-row xl:align-items-start p-4 gap-4', { 'border-top-1 surface-border': index !== 0 })}>
                   <Link to={`/products/`+product._id}><img className="border-circle w-9 sm:w-16rem xl:w-10rem shadow-2 block xl:block mx-auto border-round" src={`http://localhost:1000/` + product.picture} alt={product.name} /></Link>
                    <div className="flex flex-column sm:flex-row justify-content-between align-items-center xl:align-items-start flex-1 gap-4">
                        <div className="flex flex-column align-items-center sm:align-items-start gap-3">
                            <div className="text-2xl font-bold text-900">{product.name}</div>
                            <Rating value={product.rating} readOnly cancel={false}></Rating>
                            <div className="flex align-items-center gap-3">
                                <span className="flex align-items-center gap-2">
                                    <i className="pi pi-tag"></i>
                                    <span className="font-semibold">{product.typeOfProduct}</span>
                                </span>
                                <Tag value={product.inventoryStatus} severity={getSeverity(product)}></Tag>
                            </div>
                        </div>
                        <div className="flex sm:flex-column align-items-center sm:align-items-end gap-3 sm:gap-2">
                            <span className="text-2xl font-semibold">${product.price}</span>
                            <Button icon="pi pi-shopping-cart"onClick={()=>{addToBag(product._id)}} className="p-button-rounded" disabled={product.isExist?false:true}></Button>
                        </div>
                    </div>
                </div>
            </div>
        );
    };

    const gridItem = (product) => {
        return (
           <div className="col-12 sm:col-6 lg:col-12 xl:col-4 p-2" key={product._id}>
                <div className="p-4 border-1 surface-border surface-card border-round">
                    <div className="flex flex-wrap align-items-center justify-content-between gap-2">
                        <div className="flex align-items-center gap-2">
                            <i className="pi pi-tag"></i>
                            <span className="font-semibold">{product.typeOfProduct}</span>
                        </div>
                        <Tag value={product.inventoryStatus} severity={getSeverity(product)}></Tag>
                    </div>
                    <div className="flex flex-column align-items-center gap-3 py-5">
                       <Link  to={`/products/`+product._id} className='flex justify-content-center'><img className="border-circle w-9 shadow-2 border-round" src={`http://localhost:1000/` + product.picture} alt={product.name}/></Link>
                        <div className="text-2xl font-bold">{product.name}</div>
                        <Rating value={product.rating} readOnly cancel={false}></Rating>
                    </div>
                    <div className="flex align-items-center justify-content-between">
                        <span className="text-2xl font-semibold">${product.price}</span>
                        <Button icon="pi pi-shopping-cart"onClick={()=>{addToBag(product._id)}} className="p-button-rounded" disabled={product.isExist?false:true}></Button>
                    </div>
                </div>
            </div>
           
        );
    };

    const itemTemplate = (product, layout, index) => {
        if (!product) {
            return;
        }

        if (layout === 'list') return listItem(product, index);
        else if (layout === 'grid') return gridItem(product);
    };

    const listTemplate = (products, layout) => {
        return <div className="grid grid-nogutter">{product.map((product, index) => itemTemplate(product, layout, index))}</div>;
    };

    const header = () => {
        return (
            <div className="flex justify-content-end">
                <DataViewLayoutOptions layout={layout} onChange={(e) => setLayout(e.value)} />
            </div>
        );

    };

    return (
        <div className="card">
            <DataView value={product} listTemplate={listTemplate} layout={layout} header={header()} />
        </div>
    )

}

export default Products