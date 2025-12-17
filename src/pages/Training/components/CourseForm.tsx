import React, { useState, FormEvent, ChangeEvent } from "react";
import { API_URL } from "../../../config/api";
import { usePostCourseFormDataMutation } from "../../../features/courses/postCourses";
import Editor from "../../../components/TextEditor";

const CourseForm: React.FC = () => {
  const [name, setName] = useState<string>("");
  const [videos, setVideos] = useState<FileList | null>(null);
  const [postCourseFormData] = usePostCourseFormDataMutation();

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    try {
      e.preventDefault();

      if (!videos) {
        return;
      }

      const formdata = new FormData();
      
      for (let i = 0; i < videos.length; i++) {
        formdata.append(`videos`, videos[i]);
      }

      formdata.append("name", name);
      
      // const res = await axios.post(`${API_URL}/course/create`, formdata, {
      //   headers: {
      //     "Content-Type": "multipart/form-data",
      //   },
      // });
      // const courseData = await postCourseFormData(formdata).unwrap();
      // alert(res);
    } catch (error) {
      if (error instanceof Error) {
        alert(error.message);
      }
    }
  };

  const handleVideoChange = (e: ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      setVideos(e.target.files);
    }
  };

  return (
    <>
      <form
        className="bg-white shadow-md rounded px-8 pt-6 pb-8 h-[50vh] mb-4"
        onSubmit={handleSubmit}
      >
        <div className="mb-4">
          <label
            htmlFor="name"
            className="block text-gray-700 text-sm font-bold mb-2"
          >
            Name
          </label>
          <input
            type="text"
            name="name"
            id="name"
            className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
            onChange={(e) => setName(e.target.value)}
            value={name}
          />
        </div>
        <div className="mb-4">
          <label
            htmlFor="videos"
            className="block text-gray-700 text-sm font-bold mb-2"
          >
            Upload Lectures
          </label>
          <input
            type="file"
            name="videos"
            id="videos"
            multiple
            accept=".mp4"
            className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
            onChange={handleVideoChange}
          />
        </div>
        <Editor />
        <button
          className="bg-blue-500 mt-5 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline"
          type="submit"
        >
          Submit
        </button>
      </form>
    </>
  );
};

export default CourseForm;

