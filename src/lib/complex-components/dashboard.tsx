import {Ellipsis,  ListFilter, PanelTop, Pen, ReceiptIcon, Search, Settings,  Trash,  UsersRound, X } from "lucide-react"
import React, { useState } from "react"
import CommonInput from "../shared-components/input/commonInput"
import CommonCards from "../shared-components/cards/commonCards"
import CommonButton from "../shared-components/button/commonButton"
import CommonProgress from "../shared-components/progress/commonProgress"
import CommonTabs from "../shared-components/tabs/commonTabs"
import { useDeleteProductMutation,useCreateProductMutation, useGetProductQuery, useUpdateProductMutation, type Product } from "../redux/productApi";
import CommonTable from "../shared-components/table/commonTable"
import CommonPopover from "../shared-components/popover/commonPopover"
import CommonDialog from "../shared-components/dialog/commonDialog"
import CommonLabel from "../shared-components/label/commonLabel"
import CommonTextarea from "../shared-components/textarea/commonTextarea"
import { ShowToast } from "../shared-components/toasts/commonToast"
import CommonAlertDialog from "../shared-components/alert-dialog/commonAlertDialog"
const Dashboard:React.FC = () => {
  const [activeTab,setActiveTab] = useState("items")//default tab is items  
  const [openDialog,setOpenDialog] = useState(false) //for edit table
  const [openDeleteDialog,setOpenDeleteDialog] = useState(false) //for delete table
  const [opencreateDialog, setOpencreateDialog] = useState(false) //for create table
  const [selectedProduct,setSelectedProduct] = useState<Product| null>(null) //update product using rtk query
  const [selectedDetailedProduct,setSelectedDetailedProduct] = useState<Product| null>(null) //show selected product details
  const { data:products = [], isLoading,isError } = useGetProductQuery(); //fetch products from api using rtk query
  const [updateProduct] = useUpdateProductMutation() //mutation hook for update 
  const [deleteProduct] = useDeleteProductMutation() //mutation hook for delete
  const [newProduct, setNewProduct] = useState<Partial<Product>> ({
    name: "",
    description: "",
    price: 0,
    currency: "",
    stock: 0,
    sku: "",
    category: "",
    brand: "",
    url: "",
  }); 
  const [createProduct] = useCreateProductMutation() //mutation hook for create 

  //for handle create items
  const handleCreateProduct = (field: keyof Product)=>(e:React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>)=>{
    const value = e.target.value;;
    setNewProduct((prev) => ({ ...prev, [field]: value }));
  } 


  //for handle delete
  const handleConfirmDelete = async (id: number)=> {
    try {
      await deleteProduct(id).unwrap();
      setOpenDeleteDialog(false); //close delete dialog
      ShowToast({        
        type: "success",
        title: "Product deleted",
        description: 'Product has been deleted successfully.' 
      });     
    } catch (error) {
      ShowToast({        
        type: "error",
        title: "Error deleting product",
        description: "Failed to delete product. Please try again." 
      });     
      console.error("Error deleting product:", error);
    }
  };

  //cancel delete handler
  const handleCancelDelete = ()=>{
    setOpenDeleteDialog(false); //close delete dialog
  };

  //for handle update
  //field: keyof Product → ensures only valid fields of Product can be updated.
const handleInputChange = (field: keyof Product) =>
  (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const value = e.target.value;
    setSelectedProduct((prev) =>
      prev ? { ...prev, [field]: value as number | string } : prev
    );
  };

  //define table columns
  const columns = [
    {    
      key: "name",
      header: "Name",
      render: (row:Product) => row.name,
    },
    {     
      key: "description",
      header: "Description",
      render: (row:Product) => row.description,
    },
    {
      key: "price",
      header: "Price",
      render: (row:Product) => row.price,
    },
    {
      key: "currency",
      header: "Currency",
      render: (row:Product) => row.currency,
    },
    {
      key: "stock",
      header: "Stock",
      render: (row:Product) => row.stock,
    },
    {
      key: "sku",
      header: "SKU",
      render: (row:Product) => row.sku,
    },
    {
      key: "category",
      header: "Category",
      render: (row:Product) => row.category,
    },
    {
      key: "brand",
      header: "Brand",
      render: (row:Product) => row.brand,
    },
    {
      key: "action",
      header: "Action",
      render: (_row: Product)=>(
        <>
        <CommonPopover className="w-[80px] border-none shadow-none p-0"        
        trigger = {
          <CommonButton className="bg-white text-black hover:bg-gray-50">
            <Ellipsis className="cursor-pointer"/>

          </CommonButton> 
        }

        content= {
          <div className="flex flex-col gap-[2px]">
            <CommonButton
            className="bg-blue-900 text-white hover:bg-blue-900 h-[40px] w-[100px] cursor-pointer text-[16px]"
            icon={<Pen />}
            title="Edit"
            onClick={()=>{
              setSelectedProduct(_row); //set current row data
              setOpenDialog(true); //open dialog
            }}
            ></CommonButton>
            {/* delete button with alert dialog */}
            <CommonAlertDialog className="w-[400px] flex flex-col items-center"
            open={openDeleteDialog}
            onOpenChange={setOpenDeleteDialog}
            trigger={
            <CommonButton
            className="bg-red-600 text-white hover:bg-red-600 h-[40px] w-[100px] cursor-pointer text-[16px]"            
            icon={<Trash />} 
            title="Delete"
            onClick={()=>setOpenDeleteDialog(true)}></CommonButton>
            }
            title="Confirm Delete"
            description="Are you sure you want to delete this product?"  
            >
              <div className="mt-[20px] flex gap-[80px]">
             <CommonButton className="bg-red-600 text-white hover:bg-red-600 h-[40px] w-[100px] cursor-pointer text-[16px]"
              title="Delete"
              onClick={()=>handleConfirmDelete(_row.id)}
              />
            <CommonButton className="bg-gray-300 text-black hover:bg-gray-300 h-[40px] w-[100px] cursor-pointer text-[16px]"
            title="Cancel" onClick={handleCancelDelete} />
            </div>
            </CommonAlertDialog>
            
            <CommonButton
            className="bg-green-500 text-white hover:bg-green-500 h-[40px] w-[100px] cursor-pointer text-[16px]"            
            title="Detail"
            onClick={()=>{
              setSelectedDetailedProduct(_row); //set current row data
            }}
            icon={<ReceiptIcon size="16px" />}
            ></CommonButton>
            
          </div>
        }
        ></CommonPopover>
        {/* create product with dialog */}
        <CommonDialog
        open = {opencreateDialog}
        onOpenChange={setOpencreateDialog} 
        title="Create New Product"
        description="Enter the new product details"
        content = {
          <>
              <div className="grid grid-cols-[140px_1fr] gap-y-4 gap-x-0">
                <CommonLabel label="Name:" />
                <CommonInput placeholder="Product Name" value={newProduct.name || ""} onChange={handleCreateProduct("name")} />

                <CommonLabel label="Description:" />
                <CommonTextarea placeholder="Product Description" value={newProduct.description || ""} onChange={handleCreateProduct("description")} />

                <CommonLabel label="Price:" />
                <CommonInput placeholder="Product Price" value={newProduct.price || ""} onChange={handleCreateProduct("price")} />

                <CommonLabel label="Currency:" />
                <CommonInput placeholder="Product Currency" value={newProduct.currency || ""} onChange={handleCreateProduct("currency")} />

                <CommonLabel label="Stock:" />
                <CommonInput placeholder="Product Stock" value={newProduct.stock || ""} onChange={handleCreateProduct("stock")} />
                
                <CommonLabel label="SKU:" />
                <CommonInput placeholder="Product SKU" value={newProduct.sku || ""} onChange={handleCreateProduct("sku")} />
                <CommonLabel label="Category:" />
                <CommonInput placeholder="Product Category" value={newProduct.category || ""} onChange={handleCreateProduct("category")} />

                <CommonLabel label="Brand:" />
                <CommonInput placeholder="Product Brand" value={newProduct.brand || ""} onChange={handleCreateProduct("brand")} />
              </div>

              <div className="flex gap-[28px] mt-[20px]">
                <CommonButton className="bg-red-600 text-white hover:bg-red-600 h-[40px] w-[100px] cursor-pointer text-[16px]"
                title="Cancel"           
                onClick={()=>setOpencreateDialog(false)}
                />
                <CommonButton className="bg-green-800 text-white hover:bg-green-800 h-[40px] w-[100px] cursor-pointer text-[16px]"
                title="Create" 
                     onClick={async () => {
            try {
              await createProduct(newProduct).unwrap();
              setOpencreateDialog(false);
              setNewProduct({});
              ShowToast({
                type: "success",
                title: "Product Created",
                description: "New product added successfully.",
                showTime: true,
              });
            } catch (error) {
              ShowToast({
                type: "error",
                title: "Error Creating Product",
                description: "Failed to create product. Please try again.",
                showTime: true,
              });
              console.error("Error creating product:", error);
             }
            }}              
            />
            </div>
          </>
        }
        />
        {/* dialog for edit table */}
        <CommonDialog       
        open = {openDialog}
        onOpenChange={setOpenDialog}
        title="Edit Product"
        description="Edit the product details"
        content={
          <>
          {/* grid-cols-[120px_1fr] → column 1 is fixed 120px, column 2 takes the rest.
              gap-y-3 → spacing between rows.
              gap-x-2 → spacing between label & input. */}
            <div className="grid grid-cols-[140px_1fr] gap-y-4 gap-x-0"> 
                <CommonLabel label="Name:" />
                <CommonInput placeholder="Product Name" value={selectedProduct?.name || ""} onChange={handleInputChange("name")} />

                <CommonLabel label="Description:" />
                <CommonTextarea placeholder="Product Description" value={selectedProduct?.description || ""} onChange={handleInputChange("description")} />

                <CommonLabel label="Price:" />
                <CommonInput placeholder="Product Price" value={selectedProduct?.price || ""} onChange={handleInputChange("price")} />

                <CommonLabel label="Currency:" />
                <CommonInput placeholder="Product Currency" value={selectedProduct?.currency || ""} onChange={handleInputChange("currency")} />

                <CommonLabel label="Stock:" />
                <CommonInput placeholder="Product Stock" value={selectedProduct?.stock || ""} onChange={handleInputChange("stock")} />

                <CommonLabel label="SKU:" />
                <CommonInput placeholder="Product SKU" value={selectedProduct?.sku || ""} onChange={handleInputChange("sku")} />

                <CommonLabel label="Category:" />
                <CommonInput placeholder="Product Category" value={selectedProduct?.category || ""} onChange={handleInputChange("category")} />

                <CommonLabel label="Brand:" />
                <CommonInput placeholder="Product Brand" value={selectedProduct?.brand || ""} onChange={handleInputChange("brand")} />

                <CommonLabel label="Url:" />
                <CommonInput placeholder="Product Url" value={selectedProduct?.url || ""} onChange={handleInputChange("url")} />
          </div>

            <div className="flex gap-[24px] mt-[20px] ">
          <CommonButton className="bg-red-700 text-white w-[100px] h-[40px] text-[16px] cursor-pointer hover:bg-red-800" onClick={()=>{
                setSelectedProduct(null); //reset selected product
                setOpenDialog(false); //close dialog
          }}>Cancel</CommonButton>
          <CommonButton className="bg-blue-700 text-white w-[100px] h-[40px] text-[16px] cursor-pointer hover:bg-blue-800" onClick={async()=>{
            if(selectedProduct){
              try{
                await updateProduct(selectedProduct).unwrap();
                setOpenDialog(false); //close dialog   
                //show success toast with local time
                ShowToast({
                  type: "success",
                  title:"Product Updated",
                  description: "The product was successfully updated", 
                  // + new Date().toLocaleString()
                  showTime: true,
                });             
              }catch(error){
                console.error("Error updating product:", error);
                //show error toast with local time
                ShowToast({
                  type: "error",
                  title:"Error Updating Product",
                  description: "Something went wrong while updating the product", 
                  // + new Date().toLocaleString()
                  showTime: true,
                });             
              }
            }
          }}>Save</CommonButton>
      </div>
          </>
        }        
        ></CommonDialog>          
        </>      
      )         
    }
  ];

  if(isLoading) return <p>Loading....</p>
  if(isError) return <p>Error fetching products....</p>
  return (
    <>
    {/* for whole page */}
      <div className="max-w-[1920px] flex min-h-screen">
        {/* aside bar */}
        <aside className="w-[55px] bg-white flex flex-col justify-between items-center laptop:bg-blue-500 "> 
          {/* top icon */}
          <div className="flex flex-col gap-[32px] py-[32px]">
          <PanelTop className="w-[45px] h-[45px] text-black hover:text-[#FAFAFA] hover:bg-[#071487] rounded-full p-2 cursor-pointer"/>
          <UsersRound className="w-[45px] h-[45px] p-2 opacity-50"/>   
          </div>
          {/* bottom icon */}
          <div className="py-[32px]">
            <Settings className="w-[45px] h-[45px] p-[8px] opacity-50"/>
          </div>
        </aside>

        {/* main content*/}
        <div className="flex-1">
          {/* top bar */}          
          <div className="h-[88px] p-[24px] w-full max-w-[1864px] mx-auto flex justify-between items-center">
            <p className="text-gray-500">Dashboard {">"} Items</p>
            <div className="flex items-center gap-[16px]">
              <CommonInput 
              className="placeholder:font-normal"
                placeholder="Search ...." 
                icons={<Search className="w-[20px] h-[20px] text-gray-500" />} 
              />
              <Settings className="w-[45px] h-[45px] p-[8px] opacity-50 bg-white rounded-full border border-gray-400 cursor-pointer"/>
            </div>
          </div>
          {/* for whole main bar including rightside content */}
          <div className="w-full max-w-[1864px] h-[902px] flex">
            {/* excluding rightside content */}
            <div className=" max-w-[1234px] h-[902px] flex flex-col gap-[32px] p-[24px] flex-1 overflow-y-auto">
              {/* for cards */}
              <div className="w-[1186px] flex flex-wrap gap-[24px]">
                {/* card 1 */}
                <div className="w-[542px] ">
                  <CommonCards className=" border rounded-2xl flex flex-col gap-[4px] min-h-[146px] p-0"
                    title=" Your Items"
                    titleClassName="text-[24px] font-semibold"
                    description={
                    <>
                      Introducing Our Dynamic Orders Dashboard for <br/>Seamless Management and Insightful Analysis.
                    </>                                        
                    }
                    descriptionClassName="text-[14px] font-normal text-gray-500"
                    footer={
                      <CommonButton                       
                        title="Create New Item"
                        className="bg-[#071487] text-white w-[142px] h-[40px] rounded-[6px] font-medium text-[14px] cursor-pointer hover:bg-blue-9000"
                        onClick={()=>{
                          setOpencreateDialog(true);
                          // setSelectedProduct(null);
                        }}
                      />
                    }
                    > 
                  </CommonCards>
                </div>  

                {/*card 2*/}
                <div className="w-[268px]">
                  <CommonCards
                  className="border rounded-2xl flex flex-col gap-[8px] min-h-[146px] p-0"                  
                  title="Total Items"
                  titleClassName="text-[14px] font-normal text-black mt-[10px] "
                  description={
                    <div className="flex flex-col gap-[8px]">
                    <h5 className="text-[24px] font-semibold text-black">$1,329</h5>
                    <p className="text-[14px] font-normal text-gray-500">+25% from last week</p>
                    </div>
                  }
              
                  footer = {
                 <CommonProgress value={50} className="h-[17px] rounded-[8px]  w-[236px]"/>  
                  }
                   />
                </div>

                {/* card 3*/}
                   <div className="w-[268px]">
                  <CommonCards
                  className="border rounded-2xl flex flex-col gap-[8px] min-h-[146px] p-0"                  
                  title="Total Users"
                  titleClassName="text-[14px] font-normal text-black mt-[10px] "
                  description={
                    <div className="flex flex-col gap-[8px]">
                    <h5 className="text-[24px] font-semibold text-black">$1,329</h5>
                    <p className="text-[14px] font-normal text-gray-500">+25% from last week</p>
                    </div>
                  }              
                  footer = {
                 <CommonProgress value={50} className="h-[17px] rounded-[8px]  w-[236px]"/>  
                  }
                   />
                </div>
              </div>

              {/*tabs*/}
              <div className="h-[45px] flex items-center justify-between">
                <CommonTabs
                defaultValue="items"
                tabs={["Items","Month","Year"]}
                activeTab={activeTab}
                onChange={setActiveTab}
                
                ></CommonTabs>
                <CommonButton 
                title="Filter" icon={<ListFilter/>}
                className="w-[68px] h-[25px] font-medium  text-black hover:text-black hover:bg-white cursor-pointer rounded-none bg-white"
                />
              </div>

              {/*table*/}
              <div className="min-h-[343px] shadow-2xl rounded-[6px] bg-white p-[24px]">
                <p className="text-[24px] font-bold">Items</p>
                <p className="text-[14px] font-normal text-gray-500">Recent items from your online store</p>
                <CommonTable
                 data={products}
                 columns={columns}></CommonTable>
                 
              </div>
              
            </div>           
         {/* rightside content */}
         {selectedDetailedProduct && (
          <div className="w-[620px] h-[749px] bg-transparent px-[24px] flex flex-col justify-center">
      <div className="w-full h-full shadow-2xl rounded-[6px] bg-white p-[24px]">
        
        {/* Header Section */}
        <div className="flex items-center justify-between  ">
          {/* Left side - Texts */}
          <div className="flex flex-col">
            <p className="text-[24px] font-medium">Product Details</p>
            <p className="text-[14px] font-normal text-gray-500">
              Recent orders from your online store</p> {/*Added leading-tight to the text lines for neat spacing. */}
          </div>

          {/* Right side - 3-dot icon vertically centered */}
          <div className="flex flex-col justify-center">
            <X className="cursor-pointer" onClick={()=>{
              setSelectedDetailedProduct(null); //close modal
            }}/>
          </div>
        </div>
        <p className="text-[14px] font-semibold mt-[16px]">Order Details</p>
        {/* inner content */}
        <div className="border-t-[1px] mt-[16px] border-gray-400 grid grid-cols-[140px_1fr] gap-y-4 gap-x-0 pt-[16px]">
         
            <CommonLabel label="Name:"/>
            <CommonInput value={selectedDetailedProduct.name} placeholder={"Enter name"} readonly={true}  />  

            <CommonLabel label="Description:"/>
            <CommonTextarea value={selectedDetailedProduct.description} placeholder={"Enter description"} readonly={true} />
          
            <CommonLabel label="Price:"/>
            <CommonInput value={selectedDetailedProduct.price} placeholder={"Enter price"} readonly={true} /> 
          
            <CommonLabel label="Currency:"/>
            <CommonInput value={selectedDetailedProduct.currency} placeholder={"Enter currency"} readonly={true} />

            <CommonLabel label="Stock:"/>
            <CommonInput value={selectedDetailedProduct.stock} placeholder={"Enter stock"} readonly={true} />          
          
            <CommonLabel label="SKU:"/>
            <CommonInput value={selectedDetailedProduct.sku} placeholder={"Enter sku"} readonly={true} />  

            <CommonLabel label="Category:"/>
            <CommonInput value={selectedDetailedProduct.category} placeholder={"Enter category"} readonly={true} />  
         
            <CommonLabel label="Brand:"/>
            <CommonInput value={selectedDetailedProduct.brand} placeholder={"Enter brand"} readonly={true} />  
        
            <CommonLabel label="URL:" />
            <a
              href={selectedDetailedProduct.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 underline" 
            >
              {selectedDetailedProduct.url}
            </a>   
                
        <div>
       </div>          
      </div>
      </div>
     </div>    
     )}        
   </div>         
  </div>        
 </div>
    </>
  )
} 
export default Dashboard
