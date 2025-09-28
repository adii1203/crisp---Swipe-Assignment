import { Button } from "./components/ui/button";
import {} from "lucide-react";
import IntervieweePage from "./page/IntervieweePage";
import InterviewerPage from "./page/InterviewerPage";
import React from "react";
function App() {
  const [isChatOpen, setIsChatOpen] = React.useState(true);
  return (
    <>
      <div>
        <header>
          <div className="bg-blue-600 h-28 flex items-center justify-center">
            <div className="flex gap-4">
              <Button
                onClick={() => setIsChatOpen(true)}
                className="bg-blue-900 hover:bg-blue-950 rounded-xl cursor-pointer"
                type="button"
                variant={"default"}>
                chat
              </Button>
              <Button
                onClick={() => setIsChatOpen(false)}
                className="bg-blue-900 hover:bg-blue-950 rounded-xl cursor-pointer"
                type="button"
                variant={"default"}>
                dashboard
              </Button>
            </div>
          </div>
        </header>

        <main>
          <div className="">
            {isChatOpen ? <IntervieweePage /> : <InterviewerPage />}
          </div>
        </main>
      </div>
    </>
  );
}

export default App;
