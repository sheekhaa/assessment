import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export interface Product {
  id: number;
  name: string;
  description: string,
  price: number;
  currency: string;
  stock: number;
  sku: string;
  category: string;
  brand: string;
  url: string;
}

export const productApi = createApi({
  reducerPath: "productApi", //name in store
  baseQuery: fetchBaseQuery({ baseUrl: "https://ca150b3588b467772e90.free.beeceptor.com"}), //backend url
  tagTypes: ["Product"],
  endpoints: (build) =>({
    getProduct: build.query<Product[], void>({
      query:()=> "api/products",//endpoint same as in postman
      providesTags: ["Product"]
    }),

    createProduct: build.mutation<Product, Partial<Product>>({
      query:(product)=> ({
        url: "api/products",
        method: "POST",
        body: product
        
      }),
      invalidatesTags: ["Product"]
    }),

    updateProduct:build.mutation<Product, Partial<Product>&{id: number}>({
      query:(product)=> ({
        url: `api/products/${product.id}`,
        method: "PATCH",
        body: product
      }),
      invalidatesTags: ["Product"]
    }),
    // delete
    deleteProduct: build.mutation<void, number>({
      query:(id)=>({
        url:`api/products/${id}`,
        method: "DELETE",
      }),
      invalidatesTags:["Product"]
    })   
  })   
})

export const {useGetProductQuery, useCreateProductMutation, useUpdateProductMutation, useDeleteProductMutation} = productApi
