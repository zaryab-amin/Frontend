import React from "react";
import { AiOutlineClose } from "react-icons/ai";

const CreateQuizFromTemplate = ({
  setQuizName,
  setShowCreateQuiz,
  handleCreateQuizByTemplate,
}) => {
  return (
    <div>
      <div className="justify-center items-center flex overflow-x-hidden overflow-y-auto fixed inset-0 z-50 outline-none focus:outline-none">
        <div className="relative w-[50vh] my-6 mx-auto max-w-3xl">
          {/*content*/}
          <div className="border-0 rounded-lg shadow-lg relative flex flex-col w-full bg-white outline-none focus:outline-none">
            {/*header*/}
            <div className="flex items-start justify-between p-5rounded-t">
              <button
                className="p-1 ml-auto mr-[2%] mt-[1%] bg-transparent border-0 text-black opacity-5 float-right text-3xl leading-none font-semibold outline-none focus:outline-none"
                onClick={() => setShowCreateQuiz(false)}
              >
                <AiOutlineClose className=" text-black" />
              </button>
            </div>
            {/*body*/}
            <div className="relative px-6 py-1 flex-auto ">
              <p className="my-4 text-black text-lg leading-relaxed w-full">
                Create a new Quiz from this template
              </p>
              <input
                type="text"
                className="p-2 w-full rounded-lg border-[1px] border-slate-400 focus:border-violet active:border-violet"
                placeholder="name yout quiz"
                onChange={(e) => setQuizName(e.target.value)}
              />
            </div>
            {/*footer*/}
            <div className="flex items-center justify-end p-6  rounded-b">
              <button
                className="text-red-500 background-transparent border-[2px] rounded-lg border-red text-red font-bold uppercase px-6 py-2 text-sm outline-none focus:outline-none mr-1 mb-1 ease-linear transition-all duration-150"
                type="button"
                onClick={() => setShowCreateQuiz(false)}
              >
                Cancel
              </button>
              <button
                className="bg-violet rounded-lg text-white active:bg-emerald-600 font-bold uppercase text-sm px-6 py-2.5  shadow hover:shadow-lg outline-none focus:outline-none mr-1 mb-1 ease-linear transition-all duration-150"
                type="button"
                onClick={handleCreateQuizByTemplate}
              >
                Create QUiz
              </button>
            </div>
          </div>
        </div>
      </div>
      <div className="opacity-25 fixed inset-0 z-40 bg-black"></div>
    </div>
  );
};

export default CreateQuizFromTemplate;
