import { PDFParse } from "pdf-parse";

export async function parsePDF(file: File): Promise<string> {
  if (file.size === 0) {
    throw new Error("Cannot parse an empty PDF file.");
  }

  const parser = new PDFParse({ data: await file.arrayBuffer() });

  try {
    const result = await parser.getText();
    console.log("Parsed PDF text:", result.text);
    return result.text;
  } finally {
    await parser.destroy();
  }
}
