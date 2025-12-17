import { apiSlice } from "../../config/apiSlice";

export const folderApiSlice = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    createFolder: builder.mutation({
      query: (body) => ({
        url: "/folder/",
        method: "POST",
        body: { ...body },
      }),
    }),
    renameFolder: builder.mutation({
      query: (body) => ({
        url: "/folder/",
        method: "PUT",
        body: { ...body },
      }),
    }),
    deleteFolder: builder.mutation({
      query: (body) => ({
        url: "/folder/delete",
        method: "PUT",
        body: { ...body },
      }),
    }),
    getFolders: builder.query({
      query: (options) => {
        console.log("folder options----------->", options);
        const { currentFolderId } = options;
        return {
          url: "/folder/",
          params: {
            folderId: currentFolderId,
          },
        };
      },
      keepUnusedDataFor: 5,
      cacheStrategy: "cache-first",
    }),
  }),
});

export const {
  useCreateFolderMutation,
  useGetFoldersQuery,
  useRenameFolderMutation,
  useDeleteFolderMutation,
} = folderApiSlice;
