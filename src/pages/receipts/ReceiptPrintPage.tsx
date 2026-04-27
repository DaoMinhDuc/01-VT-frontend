import { useEffect, useRef, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import IconButton from '@mui/material/IconButton';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import PrintIcon from '@mui/icons-material/Print';
import DescriptionIcon from '@mui/icons-material/Description';
import PictureAsPdfIcon from '@mui/icons-material/PictureAsPdf';
import SaveIcon from '@mui/icons-material/Save';
import Dialog from '@mui/material/Dialog';
import DialogTitle from '@mui/material/DialogTitle';
import DialogContent from '@mui/material/DialogContent';
import DialogActions from '@mui/material/DialogActions';
import Button from '@mui/material/Button';
import CloseIcon from '@mui/icons-material/Close';

import { AppButton, LoadingScreen } from '@/shared/components/common';
import { receiptsApi } from '@/features/receipts/api/receipts.api';
import type { WarehouseReceipt } from '@/shared/types';
import { exportToPDF, downloadPDF } from '@/shared/utils/exportPDF';
import { exportToWord } from '@/shared/utils/exportWord';
import dayjs from 'dayjs';
import toast from 'react-hot-toast';

export function ReceiptPrintPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const printRef = useRef<HTMLDivElement>(null);
  
  const [receipt, setReceipt] = useState<WarehouseReceipt | null>(null);
  const [formData, setFormData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [exportingPdf, setExportingPdf] = useState(false);
  const [exportingWord, setExportingWord] = useState(false);
  const [saving, setSaving] = useState(false);
  
  const [pdfPreviewUrl, setPdfPreviewUrl] = useState<string | null>(null);

  useEffect(() => {
    if (id) {
      receiptsApi.getById(Number(id)).then(data => {
        setReceipt(data);
        setFormData({
          departmentName: data.department?.name || '',
          companyName: data.companyName || '',
          warehouseName: data.warehouse?.name || '',
          warehouseLocation: data.warehouse?.location || '',
          supplierName: data.supplier?.name || '',
          deliveryPerson: data.deliveryPerson || '',
          documentReference: data.documentReference || '',
          debitAccount: data.debitAccount || '',
          creditAccount: data.creditAccount || '',
          totalAmountInWords: data.totalAmountInWords || '',
          items: data.items.map(i => ({ ...i }))
        });
      }).finally(() => setLoading(false));
    }
  }, [id]);

  const handlePreviewPDF = async () => {
    if (!printRef.current || !receipt) return;
    setExportingPdf(true);
    try {
      const url = await exportToPDF(printRef.current);
      setPdfPreviewUrl(url);
    } catch {
      toast.error('Lỗi khi tạo PDF Preview');
    } finally {
      setExportingPdf(false);
    }
  };

  const handleSaveAndPrint = async () => {
    if (!receipt || !formData) return;
    setSaving(true);
    try {
      const payload = {
        departmentName: formData.departmentName,
        warehouseName: formData.warehouseName,
        supplierName: formData.supplierName,
        companyName: formData.companyName,
        deliveryPerson: formData.deliveryPerson,
        documentReference: formData.documentReference,
        debitAccount: formData.debitAccount,
        creditAccount: formData.creditAccount,
        items: formData.items.map((i: any) => ({
          productId: i.productId,
          productName: i.productName,
          productCode: i.productCode,
          unitOfMeasure: i.unitOfMeasure,
          quantityDocument: i.quantityDocument,
          quantityActual: i.quantityActual,
          unitPrice: i.unitPrice,
        }))
      };
      
      const updated = await receiptsApi.update(receipt.id, payload);
      setReceipt(updated);
      toast.success('Đã lưu dữ liệu!');
      if (printRef.current) {
        await downloadPDF(printRef.current, updated);
      }
    } catch (e: any) {
      toast.error(e?.response?.data?.message || 'Lỗi khi lưu & in');
    } finally {
      setSaving(false);
    }
  };

  const handleExportWord = async () => {
    if (!receipt) return;
    setExportingWord(true);
    try {
      await exportToWord(receipt);
      toast.success('Đã xuất Word (.docx) thành công!');
    } catch {
      toast.error('Lỗi khi xuất Word');
    } finally {
      setExportingWord(false);
    }
  };

  const handleChange = (field: string, value: string) => {
    setFormData((prev: any) => ({ ...prev, [field]: value }));
  };

  const handleItemChange = (idx: number, field: string, value: string | number) => {
    setFormData((prev: any) => {
      const newItems = [...prev.items];
      newItems[idx] = { ...newItems[idx], [field]: value };
      newItems[idx].totalAmount = Number(newItems[idx].quantityActual || 0) * Number(newItems[idx].unitPrice || 0);
      return { ...prev, items: newItems };
    });
  };

  if (loading) return <LoadingScreen />;
  if (!receipt || !formData) return <Typography sx={{ textAlign: 'center', py: 10, color: 'text.secondary' }}>Không tìm thấy phiếu</Typography>;

  const date = dayjs(receipt.receiptDate);
  const totalSum = formData.items.reduce((s: number, i: any) => s + Number(i.totalAmount || 0), 0);

  const inputStyle = {
    border: 'none',
    borderBottom: '1px dotted #999',
    background: 'transparent',
    fontFamily: 'inherit',
    fontSize: 'inherit',
    outline: 'none',
    color: '#000',
    padding: '0 4px',
    width: 'auto'
  };

  return (
    <Box>
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 3, flexWrap: 'wrap' }} className="no-print">
        <IconButton onClick={() => navigate(-1)}>
          <ArrowBackIcon />
        </IconButton>
        <Box sx={{ flex: 1 }}>
          <Typography variant="h3">Phiếu Nhập Kho — {receipt.receiptNumber}</Typography>
          <Typography variant="subtitle1">Mẫu 01-VT · {date.format('DD/MM/YYYY')}</Typography>
        </Box>

        <Box sx={{ display: 'flex', gap: 1 }}>
          <AppButton
            variant="contained"
            color="info"
            startIcon={<DescriptionIcon />}
            loading={exportingWord}
            onClick={handleExportWord}
          >
            Xuất Word
          </AppButton>
          <AppButton
            variant="contained"
            color="secondary"
            startIcon={<PictureAsPdfIcon />}
            loading={exportingPdf}
            onClick={handlePreviewPDF}
          >
            Preview PDF
          </AppButton>
          <AppButton
            variant="contained"
            color="primary"
            startIcon={<SaveIcon />}
            loading={saving}
            onClick={handleSaveAndPrint}
          >
            Lưu & In PDF
          </AppButton>
        </Box>
      </Box>

      {/* Editable Print Template */}
      <Box sx={{ bgcolor: '#fff', boxShadow: 6, borderRadius: 2, overflow: 'hidden', maxWidth: 900, mx: 'auto', border: '1px solid', borderColor: 'divider' }}>
        <div
          ref={printRef}
          className="print-area"
          style={{ fontFamily: 'Times New Roman, serif', padding: '15mm 15mm 10mm', background: 'white' }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px' }}>
            <div style={{ fontSize: '12px', lineHeight: '1.8' }}>
              <div style={{ display: 'flex', alignItems: 'center' }}>
                <strong style={{ width: 50 }}>Đơn vị:</strong>
                <input 
                  style={{ ...inputStyle, flex: 1 }} 
                  value={formData.companyName || formData.departmentName} 
                  onChange={e => { handleChange('companyName', e.target.value); handleChange('departmentName', e.target.value); }} 
                  placeholder="................................"
                />
              </div>
              <div style={{ display: 'flex', alignItems: 'center' }}>
                <strong style={{ width: 50 }}>Bộ phận:</strong>
                <input 
                  style={{ ...inputStyle, flex: 1 }} 
                  value={formData.departmentName} 
                  onChange={e => handleChange('departmentName', e.target.value)} 
                  placeholder="................................"
                />
              </div>
            </div>
            <div style={{ textAlign: 'center', fontSize: '11px', lineHeight: '1.6' }}>
              <div><strong>Mẫu số 01-VT</strong></div>
              <div style={{ fontStyle: 'italic' }}>(Ban hành theo Thông tư số 200/2014/TT-BTC</div>
              <div style={{ fontStyle: 'italic' }}>ngày 22/12/2014 của Bộ Tài chính)</div>
            </div>
          </div>

          <div style={{ textAlign: 'center', margin: '20px 0 10px' }}>
            <div style={{ fontSize: '22px', fontWeight: 'bold', textTransform: 'uppercase', letterSpacing: '2px' }}>
              PHIẾU NHẬP KHO
            </div>
            <div style={{ fontSize: '12px', marginTop: '4px' }}>
              Ngày <strong>{date.format('DD')}</strong> tháng <strong>{date.format('MM')}</strong> năm <strong>{date.format('YYYY')}</strong>
            </div>
            <div style={{ fontSize: '12px', marginTop: '4px' }}>
              Số: <strong>{receipt.receiptNumber}</strong>
            </div>
          </div>

          <div style={{ fontSize: '12px', lineHeight: '2.2', marginBottom: '15px' }}>
            <div style={{ display: 'flex', alignItems: 'center' }}>
              <span style={{ whiteSpace: 'nowrap' }}>- Họ và tên người giao: </span>
              <input style={{ ...inputStyle, flex: 1, margin: '0 10px' }} value={formData.deliveryPerson} onChange={e => handleChange('deliveryPerson', e.target.value)} placeholder="............................................................" />
            </div>
            <div style={{ display: 'flex', alignItems: 'center' }}>
              <span style={{ whiteSpace: 'nowrap' }}>- Theo chứng từ số: </span>
              <input style={{ ...inputStyle, width: 250, margin: '0 10px' }} value={formData.documentReference} onChange={e => handleChange('documentReference', e.target.value)} placeholder=".........................................." />
              <span style={{ whiteSpace: 'nowrap' }}> của nhà cung cấp: </span>
              <input style={{ ...inputStyle, flex: 1, marginLeft: 10 }} value={formData.supplierName} onChange={e => handleChange('supplierName', e.target.value)} placeholder=".........................................." />
            </div>
            <div style={{ display: 'flex', alignItems: 'center' }}>
              <span style={{ whiteSpace: 'nowrap' }}>- Nhập tại kho: </span>
              <input style={{ ...inputStyle, width: 200, margin: '0 10px' }} value={formData.warehouseName} onChange={e => handleChange('warehouseName', e.target.value)} placeholder="..................................." />
              <span style={{ whiteSpace: 'nowrap' }}>địa điểm: </span>
              <input style={{ ...inputStyle, flex: 1, marginLeft: 10 }} value={formData.warehouseLocation} onChange={e => handleChange('warehouseLocation', e.target.value)} placeholder="..................................." />
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '50px' }}>
              <div>- Nợ TK: <input style={{ ...inputStyle, width: 100 }} value={formData.debitAccount} onChange={e => handleChange('debitAccount', e.target.value)} placeholder="............" /></div>
              <div>- Có TK: <input style={{ ...inputStyle, width: 100 }} value={formData.creditAccount} onChange={e => handleChange('creditAccount', e.target.value)} placeholder="............" /></div>
            </div>
          </div>

          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '12px', marginBottom: '15px' }}>
            <thead>
              <tr style={{ background: '#f9fafb' }}>
                {[
                  { label: 'STT', w: '4%' },
                  { label: 'Tên, nhãn hiệu, quy cách, phẩm chất vật tư, dụng cụ, sản phẩm, hàng hóa', w: '29%' },
                  { label: 'Mã số', w: '9%' },
                  { label: 'Đơn vị tính', w: '8%' },
                  { label: 'Số lượng theo CT', w: '11%' },
                  { label: 'Số lượng thực nhập', w: '11%' },
                  { label: 'Đơn giá', w: '13%' },
                  { label: 'Thành tiền', w: '15%' },
                ].map((col) => (
                  <th key={col.label} style={{ border: '1px solid #000', padding: '6px 4px', width: col.w, textAlign: 'center', verticalAlign: 'middle', fontWeight: 'bold' }}>{col.label}</th>
                ))}
              </tr>
              <tr style={{ background: '#f9fafb', fontSize: '11px', color: '#555' }}>
                {['A', 'B', 'C', 'D', '1', '2', '3', '4'].map((c) => (
                  <td key={c} style={{ border: '1px solid #000', padding: '2px 4px', textAlign: 'center' }}>{c}</td>
                ))}
              </tr>
            </thead>
            <tbody>
              {formData.items.map((item: any, idx: number) => (
                <tr key={item.id ?? idx}>
                  <td style={{ border: '1px solid #000', padding: '4px', textAlign: 'center' }}>{idx + 1}</td>
                  <td style={{ border: '1px solid #000', padding: '4px' }}>
                    <input style={{ ...inputStyle, width: '100%', borderBottom: 'none' }} value={item.productName} onChange={e => handleItemChange(idx, 'productName', e.target.value)} />
                  </td>
                  <td style={{ border: '1px solid #000', padding: '4px', textAlign: 'center' }}>
                    <input style={{ ...inputStyle, width: '100%', textAlign: 'center', borderBottom: 'none' }} value={item.productCode} onChange={e => handleItemChange(idx, 'productCode', e.target.value)} />
                  </td>
                  <td style={{ border: '1px solid #000', padding: '4px', textAlign: 'center' }}>
                    <input style={{ ...inputStyle, width: '100%', textAlign: 'center', borderBottom: 'none' }} value={item.unitOfMeasure} onChange={e => handleItemChange(idx, 'unitOfMeasure', e.target.value)} />
                  </td>
                  <td style={{ border: '1px solid #000', padding: '4px' }}>
                    <input type="number" style={{ ...inputStyle, width: '100%', textAlign: 'right', borderBottom: 'none' }} value={item.quantityDocument} onChange={e => handleItemChange(idx, 'quantityDocument', e.target.value)} />
                  </td>
                  <td style={{ border: '1px solid #000', padding: '4px' }}>
                    <input type="number" style={{ ...inputStyle, width: '100%', textAlign: 'right', borderBottom: 'none' }} value={item.quantityActual} onChange={e => handleItemChange(idx, 'quantityActual', e.target.value)} />
                  </td>
                  <td style={{ border: '1px solid #000', padding: '4px' }}>
                    <input type="number" style={{ ...inputStyle, width: '100%', textAlign: 'right', borderBottom: 'none' }} value={item.unitPrice} onChange={e => handleItemChange(idx, 'unitPrice', e.target.value)} />
                  </td>
                  <td style={{ border: '1px solid #000', padding: '4px', textAlign: 'right' }}>
                    {Number(item.totalAmount).toLocaleString('vi-VN')}
                  </td>
                </tr>
              ))}
              {Array.from({ length: Math.max(0, 4 - formData.items.length) }).map((_, i) => (
                <tr key={`e${i}`}>
                  {Array.from({ length: 8 }).map((_, j) => (
                    <td key={j} style={{ border: '1px solid #000', padding: '4px', height: '26px' }}>&nbsp;</td>
                  ))}
                </tr>
              ))}
              <tr style={{ background: '#fafafa', fontWeight: 'bold' }}>
                <td colSpan={7} style={{ border: '1px solid #000', padding: '6px 8px', textAlign: 'right' }}>Cộng:</td>
                <td style={{ border: '1px solid #000', padding: '6px 4px', textAlign: 'right' }}>
                  {totalSum.toLocaleString('vi-VN')}
                </td>
              </tr>
            </tbody>
          </table>

          <div style={{ fontSize: '12px', lineHeight: '2', marginBottom: '20px' }}>
            <div style={{ display: 'flex', alignItems: 'center' }}>
              <span style={{ whiteSpace: 'nowrap' }}>- Tổng số tiền (viết bằng chữ): </span>
              <input style={{ ...inputStyle, flex: 1, fontStyle: 'italic', margin: '0 10px', fontWeight: 'bold' }} value={formData.totalAmountInWords || ''} onChange={e => handleChange('totalAmountInWords', e.target.value)} placeholder="..........................................................................." />
            </div>
            <div>- Số chứng từ gốc kèm theo: .............. chứng từ.</div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', textAlign: 'center', fontSize: '12px', marginTop: '10px' }}>
            {[
              { role: 'Người lập phiếu', note: '(Ký, họ tên)', name: receipt.createdBy?.fullName },
              { role: 'Người giao hàng', note: '(Ký, họ tên)', name: formData.deliveryPerson },
              { role: 'Thủ kho', note: '(Ký, họ tên)' },
              { role: 'Kế toán trưởng', note: '(Hoặc kế toán viên)' },
            ].map((s) => (
              <div key={s.role}>
                <div style={{ fontWeight: 'bold' }}>{s.role}</div>
                <div style={{ fontStyle: 'italic', color: '#666', fontSize: '11px', marginBottom: '60px' }}>{s.note}</div>
                <div style={{ borderTop: '1px dotted #999', paddingTop: '4px', color: '#333', fontSize: '12px', minHeight: '20px', width: '80%', margin: '0 auto' }}>
                  {s.name || ''}
                </div>
              </div>
            ))}
          </div>

          <div style={{ textAlign: 'center', fontSize: '11px', color: '#666', marginTop: '20px', fontStyle: 'italic' }}>
            Ngày {date.format('DD')} tháng {date.format('MM')} năm {date.format('YYYY')}
          </div>
        </div>
      </Box>

      {/* PDF Preview Modal */}
      <Dialog 
        open={!!pdfPreviewUrl} 
        onClose={() => setPdfPreviewUrl(null)}
        maxWidth="lg"
        fullWidth
        sx={{ '& .MuiDialog-paper': { height: '90vh' } }}
      >
        <DialogTitle sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', p: 2 }}>
          <Typography variant="h6">Xem Trước Bản In (PDF)</Typography>
          <IconButton onClick={() => setPdfPreviewUrl(null)} size="small"><CloseIcon /></IconButton>
        </DialogTitle>
        <DialogContent dividers sx={{ p: 0, overflow: 'hidden' }}>
          {pdfPreviewUrl && (
            <iframe 
              src={pdfPreviewUrl} 
              width="100%" 
              height="100%" 
              style={{ border: 'none' }}
              title="PDF Preview"
            />
          )}
        </DialogContent>
        <DialogActions sx={{ p: 2 }}>
          <Button onClick={() => setPdfPreviewUrl(null)}>Đóng</Button>
          <AppButton 
            variant="contained" 
            color="primary" 
            startIcon={<PrintIcon />}
            loading={saving}
            onClick={async () => {
              await handleSaveAndPrint();
              setPdfPreviewUrl(null);
            }}
          >
            In Ngay
          </AppButton>
        </DialogActions>
      </Dialog>
    </Box>
  );
}
