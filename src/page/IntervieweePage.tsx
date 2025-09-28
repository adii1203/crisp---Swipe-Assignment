import CollectMissingData from "@/components/CollectMissingData";
import UploadResume from "@/components/UploadResume";
import { addHistory } from "@/store/slices/history";
import type { AppDispatch, RootState } from "@/store/store";
import { extractPdfdata } from "@/utils/parser";
import React from "react";
import { useDispatch, useSelector } from "react-redux";

type Key = "name" | "email" | "phone";
const IntervieweePage = () => {
  const [status, setStatus] = React.useState("NOT_STARTED");
  const history = useSelector((state: RootState) => state.history);

  const [missingQueue, setMissingQueue] = React.useState<
    ("name" | "email" | "phone")[]
  >([]);

  const dispatch = useDispatch<AppDispatch>();

  const extractPdf = async (file: File) => {
    const data = await extractPdfdata(file);

    const missing: Key[] = [];

    for (const key in data) {
      if (
        data[key as Key] === null &&
        ["name", "email", "phone"].includes(key)
      ) {
        missing.push(key as Key);
      }
    }

    setMissingQueue(missing);

    if (missing.length > 0) {
      setStatus("COLLECTING_INFO");
    } else {
      setStatus("READY_FOR_INTERVIEW");
    }

    dispatch(
      addHistory({
        message: file.name,
        sender: "user",
      })
    );
  };

  const handleFileChange = (file: File) => {
    return extractPdf(file);
  };

  React.useEffect(() => {
    dispatch(
      addHistory({
        message: "Upload your resume to get started.",
        sender: "bot",
      })
    );
  }, []);

  return (
    <div className="container mx-auto">
      <div className="border shadow-2xl min-h-screen w-[60%] mx-auto px-2 py-8">
        <div className="flex flex-col gap-3">
          {history.map((h) => (
            <div key={h.id}>
              {h.sender === "bot" ? (
                <Bot text={h.message} />
              ) : (
                <User text={h.message} />
              )}
            </div>
          ))}
        </div>
        {status === "NOT_STARTED" && (
          <UploadResume handleFileChange={handleFileChange} />
        )}

        {status === "COLLECTING_INFO" && (
          <CollectMissingData
            queue={missingQueue}
            handleSave={() => {}}
            handleSubmit={() => {}}
          />
        )}
      </div>
    </div>
  );
};

const Bot = ({ text }: { text: string }) => {
  return (
    <div className={"px-4 py-2 rounded-full w-fit flex bg-blue-500 text-white"}>
      <p>{text}</p>
    </div>
  );
};
const User = ({ text }: { text: string }) => {
  return (
    <div
      className={
        "px-4 py-2 rounded-full bg-gray-200 text-black flex w-fit justify-end"
      }>
      <p>{text}</p>
    </div>
  );
};

export default IntervieweePage;
