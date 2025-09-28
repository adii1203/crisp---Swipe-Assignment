import { Label } from "./ui/label";
import { Input } from "./ui/input";

const UploadResume = ({
  handleFileChange,
}: {
  handleFileChange: (file: File) => void;
}) => {
  return (
    <div className="grid w-full max-w-sm items-center gap-3">
      <Label className="sr-only" htmlFor="resume">
        Resume
      </Label>
      <Input
        onChange={(e) => {
          if (e.target.files && e.target.files.length > 0) {
            handleFileChange(e.target.files[0]);
          }
        }}
        id="resume"
        type="file"
        multiple={false}
        accept=".pdf"
      />
    </div>
  );
};

export default UploadResume;
