import React, { useState } from "react";
import { Modal, Upload, Progress } from "antd";
import { InboxOutlined } from "@ant-design/icons";
import * as XLSX from "xlsx";

const { Dragger } = Upload;

interface ExcelFileUploadProps {
  URL?: string;
  [key: string]: unknown;
}

interface UploadProgressEvent {
  loaded: number;
  total: number;
}

interface UploadOptions {
  onSuccess?: (response: unknown) => void;
  onError?: (error: { err: unknown }) => void;
  file: File;
  onProgress?: (progress: { percent: number }) => void;
}

const ExcelFileUpload: React.FC<ExcelFileUploadProps> = ({ URL, ...props }) => {
  const [progress, setProgress] = useState<number>(0);

  const onChange = (info: { file: File }) => {
    fileUploaded(info.file);
  };

  const onDrop = (_e: React.DragEvent) => {
    // File drop handler
  };

  const fileUploaded = (file: File) => {
    const isExcelFile =
      file.type === ".xlsx" ||
      file.type === ".xls" ||
      file.type ===
        "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet";
    // if (!isExcelFile) {
    //   message.error('You can only upload excel file!');
    // }
    // upload file
  };

  const uploadFile = async (options: UploadOptions) => {
    const { onSuccess, onError, file, onProgress } = options;

    const data = await file.arrayBuffer();
    const workbook = XLSX.read(data);
    const workSheet = workbook.Sheets["Users"];
    const jsonData = XLSX.utils.sheet_to_json(workSheet);
    const body = {
      data: jsonData,
    };
    const fmData = new FormData();
    const config = {
      headers: { "content-type": "multipart/form-data" },
      onUploadProgress: (event: UploadProgressEvent) => {
        const percent = Math.floor((event.loaded / event.total) * 100);
        setProgress(percent);
        if (percent === 100) {
          setTimeout(() => setProgress(0), 1000);
        }
        if (onProgress) {
          onProgress({ percent: (event.loaded / event.total) * 100 });
        }
      },
    };
    fmData.append("data", JSON.stringify(jsonData));
    // try {
    //   const res = await axios.post(URL, body);
    //   if (res.data) {
    //     if (onSuccess) {
    //       onSuccess(res.data);
    //     }
    //     if (res.data.message !== undefined) {
    //       const message = res.data.message;
    //       createToast({ title: `${message} `, type: "error" });
    //     } else {
    //       const length = res.data.result.length;
    //       createToast({ title: `${length} entries added` });
    //     }
    //   }
    //   if (onSuccess) {
    //     onSuccess("Ok");
    //   }
    // } catch (err) {
    //   if (onError) {
    //     onError({ err });
    //   }
    // }
  };

  return (
    <>
      <Dragger
        accept=".xlsx, .xls"
        multiple={false}
        customRequest={uploadFile}
        maxCount={1}
        onChange={onChange}
        onDrop={onDrop}
        {...props}
      >
        <p className="ant-upload-drag-icon">
          <InboxOutlined />
        </p>
        <p className="ant-upload-text">
          Click or drag file to this area to upload
        </p>
        <p className="ant-upload-hint">
          Support for a single or bulk upload. Strictly prohibit from uploading
          company data or other band files
        </p>
      </Dragger>
    </>
  );
};

export default ExcelFileUpload;


