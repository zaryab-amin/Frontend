import React from "react";

interface Media {
  name: string;
  lectures: string[];
}

interface CourseListProps {
  medias?: Media[];
}

const CourseList: React.FC<CourseListProps> = ({ medias }) => {
  return (
    <div className="row">
      <div className="col-md-12">
        <table className="table table-bordered">
          <thead>
            <tr>
              <th width="200">Name</th>
              <th>Videos</th>
            </tr>
          </thead>
          <tbody>
            {medias &&
              medias.map((media, index) => {
                return (
                  <tr key={`media-${index}`}>
                    <td>{media.name}</td>
                    <td>
                      {media.lectures.map((video, videoIndex) => {
                        return (
                          <video
                            key={`video-${videoIndex}`}
                            preload="auto"
                            width="320"
                            height="240"
                            controls
                          >
                            <source src={`${import.meta.env.VITE_SERVER_URL}${video}`} />
                            Your browser does not support the video tag.
                          </video>
                        );
                      })}
                    </td>
                  </tr>
                );
              })}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default CourseList;


