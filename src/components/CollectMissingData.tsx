import { addHistory } from "@/store/slices/history";
import type { AppDispatch } from "@/store/store";
import React from "react";
import { useDispatch } from "react-redux";

const fieldInfo = {
  name: {
    prompt:
      "Hi! I couldn’t find your name in the resume. Could you please enter your full name?",
    validation: {
      pattern: "^[A-Z][a-z]+(\\s[A-Z][a-z]+)+$",
      error:
        "that doesn’t look like a full name. Please enter your first and last name.",
    },
  },
  email: {
    prompt: "What’s your email address?",
    validation: {
      pattern: "^[\\w.%+-]+@[\\w.-]+\\.[a-zA-Z]{2,}$",
      error:
        "That doesn’t look like a valid email. Please try again, e.g., name@example.com.",
    },
  },
  phone: {
    prompt: "Can you share your phone number?",
    validation: {
      pattern: "^(\\+\\d{1,3}[- ]?)?\\d{10}$",
      error:
        "That doesn’t look like a valid phone number. Please enter digits only, with or without country code.",
    },
  },
};

type FieldKey = keyof typeof fieldInfo;

const CollectMissingData = ({
  queue,
  handleSubmit,
  handleSave,
}: {
  queue: FieldKey[];
  handleSubmit: () => void;
  handleSave: () => void;
}) => {
  const [index, setIndex] = React.useState(0);
  const [input, setInput] = React.useState("");
  const dispatch = useDispatch<AppDispatch>();

  const field = queue[index];
  const flow = fieldInfo[field];

  React.useEffect(() => {
    if (flow) {
      dispatch(
        addHistory({
          sender: "bot",
          message: flow.prompt,
        })
      );
    }
  }, [field]);

  const handleInputSubmit = () => {
    if (!flow) return;

    const refex = new RegExp(flow.validation.pattern);
    if (!refex.test(input)) {
      dispatch(
        addHistory({
          sender: "user",
          message: input,
        })
      );
      dispatch(
        addHistory({
          sender: "bot",
          message: flow.validation.error,
        })
      );

      setInput("");
      return;
    }

    dispatch(
      addHistory({
        sender: "user",
        message: input,
      })
    );

    if (index < queue.length - 1) {
      setIndex((i) => i + 1);
    } else {
      dispatch(
        addHistory({
          sender: "bot",
          message: "Thanks for sharing your info.",
        })
      );
    }
    setInput("");
    handleSave();
    handleSubmit();
  };

  return (
    <div>
      {/* {index !== queue.length && ( */}
      <div className="flex mt-4">
        <input
          className="flex-1 border rounded-l-md p-2"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder={`Type your ${field}`}
        />
        <button
          onClick={handleInputSubmit}
          className="bg-blue-500 text-white px-4 rounded-r-md">
          Send
        </button>
      </div>
      {/* )} */}
    </div>
  );
};

export default CollectMissingData;
