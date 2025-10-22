import {
  Ellipsis,
  ListFilter,
  PanelTop,
  Pen,
  ReceiptIcon,
  Search,
  Settings,
  Trash,
  UsersRound,
  X,
} from "lucide-react";
import React, { useState } from "react";
import {
  useCreateProductMutation,
  useDeleteProductMutation,
  useGetProductQuery,
  useUpdateProductMutation,
  type Product,
} from "../redux/productApi";
import CommonAlertDialog from "../shared-components/alert-dialog/commonAlertDialog";
import CommonButton from "../shared-components/button/commonButton";
import CommonCards from "../shared-components/cards/commonCards";
import CommonDialog from "../shared-components/dialog/commonDialog";
import CommonInput from "../shared-components/input/commonInput";
import CommonLabel from "../shared-components/label/commonLabel";
import CommonPopover from "../shared-components/popover/commonPopover";
import CommonProgress from "../shared-components/progress/commonProgress";
import CommonTable from "../shared-components/table/commonTable";
import CommonTabs from "../shared-components/tabs/commonTabs";
import CommonTextarea from "../shared-components/textarea/commonTextarea";
import { ShowToast } from "../shared-components/toasts/commonToast";
const Dashboard: React.FC = () => {
  const [activeTab, setActiveTab] = useState("items"); //default tab is items
  const [openDialog, setOpenDialog] = useState(false); //for edit table
  const [openDeleteDialog, setOpenDeleteDialog] = useState(false); //for delete table
  const [opencreateDialog, setOpencreateDialog] = useState(false); //for create table
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null); //update product using rtk query
  const [selectedDetailedProduct, setSelectedDetailedProduct] =
    useState<Product | null>(null); //show selected product details
  const { data: products = [], isLoading, isError } = useGetProductQuery(); //fetch products from api using rtk query
  const [updateProduct] = useUpdateProductMutation(); //mutation hook for update
  const [deleteProduct] = useDeleteProductMutation(); //mutation hook for delete
  const [newProduct, setNewProduct] = useState<Partial<Product>>({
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
  const [createProduct] = useCreateProductMutation(); //mutation hook for create

  //for handle create items
  const handleCreateProduct =
    (field: keyof Product) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      const value = e.target.value;
      setNewProduct((prev) => ({ ...prev, [field]: value }));
    };

  //for handle delete
  const handleConfirmDelete = async (id: number) => {
    try {
      await deleteProduct(id).unwrap();
      setOpenDeleteDialog(false); //close delete dialog
      ShowToast({
        type: "success",
        title: "Product deleted",
        description: "Product has been deleted successfully.",
      });
    } catch (error) {
      ShowToast({
        type: "error",
        title: "Error deleting product",
        description: "Failed to delete product. Please try again.",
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
  const handleInputChange =
    (field: keyof Product) =>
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
          <CommonPopover
            className="w-20 border-none shadow-none p-0"
            trigger={
              <CommonButton className="bg-white text-black hover:bg-gray-50">
                <Ellipsis className="cursor-pointer" />
              </CommonButton>
            }
            content={
              <div className="flex flex-col gap-0.5">
                <CommonButton
                  className="bg-blue-900 text-white hover:bg-blue-900 h-10 w-24 cursor-pointer text-base"
                  icon={<Pen />}
                  title="Edit"
                  onClick={() => {
                    setSelectedProduct(_row); //set current row data
                    setOpenDialog(true); //open dialog
                  }}
                ></CommonButton>
                {/* delete button with alert dialog */}
                <CommonAlertDialog
                  className="w-96 flex flex-col items-center"
                  open={openDeleteDialog}
                  onOpenChange={setOpenDeleteDialog}
                  trigger={
                    <CommonButton
                      className="bg-red-600 text-white hover:bg-red-600 h-10 w-24 cursor-pointer text-base"
                      icon={<Trash />}
                      title="Delete"
                      onClick={() => setOpenDeleteDialog(true)}
                    ></CommonButton>
                  }
                  title="Confirm Delete"
                  description="Are you sure you want to delete this product?"
                >
                  <div className="mt-5 flex gap-20">
                    <CommonButton
                      className="bg-red-600 text-white hover:bg-red-600 h-10 w-24 cursor-pointer text-base"
                      title="Delete"
                      onClick={() => handleConfirmDelete(_row.id)}
                    />
                    <CommonButton
                      className="bg-gray-300 text-black hover:bg-gray-300 h-10 w-24 cursor-pointer text-base"
                      title="Cancel"
                      onClick={handleCancelDelete}
                    />
                  </div>
                </CommonAlertDialog>

                <CommonButton
                  className="bg-green-500 text-white hover:bg-green-500 h-10 w-24 cursor-pointer text-base"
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
            content={
              <>
                <div className="grid grid-cols-1 sm:grid-cols-[140px_1fr] gap-y-4 gap-x-0">
                  <CommonLabel label="Name:" />
                  <CommonInput
                    placeholder="Product Name"
                    value={newProduct.name || ""}
                    onChange={handleCreateProduct("name")}
                  />

                  <CommonLabel label="Description:" />
                  <CommonTextarea
                    placeholder="Product Description"
                    value={newProduct.description || ""}
                    onChange={handleCreateProduct("description")}
                  />

                  <CommonLabel label="Price:" />
                  <CommonInput
                    placeholder="Product Price"
                    value={newProduct.price || ""}
                    onChange={handleCreateProduct("price")}
                  />

                  <CommonLabel label="Currency:" />
                  <CommonInput
                    placeholder="Product Currency"
                    value={newProduct.currency || ""}
                    onChange={handleCreateProduct("currency")}
                  />

                  <CommonLabel label="Stock:" />
                  <CommonInput
                    placeholder="Product Stock"
                    value={newProduct.stock || ""}
                    onChange={handleCreateProduct("stock")}
                  />

                  <CommonLabel label="SKU:" />
                  <CommonInput
                    placeholder="Product SKU"
                    value={newProduct.sku || ""}
                    onChange={handleCreateProduct("sku")}
                  />
                  <CommonLabel label="Category:" />
                  <CommonInput
                    placeholder="Product Category"
                    value={newProduct.category || ""}
                    onChange={handleCreateProduct("category")}
                  />

                  <CommonLabel label="Brand:" />
                  <CommonInput
                    placeholder="Product Brand"
                    value={newProduct.brand || ""}
                    onChange={handleCreateProduct("brand")}
                  />
                </div>

                <div className="flex flex-col sm:flex-row gap-4 sm:gap-7 mt-5">
                  <CommonButton
                    className="bg-red-600 text-white hover:bg-red-600 h-10 w-24 cursor-pointer text-base"
                    title="Cancel"
                    onClick={() => setOpencreateDialog(false)}
                  />
                  <CommonButton
                    className="bg-green-800 text-white hover:bg-green-800 h-10 w-24 cursor-pointer text-base"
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
                          description:
                            "Failed to create product. Please try again.",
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
            open={openDialog}
            onOpenChange={setOpenDialog}
            title="Edit Product"
            description="Edit the product details"
            content={
              <>
                {/* Responsive grid layout */}
                <div className="grid grid-cols-1 sm:grid-cols-[140px_1fr] gap-y-4 gap-x-0">
                  <CommonLabel label="Name:" />
                  <CommonInput
                    placeholder="Product Name"
                    value={selectedProduct?.name || ""}
                    onChange={handleInputChange("name")}
                  />

                  <CommonLabel label="Description:" />
                  <CommonTextarea
                    placeholder="Product Description"
                    value={selectedProduct?.description || ""}
                    onChange={handleInputChange("description")}
                  />

                  <CommonLabel label="Price:" />
                  <CommonInput
                    placeholder="Product Price"
                    value={selectedProduct?.price || ""}
                    onChange={handleInputChange("price")}
                  />

                  <CommonLabel label="Currency:" />
                  <CommonInput
                    placeholder="Product Currency"
                    value={selectedProduct?.currency || ""}
                    onChange={handleInputChange("currency")}
                  />

                  <CommonLabel label="Stock:" />
                  <CommonInput
                    placeholder="Product Stock"
                    value={selectedProduct?.stock || ""}
                    onChange={handleInputChange("stock")}
                  />

                  <CommonLabel label="SKU:" />
                  <CommonInput
                    placeholder="Product SKU"
                    value={selectedProduct?.sku || ""}
                    onChange={handleInputChange("sku")}
                  />

                  <CommonLabel label="Category:" />
                  <CommonInput
                    placeholder="Product Category"
                    value={selectedProduct?.category || ""}
                    onChange={handleInputChange("category")}
                  />

                  <CommonLabel label="Brand:" />
                  <CommonInput
                    placeholder="Product Brand"
                    value={selectedProduct?.brand || ""}
                    onChange={handleInputChange("brand")}
                  />

                  <CommonLabel label="Url:" />
                  <CommonInput
                    placeholder="Product Url"
                    value={selectedProduct?.url || ""}
                    onChange={handleInputChange("url")}
                  />
                </div>

                <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 mt-5">
                  <CommonButton
                    className="bg-red-700 text-white w-24 h-10 text-base cursor-pointer hover:bg-red-800"
                    onClick={() => {
                      setSelectedProduct(null); //reset selected product
                      setOpenDialog(false); //close dialog
                    }}
                  >
                    Cancel
                  </CommonButton>
                  <CommonButton
                    className="bg-blue-700 text-white w-24 h-10 text-base cursor-pointer hover:bg-blue-800"
                    onClick={async () => {
                      if (selectedProduct) {
                        try {
                          await updateProduct(selectedProduct).unwrap();
                          setOpenDialog(false); //close dialog
                          //show success toast with local time
                          ShowToast({
                            type: "success",
                            title: "Product Updated",
                            description: "The product was successfully updated",
                            // + new Date().toLocaleString()
                            showTime: true,
                          });
                        } catch (error) {
                          console.error("Error updating product:", error);
                          //show error toast with local time
                          ShowToast({
                            type: "error",
                            title: "Error Updating Product",
                            description:
                              "Something went wrong while updating the product",
                            // + new Date().toLocaleString()
                            showTime: true,
                          });
                        }
                      }
                    }}
                  >
                    Save
                  </CommonButton>
                </div>
              </>
            }
          ></CommonDialog>
        </>
      ),
    },
  ];

  if (isLoading) return <p>Loading....</p>;
  if (isError) return <p>Error fetching products....</p>;
  return (
    <>
      {/* for whole page */}
      <div className="max-w-screen-2xl flex min-h-screen">
        {/* aside bar */}
        <aside className="w-14 lg:w-16 bg-white flex flex-col justify-between items-center laptop:bg-blue-500">
          {/* top icon */}
          <div className="flex flex-col gap-8 py-8">
            <PanelTop className="w-11 h-11 lg:w-12 lg:h-12 text-black hover:text-[#FAFAFA] hover:bg-[#071487] rounded-full p-2 cursor-pointer" />
            <UsersRound className="w-11 h-11 lg:w-12 lg:h-12 p-2 opacity-50" />
          </div>
          {/* bottom icon */}
          <div className="py-8">
            <Settings className="w-11 h-11 lg:w-12 lg:h-12 p-2 opacity-50" />
          </div>
        </aside>

        {/* main content*/}
        <div className="flex-1 flex flex-col">
          {/* top bar */}
          <div className="h-20 lg:h-24 p-4 lg:p-6 w-full mx-auto flex flex-col sm:flex-row justify-between items-center gap-4">
            <p className="text-gray-500 text-sm lg:text-base">
              Dashboard {">"} Items
            </p>
            <div className="flex items-center gap-4 w-full sm:w-auto">
              <CommonInput
                className="placeholder:font-normal flex-1 sm:flex-none sm:w-64"
                placeholder="Search ...."
                icons={<Search className="w-5 h-5 text-gray-500" />}
              />
              <Settings className="w-11 h-11 lg:w-12 lg:h-12 p-2 opacity-50 bg-white rounded-full border border-gray-400 cursor-pointer" />
            </div>
          </div>

          {/* for whole main bar including rightside content */}
          <div className="w-full flex flex-col lg:flex-row flex-1 overflow-hidden">
            {/* excluding rightside content */}
            <div className="flex flex-col gap-6 lg:gap-8 p-4 lg:p-6 flex-1 overflow-y-auto">
              {/* for cards */}
              <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-4 lg:gap-6">
                {/* card 1 */}
                <div className="lg:col-span-2 xl:col-span-1">
                  <CommonCards
                    className="border rounded-2xl flex flex-col gap-1 min-h-36 p-0"
                    title=" Your Items"
                    titleClassName="text-xl lg:text-2xl font-semibold"
                    description={
                      <>
                        Introducing Our Dynamic Orders Dashboard for <br />
                        Seamless Management and Insightful Analysis.
                      </>
                    }
                    descriptionClassName="text-sm font-normal text-gray-500"
                    footer={
                      <CommonButton
                        title="Create New Item"
                        className="bg-[#071487] text-white w-36 h-10 rounded-md font-medium text-sm cursor-pointer hover:bg-blue-900"
                        onClick={() => {
                          setOpencreateDialog(true);
                        }}
                      />
                    }
                  ></CommonCards>
                </div>

                {/*card 2*/}
                <div>
                  <CommonCards
                    className="border rounded-2xl flex flex-col gap-2 min-h-36 p-0"
                    title="Total Items"
                    titleClassName="text-sm font-normal text-black mt-2"
                    description={
                      <div className="flex flex-col gap-2">
                        <h5 className="text-xl lg:text-2xl font-semibold text-black">
                          $1,329
                        </h5>
                        <p className="text-sm font-normal text-gray-500">
                          +25% from last week
                        </p>
                      </div>
                    }
                    footer={
                      <CommonProgress
                        value={50}
                        className="h-4 rounded-lg w-full"
                      />
                    }
                  />
                </div>

                {/* card 3*/}
                <div>
                  <CommonCards
                    className="border rounded-2xl flex flex-col gap-2 min-h-36 p-0"
                    title="Total Users"
                    titleClassName="text-sm font-normal text-black mt-2"
                    description={
                      <div className="flex flex-col gap-2">
                        <h5 className="text-xl lg:text-2xl font-semibold text-black">
                          $1,329
                        </h5>
                        <p className="text-sm font-normal text-gray-500">
                          +25% from last week
                        </p>
                      </div>
                    }
                    footer={
                      <CommonProgress
                        value={50}
                        className="h-4 rounded-lg w-full"
                      />
                    }
                  />
                </div>
              </div>

              {/*tabs*/}
              <div className="h-12 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <CommonTabs
                  defaultValue="items"
                  tabs={["Items", "Month", "Year"]}
                  activeTab={activeTab}
                  onChange={setActiveTab}
                ></CommonTabs>
                <CommonButton
                  title="Filter"
                  icon={<ListFilter />}
                  className="w-16 h-6 font-medium text-black hover:text-black hover:bg-white cursor-pointer rounded-none bg-white"
                />
              </div>

              {/*table*/}
              <div className="min-h-80 shadow-2xl rounded-md bg-white p-4 lg:p-6">
                <p className="text-xl lg:text-2xl font-bold">Items</p>
                <p className="text-sm font-normal text-gray-500">
                  Recent items from your online store
                </p>
                <CommonTable data={products} columns={columns}></CommonTable>
              </div>
            </div>

            {/* rightside content */}
            {selectedDetailedProduct && (
              <div className="w-full lg:w-96 xl:w-[620px] h-auto lg:h-full bg-transparent px-4 lg:px-6 flex flex-col justify-center">
                <div className="w-full h-full shadow-2xl rounded-md bg-white p-4 lg:p-6">
                  {/* Header Section */}
                  <div className="flex items-center justify-between">
                    {/* Left side - Texts */}
                    <div className="flex flex-col">
                      <p className="text-xl lg:text-2xl font-medium">
                        Product Details
                      </p>
                      <p className="text-sm font-normal text-gray-500">
                        Recent orders from your online store
                      </p>
                    </div>

                    {/* Right side - X icon vertically centered */}
                    <div className="flex flex-col justify-center">
                      <X
                        className="cursor-pointer w-6 h-6"
                        onClick={() => {
                          setSelectedDetailedProduct(null); //close modal
                        }}
                      />
                    </div>
                  </div>
                  <p className="text-sm font-semibold mt-4">Order Details</p>
                  {/* inner content */}
                  <div className="border-t mt-4 border-gray-400 grid grid-cols-1 sm:grid-cols-[140px_1fr] gap-y-4 gap-x-0 pt-4">
                    <CommonLabel label="Name:" />
                    <CommonInput
                      value={selectedDetailedProduct.name}
                      placeholder={"Enter name"}
                      readonly={true}
                    />

                    <CommonLabel label="Description:" />
                    <CommonTextarea
                      value={selectedDetailedProduct.description}
                      placeholder={"Enter description"}
                      readonly={true}
                    />

                    <CommonLabel label="Price:" />
                    <CommonInput
                      value={selectedDetailedProduct.price}
                      placeholder={"Enter price"}
                      readonly={true}
                    />

                    <CommonLabel label="Currency:" />
                    <CommonInput
                      value={selectedDetailedProduct.currency}
                      placeholder={"Enter currency"}
                      readonly={true}
                    />

                    <CommonLabel label="Stock:" />
                    <CommonInput
                      value={selectedDetailedProduct.stock}
                      placeholder={"Enter stock"}
                      readonly={true}
                    />

                    <CommonLabel label="SKU:" />
                    <CommonInput
                      value={selectedDetailedProduct.sku}
                      placeholder={"Enter sku"}
                      readonly={true}
                    />

                    <CommonLabel label="Category:" />
                    <CommonInput
                      value={selectedDetailedProduct.category}
                      placeholder={"Enter category"}
                      readonly={true}
                    />

                    <CommonLabel label="Brand:" />
                    <CommonInput
                      value={selectedDetailedProduct.brand}
                      placeholder={"Enter brand"}
                      readonly={true}
                    />

                    <CommonLabel label="URL:" />
                    <a
                      href={selectedDetailedProduct.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-blue-600 underline break-all"
                    >
                      {selectedDetailedProduct.url}
                    </a>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
};
export default Dashboard;
