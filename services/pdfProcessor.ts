
/**
 * Since we're using a global script for PDF.js, we declare the types here or cast to any.
 */
declare const pdfjsLib: any;

export async function extractTextFromPdf(file: File): Promise<string> {
  if (typeof pdfjsLib === 'undefined') {
    throw new Error("PDF library (pdf.js) is not available. Please check your internet connection.");
  }
  
  try {
    // Ensure worker is configured
    if (!pdfjsLib.GlobalWorkerOptions.workerSrc) {
      pdfjsLib.GlobalWorkerOptions.workerSrc = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';
    }

    const arrayBuffer = await file.arrayBuffer();
    // Use Uint8Array to be safe with getDocument
    const loadingTask = pdfjsLib.getDocument({ data: new Uint8Array(arrayBuffer) });
    const pdf = await loadingTask.promise;
    let fullText = '';

    for (let i = 1; i <= pdf.numPages; i++) {
      const page = await pdf.getPage(i);
      const content = await page.getTextContent();
      // Combine text items with proper spacing
      const pageText = content.items
        .map((item: any) => item.str)
        .join(' ');
      fullText += pageText + '\n\n';
    }

    if (!fullText.trim()) {
      throw new Error("The PDF appears to be empty or contains no extractable text (it might be scanned images).");
    }

    return fullText.trim();
  } catch (err: any) {
    console.error("PDF extraction error:", err);
    throw new Error(err.message || "Failed to extract text from the PDF.");
  }
}
