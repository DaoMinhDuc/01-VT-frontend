import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';
import type { WarehouseReceipt } from '@/shared/types';
import dayjs from 'dayjs';

/**
 * Xuất phiếu nhập kho sang PDF bằng cách chụp DOM element
 * @param element - DOM element chứa template phiếu in
 * @param receipt  - Dữ liệu phiếu để đặt tên file
 */
export async function exportToPDF(
  element: HTMLElement,
): Promise<string> {
  const canvas = await html2canvas(element, {
    scale: 2,
    useCORS: true,
    backgroundColor: '#ffffff',
    logging: false,
    windowWidth: element.scrollWidth,
    windowHeight: element.scrollHeight,
  });

  const imgData = canvas.toDataURL('image/jpeg', 0.95);
  const imgWidth = canvas.width;
  const imgHeight = canvas.height;
  const pdfWidth = 210;
  const pdfHeight = (imgHeight * pdfWidth) / imgWidth;

  const pdf = new jsPDF({
    orientation: pdfHeight > pdfWidth ? 'portrait' : 'landscape',
    unit: 'mm',
    format: 'a4',
  });
  const pageHeight = 297;
  let heightLeft = pdfHeight;
  let position = 0;

  pdf.addImage(imgData, 'JPEG', 0, position, pdfWidth, pdfHeight);
  heightLeft -= pageHeight;

  if (heightLeft > 0) {
    while (heightLeft > 0) {
      position = heightLeft - pdfHeight;
      pdf.addPage();
      pdf.addImage(imgData, 'JPEG', 0, position, pdfWidth, pdfHeight);
      heightLeft -= pageHeight;
    }
  }
  const blob = pdf.output('blob');
  return URL.createObjectURL(blob);
}

export async function downloadPDF(element: HTMLElement, receipt: WarehouseReceipt): Promise<void> {
  const url = await exportToPDF(element);
  const date = dayjs(receipt.receiptDate);
  const filename = `PhieuNhapKho_${receipt.receiptNumber}_${date.format('DDMMYYYY')}.pdf`;
  
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
