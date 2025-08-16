
import { Api } from '@/config/api'
import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'



export const todoData = createApi({
    reducerPath: 'todoData',
    baseQuery: fetchBaseQuery({ baseUrl: Api }),
    tagTypes: ["User", "UserID"],
    endpoints: (builder) => ({
        getData: builder.query({
            query: () => `api/to-dos`,
            providesTags: ["User"]
        }),
        adDat: builder.mutation({
            query: (fd) => ({
                url: "api/to-dos",
                method: "POST",
                body: fd
            }),
            invalidatesTags: ["User"]
        }),
        EdData: builder.mutation({
            query: (obj: { name: string, id: number, description: string }) => ({
                url: `api/to-dos`,
                method: "PUT",
                body: obj
            }),
            invalidatesTags: ["User"]
        }),
        Del: builder.mutation({
            query: (id: number) => ({
                url: `api/to-dos?id=${id}`,
                method: "DELETE",
            }),
            invalidatesTags: ["User"]
        }),
        isCom: builder.mutation({
            query: (id: number) => ({
                url: `completed?id=${id}`,
                method: "PUT"
            }),
            invalidatesTags: ["User"]
        }),
        posIm: builder.mutation({
            query: ({ im, id }) => ({
                url: `api/to-dos/${id}/images`,
                method: "POST",
                body: im
            }),
            invalidatesTags: ["User"]
        }),
        GetId: builder.query({
            query: (id) => ({
                url: `api/to-dos/${id}`,
            }),
            providesTags: ["UserID"]
        }),
        DelIm: builder.mutation({
            query: (id: number) => ({
                url: `api/to-dos/images/${id}`,
                method: "DELETE",
            }),
            invalidatesTags: ["UserID"]
        })
    }),


})


export const { useGetDataQuery, useAdDatMutation, useEdDataMutation, useDelMutation, useIsComMutation, usePosImMutation, useGetIdQuery, useDelImMutation } = todoData