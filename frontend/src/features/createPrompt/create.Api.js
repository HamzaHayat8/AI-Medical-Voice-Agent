import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const createPrompt = createApi({
  reducerPath: "createPrompt",
  baseQuery: fetchBaseQuery({
    baseUrl: "http://localhost:3000/v1/prompt",
    credentials: "include",
  }),

  tagTypes: ["Prompt"],

  endpoints: (builder) => ({
    Prompt: builder.mutation({
      query: (data) => ({
        url: "/create",
        method: "POST",
        body: data,
      }),
      invalidatesTags: ["Prompt"],
    }),
    getPrompt: builder.query({
      query: () => "/getdata",
      providesTags: ["Prompt"],
    }),
  }),
});

export const { usePromptMutation, useGetPromptQuery } = createPrompt;
