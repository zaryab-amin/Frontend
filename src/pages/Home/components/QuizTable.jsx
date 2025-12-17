import React from "react";

const QuizTable = ({ quizes, formatDate }) => {
  return (
    <div className="flex md:flex-row flex-col flex-wrap justify-left my-[3%] w-full">
      <table className="w-[100vh] ">
        <div className="my-2 w-[140vh] ">
          <thead className="my-2">
            <tr>
              <th className="w-[80vh] text-justify text-tableText">
                Quiz name
              </th>
              <th className="w-[35vh] text-justify text-tableText ">
                Questions
              </th>
              <th className="w-[35vh] text-justify text-tableText">
                Last updated
              </th>
            </tr>
          </thead>
        </div>
        <tbody className="my-2">
          {quizes.map((quiz) => (
            <div className="my-2 w-[140vh] bg-white px-[1%] rounded-lg shadow-lg py-[1%]">
              <tr>
                <td className="w-[80vh] text-justify mt-1">
                  <div>
                    <p>{quiz.name}</p>
                    <p className="text-tableText my-[0.5%]">
                      Created : {formatDate(quiz.createdAt)}
                    </p>
                  </div>
                </td>
                <td className="w-[35vh] text-justify ">
                  {quiz.questions.length}
                </td>
                <td className="w-[35vh] text-justify">
                  {formatDate(quiz.updatedAt)}
                </td>
              </tr>
            </div>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default QuizTable;
