import { Ellipsis, ListFilter, Menu, PanelTop, Pen, ReceiptIcon, Search, Settings, Trash, UsersRound, X } from "lucide-react"
import React, { useState } from "react"
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import CommonInput from "../shared-components/input/commonInput"
import CommonCards from "../shared-components/cards/commonCards"
import CommonButton from "../shared-components/button/commonButton"
import CommonProgress from "../shared-components/progress/commonProgress"
import CommonTabs from "../shared-components/tabs/commonTabs"
import { useDeleteProductMutation, useCreateProductMutation, useGetProductQuery, useUpdateProductMutation, type Product } from "../redux/productApi";
import CommonTable from "../shared-components/table/commonTable"
import CommonPopover from "../shared-components/popover/commonPopover"
import CommonDialog from "../shared-components/dialog/commonDialog"
import CommonLabel from "../shared-components/label/commonLabel"
import CommonTextarea from "../shared-components/textarea/commonTextarea"
import { ShowToast } from "../shared-components/toasts/commonToast"
import CommonAlertDialog from "../shared-components/alert-dialog/commonAlertDialog"


// Define validation schema for create/edit product form
const productSchema = z.object({
  name: z.string().min(2, "Name is required and must be at least 2 characters."),
  description: z.coerce.string().min(5, "Description must be at least 5 characters."),
  price: z.preprocess(
    (val) => Number(val),
    z.number().positive("Price must be a positive number")
  ),
  currency: z.string().min(1, "Currency is required."),
  stock: z.preprocess(
    (val) => Number(val),
    z.number().nonnegative("Stock cannot be negative")
  ),
  sku: z.string().min(2, "SKU is required."),
  category: z.string().min(2, "Category is required."),
  brand: z.string().min(2, "Brand is required."),
  url: z.string().url("Must be a valid URL"),
});

// Type inference for form
type ProductFormData = z.infer<typeof productSchema>;



const Dashboard: React.FC = () => {
  const [showSidebar, setShowSidebar] = useState(false) //for menu
  const [activeTab, setActiveTab] = useState("items")//default tab is items  
  const [openDialog, setOpenDialog] = useState(false) //for edit table
  const [openDeleteDialog, setOpenDeleteDialog] = useState(false) //for delete table
  const [opencreateDialog, setOpencreateDialog] = useState(false) //for create table
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null) //update product using rtk query
  const [selectedDetailedProduct, setSelectedDetailedProduct] = useState<Product | null>(null) //show selected product details
  const { data: products = [], isLoading, isError } = useGetProductQuery(); //fetch products from api using rtk query
  const [updateProduct] = useUpdateProductMutation() //mutation hook for update 
  const [deleteProduct] = useDeleteProductMutation() //mutation hook for delete
  // const [newProduct, setNewProduct] = useState<Partial<Product>> ({
  //   name: "",
  //   description: "",
  //   price: 0,
  //   currency: "",
  //   stock: 0,
  //   sku: "",
  //   category: "",
  //   brand: "",
  //   url: "",
  // }); 
  const [createProduct] = useCreateProductMutation() //mutation hook for create 

  //for handle create items
  // const handleCreateProduct = (field: keyof Product)=>(e:React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>)=>{
  //   const value = e.target.value;;
  //   setNewProduct((prev) => ({ ...prev, [field]: value }));
  // } 


  //for handle delete
  const handleConfirmDelete = async (id: number) => {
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
  const handleCancelDelete = () => {
    setOpenDeleteDialog(false); //close delete dialog
  };

  //for handle update
  //field: keyof Product → ensures only valid fields of Product can be updated.
  // const handleInputChange = (field: keyof Product) =>
  //   (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
  //     const value = e.target.value;
  //     setSelectedProduct((prev) =>
  //       prev ? { ...prev, [field]: value as number | string } : prev
  //     );
  //   };

  //  React Hook Form for create product
  const {
    register: registerCreate,
    handleSubmit: handleCreateSubmit,
    formState: { errors: createErrors },
    reset: resetCreateForm,
  } = useForm<ProductFormData>({
    resolver: zodResolver(productSchema),
    mode: "onChange",
  });

  //  React Hook Form for edit product
  const {
    register: registerEdit,
    handleSubmit: handleEditSubmit,
    formState: { errors: editErrors },
    reset: resetEditForm,
  } = useForm<ProductFormData>({
    resolver: zodResolver(productSchema),
    mode: "onChange",
  });


  //define table columns
  const columns = [
    {
      key: "name",
      header: "Name",
      render: (row: Product) => row.name,
    },
    {
      key: "description",
      header: "Description",
      render: (row: Product) => row.description,
    },
    {
      key: "price",
      header: "Price",
      render: (row: Product) => row.price,
    },
    {
      key: "currency",
      header: "Currency",
      render: (row: Product) => row.currency,
    },
    {
      key: "stock",
      header: "Stock",
      render: (row: Product) => row.stock,
    },
    {
      key: "sku",
      header: "SKU",
      render: (row: Product) => row.sku,
    },
    {
      key: "category",
      header: "Category",
      render: (row: Product) => row.category,
    },
    {
      key: "brand",
      header: "Brand",
      render: (row: Product) => row.brand,
    },
    {
      key: "action",
      header: "Action",
      render: (_row: Product) => (
        <>
          <CommonPopover className="w-[80px] border-none shadow-none p-0"
            trigger={
              <CommonButton className="bg-white text-black hover:bg-gray-50">
                <Ellipsis className="cursor-pointer" />

              </CommonButton>
            }

            content={
              <div className="flex flex-col gap-[2px]">
                <CommonButton
                  className="bg-blue-900 text-white hover:bg-blue-900 h-[40px] w-[100px] cursor-pointer text-[16px]"
                  icon={<Pen />}
                  title="Edit"
                  onClick={() => {
                    setSelectedProduct(_row); //set current row data
                    resetEditForm(_row);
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
                      onClick={() => setOpenDeleteDialog(true)}></CommonButton>
                  }
                  title="Confirm Delete"
                  description="Are you sure you want to delete this product?"
                >
                  <div className="mt-[20px] flex gap-[80px]">
                    <CommonButton className="bg-red-600 text-white hover:bg-red-600 h-[40px] w-[100px] cursor-pointer text-[16px]"
                      title="Delete"
                      onClick={() => handleConfirmDelete(_row.id)}
                    />
                    <CommonButton className="bg-gray-300 text-black hover:bg-gray-300 h-[40px] w-[100px] cursor-pointer text-[16px]"
                      title="Cancel" onClick={handleCancelDelete} />
                  </div>
                </CommonAlertDialog>

                <CommonButton
                  className="bg-green-500 text-white hover:bg-green-500 h-[40px] w-[100px] cursor-pointer text-[16px]"
                  title="Detail"
                  onClick={() => {
                    setSelectedDetailedProduct(_row); //set current row data
                  }}
                  icon={<ReceiptIcon size="16px" />}
                ></CommonButton>

              </div>
            }
          ></CommonPopover>
          {/* create product with dialog */}
          <CommonDialog

            open={opencreateDialog}
            onOpenChange={setOpencreateDialog}
            title="Create New Product"
            description="Enter the new product details"
            content=
            {
              <>
                <form
                  onSubmit={handleCreateSubmit(async (data) => {
                    try {
                      await createProduct(data).unwrap();
                      setOpencreateDialog(false);
                      resetCreateForm();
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
                      console.error(error);
                    }
                  })}
                >
                  <div className="grid grid-cols-[140px_1fr] gap-y-4 gap-x-2 max-mobile:grid-cols-[1fr] max-mobile:h-full">
                    {/* Name */}
                    <CommonLabel label="Name:" />
                    <div className="flex flex-col">
                      <CommonInput className="w-full" placeholder="Product Name" {...registerCreate("name")} />
                      {createErrors.name && (
                        <p className="text-red-500 text-sm mt-1">{createErrors.name.message}</p>
                      )}
                    </div>

                    {/* Description */}
                    <CommonLabel label="Description:" />
                    <div className="flex flex-col">
                      <CommonTextarea className="w-full max-mobile:w-full"
                        placeholder="Product Description"
                        {...registerCreate("description")}
                      />
                      {createErrors.description && (
                        <p className="text-red-500 text-sm mt-1">
                          {createErrors.description.message}
                        </p>
                      )}
                    </div>

                    {/* Price */}
                    <CommonLabel label="Price:" />
                    <div className="flex flex-col">
                      <CommonInput className="w-full " placeholder="Product Price" {...registerCreate("price")} />
                      {createErrors.price && (
                        <p className="text-red-500 text-sm mt-1">{createErrors.price.message}</p>
                      )}
                    </div>

                    {/* Currency */}
                    <CommonLabel label="Currency:" />
                    <div className="flex flex-col">
                      <CommonInput className="w-full "
                        placeholder="Product Currency"
                        {...registerCreate("currency")}
                      />
                      {createErrors.currency && (
                        <p className="text-red-500 text-sm mt-1">
                          {createErrors.currency.message}
                        </p>
                      )}
                    </div>

                    {/* Stock */}
                    <CommonLabel label="Stock:" />
                    <div className="flex flex-col">
                      <CommonInput className="w-full " placeholder="Product Stock" {...registerCreate("stock")} />
                      {createErrors.stock && (
                        <p className="text-red-500 text-sm mt-1">{createErrors.stock.message}</p>
                      )}
                    </div>

                    {/* SKU */}
                    <CommonLabel label="SKU:" />
                    <div className="flex flex-col">
                      <CommonInput className="w-full " placeholder="Product SKU" {...registerCreate("sku")} />
                      {createErrors.sku && (
                        <p className="text-red-500 text-sm mt-1">{createErrors.sku.message}</p>
                      )}
                    </div>

                    {/* Category */}
                    <CommonLabel label="Category:" />
                    <div className="flex flex-col">
                      <CommonInput className="w-full " placeholder="Product Category" {...registerCreate("category")} />
                      {createErrors.category && (
                        <p className="text-red-500 text-sm mt-1">
                          {createErrors.category.message}
                        </p>
                      )}
                    </div>

                    {/* Brand */}
                    <CommonLabel label="Brand:" />
                    <div className="flex flex-col">
                      <CommonInput className="w-full " placeholder="Product Brand" {...registerCreate("brand")} />
                      {createErrors.brand && (
                        <p className="text-red-500 text-sm mt-1">{createErrors.brand.message}</p>
                      )}
                    </div>

                    {/* URL */}
                    <CommonLabel label="Url:" />
                    <div className="flex flex-col">
                      <CommonInput className="w-full" placeholder="Product Url" {...registerCreate("url")} />
                      {createErrors.url && (
                        <p className="text-red-500 text-sm mt-1">{createErrors.url.message}</p>
                      )}
                    </div>
                  </div>

                  {/* Buttons */}
                  <div className="flex gap-7 mt-6 justify-center">
                    <CommonButton
                      type="button"
                      className="bg-red-600 text-white hover:bg-red-600 h-[40px] w-[100px] cursor-pointer text-[16px] max-mobile:w-[45%]"
                      title="Cancel"
                      onClick={() => setOpencreateDialog(false)}
                    />
                    <CommonButton
                      type="submit"
                      className="bg-green-800 text-white hover:bg-green-800 h-[40px] w-[100px] cursor-pointer text-[16px] max-mobile:w-[45%]"
                      title="Create"

                    />
                  </div>
                </form>

              </>
            }
          />
          {/* dialog for edit table */}
          <CommonDialog
            open={openDialog}
            onOpenChange={setOpenDialog}
            title="Edit Product"
            description="Edit the product details"
            content={
              <form
                onSubmit={handleEditSubmit(async (data) => {
                  try {
                    await updateProduct({ ...(selectedProduct as Product), ...data }).unwrap();

                    setOpenDialog(false);
                    ShowToast({
                      type: "success",
                      title: "Product Updated",
                      description: "Product updated successfully.",
                      showTime: true,
                    });
                  } catch (error) {
                    ShowToast({
                      type: "error",
                      title: "Error Updating Product",
                      description: "Failed to update product. Please try again.",
                      showTime: true,
                    });
                    console.error(error);
                  }
                })}
              >
                <div className="grid grid-cols-[140px_1fr] gap-y-4 gap-x-0 max-mobile:grid-cols-[1fr] ">
                  {/* Name */}
                  <CommonLabel label="Name:" />
                  <div className="flex flex-col">
                    <CommonInput className="w-full" placeholder="Product Name" {...registerEdit("name")} />
                    {editErrors.name && (
                      <p className="text-red-500 text-sm mt-1">
                        {editErrors.name.message}
                      </p>
                    )}
                  </div>

                  {/* Description */}
                  <CommonLabel label="Description:" />
                  <div className="flex flex-col">
                    <CommonTextarea className="w-full max-mobile:w-full"
                      placeholder="Product Description"
                      {...registerEdit("description")}
                    />
                    {editErrors.description && (
                      <p className="text-red-500 text-sm mt-1">
                        {editErrors.description.message}
                      </p>
                    )}
                  </div>

                  {/* Price */}
                  <CommonLabel label="Price:" />
                  <div className="flex flex-col">
                    <CommonInput className="w-full" placeholder="Product Price" {...registerEdit("price")} />
                    {editErrors.price && (
                      <p className="text-red-500 text-sm mt-1">
                        {editErrors.price.message}
                      </p>
                    )}
                  </div>

                  {/* Currency */}
                  <CommonLabel label="Currency:" />
                  <div className="flex flex-col">
                    <CommonInput className="w-full" placeholder="Product Currency" {...registerEdit("currency")} />
                    {editErrors.currency && (
                      <p className="text-red-500 text-sm mt-1">
                        {editErrors.currency.message}
                      </p>
                    )}
                  </div>

                  {/* Stock */}
                  <CommonLabel label="Stock:" />
                  <div className="flex flex-col">
                    <CommonInput className="w-full" placeholder="Product Stock" {...registerEdit("stock")} />
                    {editErrors.stock && (
                      <p className="text-red-500 text-sm mt-1">
                        {editErrors.stock.message}
                      </p>
                    )}
                  </div>

                  {/* SKU */}
                  <CommonLabel label="SKU:" />
                  <div className="flex flex-col">
                    <CommonInput className="w-full" placeholder="Product SKU" {...registerEdit("sku")} />
                    {editErrors.sku && (
                      <p className="text-red-500 text-sm mt-1">{editErrors.sku.message}</p>
                    )}
                  </div>

                  {/* Category */}
                  <CommonLabel label="Category:" />
                  <div className="flex flex-col">
                    <CommonInput className="w-full" placeholder="Product Category" {...registerEdit("category")} />
                    {editErrors.category && (
                      <p className="text-red-500 text-sm mt-1">
                        {editErrors.category.message}
                      </p>
                    )}
                  </div>

                  {/* Brand */}
                  <CommonLabel label="Brand:" />
                  <div className="flex flex-col">
                    <CommonInput className="w-full" placeholder="Product Brand" {...registerEdit("brand")} />
                    {editErrors.brand && (
                      <p className="text-red-500 text-sm mt-1">{editErrors.brand.message}</p>
                    )}
                  </div>

                  {/* URL */}
                  <CommonLabel label="URL:" />
                  <div className="flex flex-col">
                    <CommonInput className="w-full" placeholder="Product URL" {...registerEdit("url")} />
                    {editErrors.url && (
                      <p className="text-red-500 text-sm mt-1">{editErrors.url.message}</p>
                    )}
                  </div>
                </div>

                <div className="flex gap-[24px] mt-[20px] justify-center">
                  <CommonButton
                    type="button"
                    className="bg-red-600 text-white hover:bg-red-600 h-[40px] w-[100px] cursor-pointer text-[16px] max-mobile:w-[45%]"
                    title="Cancel"
                    onClick={() => setOpenDialog(false)}
                  />
                  <CommonButton
                    type="submit"
                    className="bg-blue-700 text-white  hover:bg-blue-700 h-[40px] w-[100px] cursor-pointer text-[16px] max-mobile:w-[45%]"
                    title="Save"
                  />
                </div>
              </form>
            }
          />

        </>
      )
    }
  ];

  if (isLoading) return <p>Loading....</p>
  if (isError) return <p>Error fetching products....</p>
  return (
    <>
      {/* for whole page */}
      <div className="max-w-[1920px] flex min-h-screen">
        {/* aside bar */}
        <aside className={`
            w-[55px] bg-white flex flex-col justify-between items-center 
            transition-transform duration-300 ease-in-out
            max-mobile:fixed max-mobile:top-0 max-mobile:left-0 max-mobile:h-full max-mobile:z-40
            ${showSidebar ? "max-mobile:translate-x-[px]" : "max-mobile:-translate-x-full"}
          `}>
          {/* top icon */}
          <div className="flex flex-col gap-[32px] py-[32px]">
            <PanelTop className="w-[45px] h-[45px] text-black hover:text-[#FAFAFA] hover:bg-[#071487] rounded-full p-2 cursor-pointer" />
            <UsersRound className="w-[45px] h-[45px] p-2 opacity-50" />
          </div>
          {/* bottom icon */}
          <div className="py-[32px]">
            <Settings className="w-[45px] h-[45px] p-[8px] opacity-50" />
          </div>
        </aside>
        {showSidebar && (
          <div
            className="fixed inset-0 bg-black/30 z-30 max-mobile:block hidden"
            onClick={() => setShowSidebar(false)}
          />
        )}

        {/* main content*/}
        <div className={` flex-1  min-h-screen transition-transform duration-300 ease-in-out ${showSidebar ? "max-mobile:translate-x-[55px]" : "max-mobile:translate-x-0"}`}>
          {/* top bar */}
          <div className="h-[88px] p-[24px] w-full max-w-[1864px] mx-auto flex justify-between items-center max-mobile:flex-row">
            <div className="flex items-center gap-[16px]">
              <Menu className="hidden max-mobile:block cursor-pointer" onClick={() =>
                setShowSidebar(!showSidebar)
              } />
              <p className="text-gray-500 max-mobile:hidden">Dashboard {">"} Items</p>
            </div>
            <div className="flex items-center gap-[16px]">
              <CommonInput
                className="placeholder:font-normal"
                placeholder="Search ...."
                icons={<Search className="w-[20px] h-[20px] text-gray-500" />}
              />
              <Settings className="w-[45px] h-[45px] p-[8px] opacity-50 bg-white rounded-full border border-gray-400 cursor-pointer" />
            </div>
          </div>
          {/* for whole main bar including rightside content */}
          <div className="w-full max-tablet:flex-col max-mobile:flex-col overflow-hidden max-w-[1864px] h-auto flex flex-row">
            {/* excluding rightside content */}
            <div className=" max-w-[1234px] h-auto flex flex-col gap-[32px] p-[24px] flex-1 max-laptop:p-4">
              {/* for cards */}
              <div className="w-[1186px] flex flex-wrap gap-[24px] max-mobile:grid grid-cols-1 max-mobile:w-full max-laptop:w-[695px] max-laptop:flex-nowrap  max-tablet:w-[664px]">
                {/* card 1 */}
                <div className="w-[542px]  max-laptop:w-[319px] max-mobile:w-[358px] max-tablet:w-[319px]">
                  <CommonCards className=" border rounded-2xl flex flex-col gap-[8px] min-h-[146px] p-0 "
                    title=" Your Items"
                    titleClassName="text-[24px] font-semibold"
                    description={
                      <>
                        Introducing Our Dynamic Orders Dashboard for <br />Seamless Management and Insightful Analysis.
                      </>
                    }
                    descriptionClassName="text-[14px] font-normal text-gray-500 max-laptop:text-[12px] max-laptop:font-regular max-tablet:text-[12px] max-tablet:font-regular max-tablet:whitespace-nowrap max-pc:text-[14px] max-pc:font-regular"
                    footer={
                      <CommonButton
                        title="Create New Item"
                        className="bg-[#071487] text-white w-[142px] h-[40px] rounded-[6px] font-medium text-[14px] cursor-pointer hover:bg-blue-9000"
                        onClick={() => {
                          setOpencreateDialog(true);
                          // setSelectedProduct(null);
                        }}
                      />
                    }
                  >
                  </CommonCards>
                </div>

                {/*card 2*/}
                <div className="w-[268px] max-mobile:w-[358px] max-laptop:w-[172px] max-tablet:w-[156.5px]">
                  <CommonCards
                    className="border rounded-2xl flex flex-col gap-[8px] min-h-[146px] p-0"
                    title="Total Items"
                    titleClassName="text-[14px] font-normal text-black mt-[10px] "
                    description={
                      <div className="flex flex-col gap-[8px]">
                        <h5 className="text-[24px] font-semibold text-black">$1,329</h5>
                        <p className="text-[14px] font-normal text-gray-500 max-laptop:text-[12px] max-laptop:font-regular max-tablet:text-[12px] max-tablet:font-regular max-tablet:whitespace-nowrap ">+25% from last week</p>
                      </div>
                    }

                    footer={
                      <CommonProgress value={50} className="h-[17px] rounded-[8px]  w-[236px] max-mobile:w-full" />
                    }
                  />
                </div>

                {/* card 3*/}
                <div className="w-[268px] max-mobile:w-[358px] max-laptop:w-[172px] max-tablet:w-[156.5px]">
                  <CommonCards
                    className="border rounded-2xl flex flex-col gap-[8px] min-h-[146px] p-0"
                    title="Total Users"
                    titleClassName="text-[14px] font-normal text-black mt-[10px] "
                    description={
                      <div className="flex flex-col gap-[8px]">
                        <h5 className="text-[24px] font-semibold text-black">$1,329</h5>
                        <p className="text-[14px] font-normal text-gray-500 max-laptop:text-[12px] max-laptop:font-regular max-tablet:text-[12px] max-tablet:font-regular max-tablet:whitespace-nowrap ">+25% from last week</p>
                      </div>
                    }
                    footer={
                      <CommonProgress value={50} className="h-[17px] rounded-[8px]  w-[236px] max-mobile:w-full" />
                    }
                  />
                </div>
              </div>

              {/*tabs*/}
              <div className="h-[45px] flex items-center justify-between max-mobile:w-[358px] max-laptop:w-[695px] max-tablet:w-[664px]">
                <CommonTabs
                  defaultValue="items"
                  tabs={["Items", "Month", "Year"]}
                  activeTab={activeTab}
                  onChange={setActiveTab}

                ></CommonTabs>
                <CommonButton
                  title="Filter" icon={<ListFilter />}
                  className="w-[68px] h-[25px] font-medium  text-black hover:text-black hover:bg-white cursor-pointer rounded-none bg-white"
                />
              </div>

              {/*table*/}
              <div className="min-h-[343px] shadow-2xl rounded-[6px] bg-white p-[24px] max-mobile:w-[358px] max-tablet:w-[664px] max-laptop:w-[695px]">
                <p className="text-[24px] font-bold">Items</p>
                <p className="text-[14px] font-normal text-gray-500">Recent items from your online store</p>
                <CommonTable
                  data={products}
                  columns={columns}></CommonTable>

              </div>

            </div>
            {/* rightside content */}
            {selectedDetailedProduct && (
              <div
                className="flex flex-col justify-center w-full max-w-[620px] h-auto px-[24px] mt-[24px] max-laptop:max-w-[450px]max-laptop:px-[16px] max-laptop:overflow-x-hidden          max-laptop:self-center max-tablet:max-w-full max-tablet:px-[16px] max-mobile:w-full max-mobile:px-[12px]max-mobile:overflow-hidden "
              >
                <div className="w-full h-auto min-h-[749px] shadow-2xl rounded-[6px] bg-white p-[24px] max-mobile:p-[12px] max-mobile:overflow-hidden max-laptop:w-auto">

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
                      <X className="cursor-pointer" onClick={() => {
                        setSelectedDetailedProduct(null); //close modal
                      }} />
                    </div>
                  </div>
                  <p className="text-[14px] font-semibold mt-[16px]">Order Details</p>
                  {/* inner content */}
                  <div className="border-t-[1px] mt-[16px] border-gray-400 grid grid-cols-[140px_1fr] gap-y-4 gap-x-0 pt-[16px] max-mobile:grid-cols-1 ">

                    <CommonLabel label="Name:" />
                    <CommonInput className="w-full max-laptop:w-[80%]" value={selectedDetailedProduct.name} placeholder={"Enter name"} readOnly={true} />

                    <CommonLabel label="Description:" />
                    <CommonTextarea className=" w-full max-laptop:w-[80%] max-mobile:w-full" value={selectedDetailedProduct.description} placeholder={"Enter description"} readonly={true} />

                    <CommonLabel label="Price:" />
                    <CommonInput className="w-full max-laptop:w-[80%]" value={selectedDetailedProduct.price} placeholder={"Enter price"} readOnly={true} />

                    <CommonLabel label="Currency:" />
                    <CommonInput className="w-full max-laptop:w-[80%]" value={selectedDetailedProduct.currency} placeholder={"Enter currency"} readOnly={true} />

                    <CommonLabel label="Stock:" />
                    <CommonInput className="w-full max-laptop:w-[80%]" value={selectedDetailedProduct.stock} placeholder={"Enter stock"} readOnly={true} />

                    <CommonLabel label="SKU:" />
                    <CommonInput className="w-full max-laptop:w-[80%]" value={selectedDetailedProduct.sku} placeholder={"Enter sku"} readOnly={true} />

                    <CommonLabel label="Category:" />
                    <CommonInput className="w-full max-laptop:w-[80%]" value={selectedDetailedProduct.category} placeholder={"Enter category"} readOnly={true} />

                    <CommonLabel label="Brand:" />
                    <CommonInput className="w-full max-laptop:w-[80%]" value={selectedDetailedProduct.brand} placeholder={"Enter brand"} readOnly={true} />

                    <CommonLabel label="URL:" />
                    <a
                      href={selectedDetailedProduct.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-blue-600 underline break-words max-laptop:w-[80%]"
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
