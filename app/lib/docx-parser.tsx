import mammoth from "mammoth";

export async function  parseDOCX(file:File):Promise<string> {

  if(file.size === 0){
    throw new Error("File is empty");
  }
  try{
    const arrayBuffer = await file.arrayBuffer();
    const result = await mammoth.convertToHtml({ arrayBuffer });
    return result.value;
  } catch (error) {
    throw new Error("Failed to parse DOCX file");
  }
}
