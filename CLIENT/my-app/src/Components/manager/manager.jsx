
import React, { useState, useEffect, useRef } from 'react';
import { classNames } from 'primereact/utils';
import { DataTable } from 'primereact/datatable';
import { Column } from 'primereact/column';
import { Toast } from 'primereact/toast';
import { Button } from 'primereact/button';
import { Toolbar } from 'primereact/toolbar';
import { IconField } from 'primereact/iconfield';
import { InputIcon } from 'primereact/inputicon';
import { RadioButton } from 'primereact/radiobutton';
import { InputNumber } from 'primereact/inputnumber';
import { Dialog } from 'primereact/dialog';
import { InputText } from 'primereact/inputtext';
import { Tag } from 'primereact/tag';
import  Axios  from 'axios';

 const Manager=()=> {
    let emptyProduct = {
        name: '',
        picture: null,
        isDairy: true,
        typeOfProduct: null,
        price: 10,
        isExist: true
    };

    const [products, setProducts] = useState(null);
    const [productDialog, setProductDialog] = useState(false);
    const [deleteProductDialog, setDeleteProductDialog] = useState(false);
    const [deleteProductsDialog, setDeleteProductsDialog] = useState(false);
    const [product, setProduct] = useState(emptyProduct);
    const [selectedProducts, setSelectedProducts] = useState(null);
    const [submitted, setSubmitted] = useState(false);
    const [globalFilter, setGlobalFilter] = useState(null);
    const toast = useRef(null);
    const dt = useRef(null);
    const [selectedFile, setSelectedFile] = useState(null);
    const [token,setToken]=useState(localStorage.getItem("token"))

    const getAllProducts=async()=>
    {

        try
        {
        const {data}=await Axios.get("http://localhost:1000/api/product")
        setProducts(data)
        
        }
        catch(err)
        {
          const err2=(err.response?.data?.massage)
          console.log(err2);
          console.log(err);
          if(err2==="no products found")
                setProduct([])
          
        }
    }




     const  createProduct=async()=>
        {
            console.log(product);
            try
            {

              const {data}=await Axios.post("http://localhost:1000/api/product",{name:product.name,price:product.price,picture:product.picture,typeOfProduct:product.typeOfProduct,isExist:product.isExist,isDairy:product.isDairy},{headers:{Authorization:`Bearer ${token}`}})
              console.log(data)   
              toast.current.show({ severity: 'success', summary: 'Successful', detail: 'Product Created', life: 3000 });
              setProduct(emptyProduct);
              setProductDialog(false);               
              
            }
            catch(err)
            {
                console.log(err.response?.data?.massage)
                const err2=err.response?.data?.massage
                if(err2==="there is allredy name like this change name")
                {
                        toast.current.show({severity:"error",summary:"Error",detail:err2, life: 5000 });
                        setProductDialog(true);
                        return;
                }
                else
                {
                        toast.current.show({severity:"error",summary:"Error",detail:err2, life: 5000 });
                        setProductDialog(false);
                }

            }
        }

    const  updateProduct=async()=>
    {
        console.log(product)
        try{
        const {data}=await Axios.put("http://localhost:1000/api/product",{id:product._id,name:product.name,price:product.price,picture:product.picture,typeOfProduct:product.typeOfProduct,isExist:product.isExist,isDairy:product.isDairy},{headers:{Authorization:`Bearer ${token}`}})
        console.log(data);
        toast.current.show({ severity: 'success', summary: 'Successful', detail: 'Product Updated', life: 3000 });
        setProduct(emptyProduct);
        setProductDialog(false);

        }
        catch(err)
        {
            console.log(err.response?.data?.massage)
            const err2=err.response?.data?.massage
            toast.current.show({severity:"error",summary:"Error",detail:err2, life: 5000 });

            if(err2==="you dont have permishen to do this functions")
            {
                setProductDialog(false);

            }
            else
                setProductDialog(true);
                        return;
                    

        }
    }
    
   const  deleteProduct1=async()=>
   {
    try
    {
    const {data}=await Axios.delete("http://localhost:1000/api/product",{data: { id: product._id },headers: { Authorization: `Bearer ${token}`}})
    console.log(data);
    toast.current.show({ severity: 'success', summary: 'Successful', detail: 'Product Deleted', life: 3000 });
    }
    catch(err)
    {
      console.log(err.response.data.massage)
      const err2=err.response.data.massage
        toast.current.show({severity:"error",summary:"Error",detail:err2, life: 5000 });

    }
   }

    useEffect(() => {
        getAllProducts()
    }, [product]);

    const formatCurrency = (value) => {
        return value.toLocaleString('en-US', { style: 'currency', currency: 'USD' });
    };

    const openNew = () => {
        setProduct(emptyProduct);
        setSubmitted(false);
        setProductDialog(true);
    };

    const hideDialog = () => {
        setSubmitted(false);
         setProductDialog(false);

    };

    const hideDeleteProductDialog = () => {
        setDeleteProductDialog(false);
    };



    const saveProduct = () => {
        setSubmitted(true);
        console.log(product);
        
        if (product.name.trim()) {
            let _products = [...products];
            let _product = { ...product };

            if (product._id) 
            {
              if (!product.price || !product.picture || !product.typeOfProduct) {
                     toast.current.show({severity:"error",summary:"Error",detail:"the fields price picture and typeOfProducts are required!!", life: 5000 });
                        return;
                    }
                updateProduct()

                const index = findIndexById(product._id);
                _products[index] = _product;
            } 
        else {
              if (!product.price || !product.picture || !product.typeOfProduct) {
                     toast.current.show({severity:"error",summary:"Error",detail:"the fields price picture and typeOfProducts are required!!", life: 5000 });
                        return;
                    }
            createProduct()

//יוצר מוצר חדש
                _product._id = createId();
                _product.picture = 'product-placeholder.svg';
                _products.push(_product);
            }
//סגירת הכל
            setProducts(_products);

        }


    };

    const editProduct = (product) => {
        setProduct({ ...product });
        setProductDialog(true);
    };

    const confirmDeleteProduct = (product) => {
        setProduct(product);
        setDeleteProductDialog(true);
    };
    const deleteProduct = () => {

       deleteProduct1()

        let _products = products.filter((val) => val.id !== product._id);

        setProducts(_products);
        setDeleteProductDialog(false);
        setProduct(emptyProduct);
    };

    const findIndexById = (id) => {
        let index = -1;

        for (let i = 0; i < products.length; i++) {
            if (products[i]._id === id) {
                index = i;
                break;
            }
        }

        return index;
    };

    const createId = () => {
        let id = '';
        let chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';

        for (let i = 0; i < 5; i++) {
            id += chars.charAt(Math.floor(Math.random() * chars.length));
        }

        return id;
    };

    const exportCSV = () => {
        dt.current.exportCSV();
    };

    const confirmDeleteSelected = () => {
        setDeleteProductsDialog(true);
    };

    const onCategoryChange = (e) => {
        let _product = { ...product };

        _product['typeOfProduct'] = e.value;
        setProduct(_product);
    };

    const onInputChange = (e, name) => {
        const val = (e.target && e.target.value) || '';
        let _product = { ...product };

        _product[`${name}`] = val;

        setProduct(_product);
    };

    const onInputNumberChange = (e, name) => {
        const val = e.value || 10;
        let _product = { ...product };

        _product[`${name}`] = val;

        setProduct(_product);
    };

    const leftToolbarTemplate = () => {
        return (
            <div className="flex flex-wrap gap-2">
                <Button label="New" icon="pi pi-plus" severity="success" onClick={openNew} />
            </div>
        )
    };


    const imageBodyTemplate = (rowData) => {
        return <img src={`http://localhost:1000/${rowData.picture}`} alt={rowData.picture} className="shadow-2 border-round" style={{ width: '64px' }} />;
    };

    const priceBodyTemplate = (rowData) => {
        return formatCurrency(rowData.price);
    };



    const statusBodyTemplate = (rowData) => {
        return <Tag  value={rowData.isExist?"isExist":"isNotExist"} severity={getSeverity(rowData)}></Tag>;
    };

    const actionBodyTemplate = (rowData) => {
        return (
            <React.Fragment>
                <Button icon="pi pi-pencil" rounded outlined className="mr-2" onClick={() => editProduct(rowData)} />
                <Button icon="pi pi-trash" rounded outlined severity="danger" onClick={() => confirmDeleteProduct(rowData)} />
            </React.Fragment>
        );
    };

    const getSeverity = (product) => {
        switch (product.isExist) {
            case true:
                return 'success';

            case false:
                return 'danger';

            default:
                return null;
        }
    };

const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
        const fileName = file.name;
        const imagePath = `prod/${fileName}`;

        setProduct((prevProduct) => ({
            ...prevProduct,
            picture: imagePath
        }));
    }
};

    const header = (
        <div className="flex flex-wrap gap-2 align-items-center justify-content-between">
            <h4 className="m-0">Manage Products</h4>
            <IconField iconPosition="left">
                <InputIcon className="pi pi-search" />
                <InputText type="search" onInput={(e) => setGlobalFilter(e.target.value)} placeholder="Search..." />
            </IconField>
        </div>
    );
    const productDialogFooter = (
        <React.Fragment>
            <Button label="Cancel" icon="pi pi-times" outlined onClick={hideDialog} />
            <Button label="Save" icon="pi pi-check" onClick={saveProduct} />
        </React.Fragment>
    );
    const deleteProductDialogFooter = (
        <React.Fragment>
            <Button label="No" icon="pi pi-times" outlined onClick={hideDeleteProductDialog} />
            <Button label="Yes" icon="pi pi-check" severity="danger" onClick={deleteProduct} />
        </React.Fragment>
    );


    return (
        <div>
            <Toast ref={toast} />
            <div className="card">
                <Toolbar className="mb-4" left={leftToolbarTemplate} /*right={rightToolbarTemplate}*/></Toolbar>

                <DataTable ref={dt} value={products} selection={selectedProducts} onSelectionChange={(e) => setSelectedProducts(e.value)}
                        dataKey="_id"  paginator rows={10} rowsPerPageOptions={[5, 10, 25]}
                        paginatorTemplate="FirstPageLink PrevPageLink PageLinks NextPageLink LastPageLink CurrentPageReport RowsPerPageDropdown"
                        currentPageReportTemplate="Showing {first} to {last} of {totalRecords} products" globalFilter={globalFilter} header={header}>

                    <Column field="name" header="Name" sortable style={{ minWidth: '16rem' }}></Column>
                    <Column field="picture" header="Image" body={imageBodyTemplate}></Column>
                    <Column field="price" header="Price" body={priceBodyTemplate} sortable style={{ minWidth: '8rem' }}></Column>
                    <Column field="typeOfProduct" header="Category" sortable style={{ minWidth: '10rem' }}></Column>
                    <Column field="isExist" header="Status" body={statusBodyTemplate} sortable style={{ minWidth: '12rem' }}></Column>
                    <Column field="isDairy" header="isDairy"  sortable style={{ minWidth: '12rem' }}></Column>
                    <Column body={actionBodyTemplate} exportable={false} style={{ minWidth: '12rem' }}></Column>
                </DataTable>
            </div>

            <Dialog visible={productDialog} style={{ width: '32rem' }} breakpoints={{ '960px': '75vw', '641px': '90vw' }} header="Product Details" modal className="p-fluid" footer={productDialogFooter} onHide={hideDialog}>
            {product.picture && <img src={`http://localhost:1000/${product.picture}`} alt={product.picture} className="product-image block m-auto pb-3"  style={{ width: "200px", height: "200px" }}/>}
                <div className="field">
                    <label htmlFor="name" className="font-bold">
                        Name
                    </label>
                    <InputText id="name" value={product.name} onChange={(e) => onInputChange(e, 'name')} required autoFocus className={classNames({ 'p-invalid': submitted && !product.name })} />
                    {submitted && !product.name && <small className="p-error">Name is required.</small>}
                </div  >
                <div className="field">                
                <label className="custom-file-upload">
                    <input  type="file" onChange={handleImageUpload} style={{ display: 'none' }} />
                    <span className="p-button p-component">Upload Picture</span>
                </label>
                </div>
                <div className="field">
                    <label htmlFor="isDairy" className="font-bold">
                        isDairy
                    </label>
                    <InputText id="isDairy" value={product.isDairy} onChange={(e) => onInputChange(e, 'isDairy')} required rows={3} cols={20} />
                </div>
                    <div className="field">
                    <label htmlFor="IsExist" className="font-bold">
                        isExist
                    </label>
                    <InputText  id="IsExist" body={statusBodyTemplate} value={product.isExist} onChange={(e) => onInputChange(e, 'isExist')} required rows={3} cols={20} />
                </div>
                <div className="field">
                    <label className="mb-3 font-bold">Category</label>
                    <div className="formgrid grid">
                        <div className="field-radiobutton col-6">
                            <RadioButton inputId="category1" name="category" value="ice-cream" onChange={onCategoryChange} checked={product.typeOfProduct === 'ice-cream'}  />
                            <label htmlFor="category1">ice-cream</label>
                        </div>
                        <div className="field-radiobutton col-6">
                            <RadioButton inputId="category2" name="category" value="shake" onChange={onCategoryChange} checked={product.typeOfProduct === 'shake'} />
                            <label htmlFor="category2">shake</label>
                        </div>
                        <div className="field-radiobutton col-6">
                            <RadioButton inputId="category3" name="category" value="bio" onChange={onCategoryChange} checked={product.typeOfProduct === 'bio'} />
                            <label htmlFor="category3">bio</label>
                        </div>
                        <div className="field-radiobutton col-6">
                            <RadioButton inputId="category3" name="category" value="vafel-belgi" onChange={onCategoryChange} checked={product.typeOfProduct === 'vafel-belgi'} />
                            <label htmlFor="vafel-belgi">vafel-belgi</label>
                        </div>
                        <div className="field-radiobutton col-6">
                            <RadioButton inputId="category3" name="category" value="krep" onChange={onCategoryChange} checked={product.typeOfProduct === 'krep'} />
                            <label htmlFor="category3">krep</label>
                        </div>
                                                <div className="field-radiobutton col-6">
                            <RadioButton inputId="category3" name="category" value="hot-drinks" onChange={onCategoryChange} checked={product.typeOfProduct === 'hot-drinks'} />
                            <label htmlFor="category3">hot-drinks</label>
                        </div>
                                                <div className="field-radiobutton col-6">
                            <RadioButton inputId="category3" name="category" value="ice-coffy" onChange={onCategoryChange} checked={product.typeOfProduct === 'ice-coffy'} />
                            <label htmlFor="category3">ice-coffy</label>
                        </div>
                        <div className="field-radiobutton col-6">
                            <RadioButton inputId="category4" name="category" value="frozen" onChange={onCategoryChange} checked={product.typeOfProduct === 'frozen'} />
                            <label htmlFor="category4">frozen</label>
                        </div>
                    </div>
                </div>
                <div className="formgrid grid">
                    <div className="field col">
                        <label htmlFor="price" className="font-bold">
                            Price
                        </label>
                        <InputNumber  id="price" value={product.price} onValueChange={(e) => onInputNumberChange(e, 'price')} mode="currency" currency="USD" locale="en-US"  />
                    </div>
                </div>
            </Dialog>

            <Dialog visible={deleteProductDialog} style={{ width: '32rem' }} breakpoints={{ '960px': '75vw', '641px': '90vw' }} header="Confirm" modal footer={deleteProductDialogFooter} onHide={hideDeleteProductDialog}>
                <div className="confirmation-content">
                    <i className="pi pi-exclamation-triangle mr-3" style={{ fontSize: '2rem' }} />
                    {product && (
                        <span>
                            Are you sure you want to delete <b>{product.name}</b>?
                        </span>
                    )}
                </div>
            </Dialog>
        </div>
    );
}
export default Manager