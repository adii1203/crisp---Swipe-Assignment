import pdfToText from "react-pdftotext";

// Regex helpers
const emailRegex = /[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-z]{2,}/;
const phoneRegex = /(\+?\d{1,3})?[-.\s]?\d{10}/;
const nameRegex = /^[A-Z][a-z]+(\s[A-Z][a-z]+)+/;

async function convertPdfToText(file: File) {
  try {
    if (!file) {
      return "";
    }

    const text = await pdfToText(file);
    return text;
  } catch (error) {
    console.log(error);
  }
}

function parseFields(text: string) {
  const firstLine = text.split("\n")[0];
  const fullName = firstLine.split(" ").slice(0, 2).join(" ");
  const name = nameRegex.test(fullName) ? fullName : null;

  const email = text.match(emailRegex)?.[0].trim() || null;
  const phone = text.match(phoneRegex)?.[0].trim() || null;

  return {
    name,
    email,
    phone,
  };
}

export async function extractPdfdata(file: File) {
  const fileType = file.name.split(".")[1];

  let text: string | undefined = "";
  if (fileType === "pdf") {
    text = await convertPdfToText(file);
  } else {
    throw new Error("Unexpected file format");
  }

  return parseFields(text!);
}
