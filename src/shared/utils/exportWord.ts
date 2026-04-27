import {
  Document, Packer, Paragraph, Table, TableRow, TableCell,
  TextRun, AlignmentType, WidthType, BorderStyle,
  ShadingType,
} from 'docx';
import { saveAs } from 'file-saver';
import type { WarehouseReceipt } from '@/shared/types';
import dayjs from 'dayjs';

const border = {
  top: { style: BorderStyle.SINGLE, size: 6, color: '000000' },
  bottom: { style: BorderStyle.SINGLE, size: 6, color: '000000' },
  left: { style: BorderStyle.SINGLE, size: 6, color: '000000' },
  right: { style: BorderStyle.SINGLE, size: 6, color: '000000' },
};

function cell(
  text: string,
  opts: {
    bold?: boolean;
    center?: boolean;
    width?: number;
    shade?: boolean;
    colSpan?: number;
  } = {},
): TableCell {
  return new TableCell({
    columnSpan: opts.colSpan,
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    borders: border as any,
    shading: opts.shade ? { type: ShadingType.SOLID, color: 'F2F2F2' } : undefined,
    width: opts.width ? { size: opts.width, type: WidthType.DXA } : undefined,
    children: [
      new Paragraph({
        alignment: opts.center ? AlignmentType.CENTER : AlignmentType.LEFT,
        children: [
          new TextRun({
            text,
            bold: opts.bold,
            font: 'Times New Roman',
            size: 22,
          }),
        ],
      }),
    ],
  });
}

function para(
  text: string,
  opts: { bold?: boolean; center?: boolean; size?: number; space?: number } = {},
): Paragraph {
  return new Paragraph({
    alignment: opts.center ? AlignmentType.CENTER : AlignmentType.LEFT,
    spacing: { after: opts.space ?? 80 },
    children: [
      new TextRun({
        text,
        bold: opts.bold,
        font: 'Times New Roman',
        size: opts.size ?? 22,
      }),
    ],
  });
}

export async function exportToWord(receipt: WarehouseReceipt): Promise<void> {
  const date = dayjs(receipt.receiptDate);
  const colWidths = [500, 2800, 900, 800, 1000, 1000, 1150, 1200];
  const headerLabels = [
    'STT',
    'Tên, nhãn hiệu, quy cách, phẩm chất vật tư, dụng cụ, sản phẩm, hàng hóa',
    'Mã số',
    'Đơn vị tính',
    'Số lượng theo chứng từ',
    'Số lượng thực nhập',
    'Đơn giá',
    'Thành tiền',
  ];

  const headerRow = new TableRow({
    children: headerLabels.map((label, i) =>
      cell(label, { bold: true, center: true, shade: true, width: colWidths[i] }),
    ),
  });

  const subRow = new TableRow({
    children: ['A', 'B', 'C', 'D', '1', '2', '3', '4'].map((l, i) =>
      cell(l, { center: true, shade: true, width: colWidths[i] }),
    ),
  });
  const itemRows = receipt.items.map((item, idx) =>
    new TableRow({
      children: [
        cell(String(idx + 1), { center: true, width: colWidths[0] }),
        cell(item.productName, { width: colWidths[1] }),
        cell(item.productCode || '', { center: true, width: colWidths[2] }),
        cell(item.unitOfMeasure, { center: true, width: colWidths[3] }),
        cell(Number(item.quantityDocument).toLocaleString('vi-VN'), { center: true, width: colWidths[4] }),
        cell(Number(item.quantityActual).toLocaleString('vi-VN'), { center: true, width: colWidths[5] }),
        cell(Number(item.unitPrice).toLocaleString('vi-VN'), { center: true, width: colWidths[6] }),
        cell(Number(item.totalAmount).toLocaleString('vi-VN'), { center: true, width: colWidths[7] }),
      ],
    }),
  );
  const emptyRowCount = Math.max(0, 3 - receipt.items.length);
  const emptyRows = Array.from({ length: emptyRowCount }, () =>
    new TableRow({
      children: colWidths.map((w) => cell('', { width: w })),
    }),
  );
  const totalRow = new TableRow({
    children: [
      cell('Cộng:', { bold: true, center: true, colSpan: 7, shade: true }),
      cell(Number(receipt.totalAmount).toLocaleString('vi-VN'), { bold: true, center: true, width: colWidths[7] }),
    ],
  });

  const itemsTable = new Table({
    width: { size: 100, type: WidthType.PERCENTAGE },
    rows: [headerRow, subRow, ...itemRows, ...emptyRows, totalRow],
  });

  const doc = new Document({
    sections: [
      {
        properties: {
          page: {
            margin: { top: 720, bottom: 720, left: 900, right: 900 },
          },
        },
        children: [
          para(`Đơn vị: ${receipt.companyName || receipt.department?.name || '..............................'}`, { size: 20 }),
          para(`Bộ phận: ${receipt.department?.name || '..............................'}`, { size: 20, space: 120 }),
          para('PHIẾU NHẬP KHO', { bold: true, center: true, size: 32, space: 40 }),
          para(`Mẫu số 01-VT (Ban hành theo Thông tư số 200/2014/TT-BTC ngày 22/12/2014 của Bộ Tài chính)`, {
            center: true, size: 18, space: 40,
          }),
          para(
            `Ngày ${date.format('DD')} tháng ${date.format('MM')} năm ${date.format('YYYY')}`,
            { center: true, size: 22, space: 40 },
          ),
          para(`Số: ${receipt.receiptNumber}`, { bold: true, center: true, size: 22, space: 160 }),
          para(
            `- Họ và tên người giao: ${receipt.deliveryPerson || '..................................'}    Theo: ${receipt.documentReference || '..........................'}`,
            { size: 22, space: 60 },
          ),
          para(
            `- Nhập tại kho: ${receipt.warehouse?.name || '..................................'}    Địa điểm: ${receipt.warehouse?.location || '..........................'}`,
            { size: 22, space: 60 },
          ),
          para(
            `- Nợ TK: ${receipt.debitAccount || '..........'}    -  Có TK: ${receipt.creditAccount || '..........'}`,
            { size: 22, space: 200 },
          ),
          itemsTable,
          para('', { space: 80 }),
          para(`- Tổng số tiền (viết bằng chữ): ${receipt.totalAmountInWords || '...'}`, { size: 22, space: 60 }),
          para('- Số chứng từ gốc kèm theo: .............. chứng từ.', { size: 22, space: 300 }),
          new Table({
            width: { size: 100, type: WidthType.PERCENTAGE },
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            borders: {
              top: { style: BorderStyle.NONE, size: 0, color: 'FFFFFF' },
              bottom: { style: BorderStyle.NONE, size: 0, color: 'FFFFFF' },
              left: { style: BorderStyle.NONE, size: 0, color: 'FFFFFF' },
              right: { style: BorderStyle.NONE, size: 0, color: 'FFFFFF' },
              insideHorizontal: { style: BorderStyle.NONE, size: 0, color: 'FFFFFF' },
              insideVertical: { style: BorderStyle.NONE, size: 0, color: 'FFFFFF' },
            } as unknown as any,
            rows: [
              new TableRow({
                children: [
                  ['Người lập phiếu', '(Ký, họ tên)'],
                  ['Người giao hàng', '(Ký, họ tên)'],
                  ['Thủ kho', '(Ký, họ tên)'],
                  ['Kế toán trưởng', '(Hoặc kế toán viên)'],
                ].map(([role, note]) =>
                  new TableCell({
                    // eslint-disable-next-line @typescript-eslint/no-explicit-any
                    borders: {
                      top: { style: BorderStyle.NONE, size: 0, color: 'FFFFFF' },
                      bottom: { style: BorderStyle.NONE, size: 0, color: 'FFFFFF' },
                      left: { style: BorderStyle.NONE, size: 0, color: 'FFFFFF' },
                      right: { style: BorderStyle.NONE, size: 0, color: 'FFFFFF' },
                    // eslint-disable-next-line @typescript-eslint/no-explicit-any
                    } as any,
                    children: [
                      new Paragraph({
                        alignment: AlignmentType.CENTER,
                        children: [new TextRun({ text: role, bold: true, font: 'Times New Roman', size: 22 })],
                      }),
                      new Paragraph({
                        alignment: AlignmentType.CENTER,
                        spacing: { after: 800 },
                        children: [new TextRun({ text: note, italics: true, font: 'Times New Roman', size: 20 })],
                      }),
                      new Paragraph({
                        alignment: AlignmentType.CENTER,
                        children: [new TextRun({ text: '...........', font: 'Times New Roman', size: 22 })],
                      }),
                    ],
                  }),
                ),
              }),
            ],
          }),
        ],
      },
    ],
  });

  const blob = await Packer.toBlob(doc);
  saveAs(blob, `PhieuNhapKho_${receipt.receiptNumber}_${date.format('DDMMYYYY')}.docx`);
}
