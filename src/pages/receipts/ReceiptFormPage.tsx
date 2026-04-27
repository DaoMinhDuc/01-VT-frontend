import { useEffect, useState, useCallback } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useForm, useFieldArray, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Typography from '@mui/material/Typography';
import TextField from '@mui/material/TextField';
import Autocomplete from '@mui/material/Autocomplete';
import Button from '@mui/material/Button';
import IconButton from '@mui/material/IconButton';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import TableFooter from '@mui/material/TableFooter';

import AddIcon from '@mui/icons-material/Add';
import DeleteIcon from '@mui/icons-material/Delete';
import SaveIcon from '@mui/icons-material/Save';
import PrintIcon from '@mui/icons-material/Print';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import toast from 'react-hot-toast';
import dayjs from 'dayjs';
import { AppButton, LoadingScreen } from '@/shared/components/common';
import { receiptsApi } from '@/features/receipts/api/receipts.api';
import { departmentsApi, warehousesApi, suppliersApi, productsApi } from '@/features/masters/api/masters.api';
import type { Department, Warehouse, Supplier, Product } from '@/shared/types';
import { numberToWords, formatCurrency } from '@/shared/utils/numberToWords';

const itemSchema = z.object({
  productId: z.number().optional(),
  productName: z.string().min(1, 'Bắt buộc'),
  productCode: z.string().optional(),
  unitOfMeasure: z.string().default('Cái'),
  quantityDocument: z.coerce.number().min(0),
  quantityActual: z.coerce.number().min(0),
  unitPrice: z.coerce.number().min(0),
  note: z.string().optional(),
});

const schema = z.object({
  receiptNumber: z.string().min(1, 'Số phiếu bắt buộc'),
  receiptDate: z.string().min(1, 'Ngày bắt buộc'),
  companyName: z.string().optional(),
  departmentId: z.coerce.number().optional(),
  departmentName: z.string().optional(),
  warehouseId: z.coerce.number().optional(),
  warehouseName: z.string().optional(),
  supplierId: z.coerce.number().optional(),
  supplierName: z.string().optional(),
  documentReference: z.string().optional(),
  deliveryPerson: z.string().optional(),
  debitAccount: z.string().optional(),
  creditAccount: z.string().optional(),
  note: z.string().optional(),
  items: z.array(itemSchema).min(1, 'Cần ít nhất 1 dòng hàng'),
});

type FormData = z.infer<typeof schema>;

const defaultItem = () => ({
  productName: '', productCode: '', unitOfMeasure: 'Cái',
  quantityDocument: 0, quantityActual: 0, unitPrice: 0, note: '',
});

export function ReceiptFormPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const isEdit = !!id && id !== 'new';

  const [departments, setDepartments] = useState<Department[]>([]);
  const [warehouses, setWarehouses] = useState<Warehouse[]>([]);
  const [suppliers, setSuppliers] = useState<Supplier[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [totalAmount, setTotalAmount] = useState(0);
  const [totalWords, setTotalWords] = useState('');
  const [pageLoading, setPageLoading] = useState(true);

  const { register, control, handleSubmit, watch, setValue, reset, formState: { errors, isSubmitting } } =
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    useForm<FormData, any, FormData>({
      resolver: zodResolver(schema) as any,
      defaultValues: {
        receiptDate: dayjs().format('YYYY-MM-DD'),
        items: [defaultItem()],
      },
    });

  const { fields, append, remove } = useFieldArray({ control, name: 'items' });
  const watchedItems = watch('items');

  useEffect(() => {
    const total = watchedItems?.reduce((sum, item) => {
      return sum + (Number(item.quantityActual) * Number(item.unitPrice));
    }, 0) || 0;
    setTotalAmount(total);
    setTotalWords(numberToWords(total));
  }, [watchedItems]);

  const handleProductSelect = useCallback((idx: number, product: Product) => {
    setValue(`items.${idx}.productId`, product.id);
    setValue(`items.${idx}.productName`, product.name);
    setValue(`items.${idx}.productCode`, product.code);
    setValue(`items.${idx}.unitOfMeasure`, product.unitOfMeasure);
    setValue(`items.${idx}.unitPrice`, Number(product.unitPrice));
  }, [setValue]);

  useEffect(() => {
    Promise.all([
      departmentsApi.getAll(), warehousesApi.getAll(),
      suppliersApi.getAll(), productsApi.getAll(),
    ]).then(([d, w, s, p]) => {
      setDepartments(d); setWarehouses(w); setSuppliers(s); setProducts(p);
    });

    if (isEdit) {
      receiptsApi.getById(Number(id)).then((receipt: any) => {
        reset({
          receiptNumber: receipt.receiptNumber,
          receiptDate: dayjs(receipt.receiptDate).format('YYYY-MM-DD'),
          companyName: receipt.companyName || '',
          departmentId: receipt.departmentId || undefined,
          departmentName: receipt.department?.name || '',
          warehouseId: receipt.warehouseId || undefined,
          warehouseName: receipt.warehouse?.name || '',
          supplierId: receipt.supplierId || undefined,
          supplierName: receipt.supplier?.name || '',
          documentReference: receipt.documentReference || '',
          deliveryPerson: receipt.deliveryPerson || '',
          debitAccount: receipt.debitAccount || '',
          creditAccount: receipt.creditAccount || '',
          note: receipt.note || '',
          items: receipt.items.map((i: any) => ({
            productId: i.productId,
            productName: i.productName,
            productCode: i.productCode || '',
            unitOfMeasure: i.unitOfMeasure,
            quantityDocument: Number(i.quantityDocument),
            quantityActual: Number(i.quantityActual),
            unitPrice: Number(i.unitPrice),
            note: i.note || '',
          })),
        });
      }).finally(() => setPageLoading(false));
    } else {
      setPageLoading(false);
    }
  }, [id, isEdit, reset]);

  const onSubmit = async (data: FormData) => {
    try {
      const payload = {
        ...data,
        departmentId: data.departmentId || undefined,
        warehouseId: data.warehouseId || undefined,
        supplierId: data.supplierId || undefined,
        departmentName: data.departmentName || undefined,
        warehouseName: data.warehouseName || undefined,
        supplierName: data.supplierName || undefined,
      };
      if (isEdit) {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        await receiptsApi.update(Number(id), payload as any);
        toast.success('Đã cập nhật phiếu');
      } else {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        const created = await receiptsApi.create(payload as any);
        toast.success('Đã tạo phiếu thành công');
        navigate(`/receipts/${created.id}`);
      }
    } catch (err: unknown) {
      const error = err as { response?: { data?: { message?: string } } };
      toast.error(error.response?.data?.message || 'Có lỗi xảy ra');
    }
  };

  if (pageLoading) return <LoadingScreen />;

  return (
    <Box>
      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 3 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
          <IconButton onClick={() => navigate(-1)}>
            <ArrowBackIcon />
          </IconButton>
          <Box>
            <Typography variant="h3">
              {isEdit ? 'Chỉnh Sửa Phiếu Nhập Kho' : 'Tạo Phiếu Nhập Kho Mới'}
            </Typography>
            <Typography variant="subtitle1">Mẫu số 01-VT (TT200/2014/TT-BTC)</Typography>
          </Box>
        </Box>
        <Box sx={{ display: 'flex', gap: 1 }}>
          {isEdit && (
            <Button variant="outlined" startIcon={<PrintIcon />} onClick={() => navigate(`/receipts/${id}/print`)}>
              In phiếu
            </Button>
          )}
          <AppButton
            form="receipt-form"
            type="submit"
            variant="contained"
            startIcon={<SaveIcon />}
            loading={isSubmitting}
          >
            Lưu phiếu
          </AppButton>
        </Box>
      </Box>

      <Box component="form" id="receipt-form" onSubmit={handleSubmit(onSubmit)}>
        <Card sx={{ mb: 2 }}>
          <CardContent sx={{ p: 3 }}>
            <Typography variant="h5" sx={{ mb: 2, pb: 1.5, borderBottom: 1, borderColor: 'divider' }}>
              Thông Tin Chung
            </Typography>
            <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr 1fr', md: 'repeat(4, 1fr)' }, gap: 2 }}>
              <TextField {...register('receiptNumber')} label="Số phiếu" required placeholder="PN-2024-001"
                error={!!errors.receiptNumber} helperText={errors.receiptNumber?.message} />
              <TextField {...register('receiptDate')} label="Ngày nhập" required type="date"
                slotProps={{ inputLabel: { shrink: true } }}
                error={!!errors.receiptDate} helperText={errors.receiptDate?.message} />
              <TextField {...register('debitAccount')} label="Nợ TK" placeholder="152" />
              <TextField {...register('creditAccount')} label="Có TK" placeholder="331" />

              <TextField {...register('companyName')} label="Đơn vị" placeholder="Tên công ty/đơn vị" sx={{ gridColumn: 'span 2' }} />

              <Controller
                name="departmentName"
                control={control}
                render={({ field }) => (
                  <Autocomplete
                    {...field}
                    freeSolo
                    options={departments.map((d) => d.name)}
                    onChange={(_, newValue) => {
                      field.onChange(newValue);
                      const matched = departments.find((d) => d.name === newValue);
                      setValue('departmentId', matched?.id || undefined);
                    }}
                    renderInput={(params) => <TextField {...params} label="Bộ phận" placeholder="Chọn hoặc nhập mới" />}
                  />
                )}
              />

              <Controller
                name="warehouseName"
                control={control}
                render={({ field }) => (
                  <Autocomplete
                    {...field}
                    freeSolo
                    options={warehouses.map((w) => w.name)}
                    onChange={(_, newValue) => {
                      field.onChange(newValue);
                      const matched = warehouses.find((w) => w.name === newValue);
                      setValue('warehouseId', matched?.id || undefined);
                    }}
                    renderInput={(params) => <TextField {...params} label="Kho nhập" placeholder="Chọn hoặc nhập mới" />}
                  />
                )}
              />

              <Controller
                name="supplierName"
                control={control}
                render={({ field }) => (
                  <Autocomplete
                    {...field}
                    freeSolo
                    options={suppliers.map((s) => s.name)}
                    sx={{ gridColumn: 'span 2' }}
                    onChange={(_, newValue) => {
                      field.onChange(newValue);
                      const matched = suppliers.find((s) => s.name === newValue);
                      setValue('supplierId', matched?.id || undefined);
                    }}
                    renderInput={(params) => <TextField {...params} label="Nhà cung cấp" placeholder="Chọn hoặc nhập mới" />}
                  />
                )}
              />
              <TextField {...register('deliveryPerson')} label="Người giao hàng" placeholder="Họ tên người giao" />
              <TextField {...register('documentReference')} label="Theo chứng từ số" placeholder="Số hợp đồng/PO..." />

              <TextField {...register('note')} label="Ghi chú" multiline rows={2} placeholder="Ghi chú thêm..." sx={{ gridColumn: { xs: 'span 2', md: 'span 4' } }} />
            </Box>
          </CardContent>
        </Card>

        <Card sx={{ mb: 2 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', px: 3, py: 2, borderBottom: 1, borderColor: 'divider' }}>
            <Typography variant="h5">Danh Sách Hàng Hóa</Typography>
            <Button startIcon={<AddIcon />} onClick={() => append(defaultItem())}>
              Thêm dòng
            </Button>
          </Box>
          <TableContainer>
            <Table size="small">
              <TableHead>
                <TableRow>
                  <TableCell sx={{ width: 48 }}>STT</TableCell>
                  <TableCell sx={{ minWidth: 200 }}>Tên hàng hóa *</TableCell>
                  <TableCell sx={{ width: 120 }}>Mã số</TableCell>
                  <TableCell sx={{ width: 100 }}>ĐVT</TableCell>
                  <TableCell sx={{ width: 120 }}>SL theo CT</TableCell>
                  <TableCell sx={{ width: 120 }}>SL thực nhập</TableCell>
                  <TableCell sx={{ width: 130 }}>Đơn giá</TableCell>
                  <TableCell sx={{ width: 130 }}>Thành tiền</TableCell>
                  <TableCell sx={{ width: 48 }} />
                </TableRow>
              </TableHead>
              <TableBody>
                {fields.map((field, idx) => {
                  const item = watchedItems?.[idx];
                  const lineTotal = (Number(item?.quantityActual) || 0) * (Number(item?.unitPrice) || 0);
                  return (
                    <TableRow key={field.id}>
                      <TableCell sx={{ textAlign: 'center', color: 'text.secondary' }}>{idx + 1}</TableCell>
                      <TableCell>
                        <Controller
                          control={control}
                          name={`items.${idx}.productName`}
                          render={({ field: f }) => (
                            <>
                              <TextField
                                {...f}
                                size="small"
                                fullWidth
                                placeholder="Tên hàng hóa..."
                                slotProps={{ htmlInput: { list: `product-list-${idx}` } }}
                                error={!!errors.items?.[idx]?.productName}
                                helperText={errors.items?.[idx]?.productName?.message}
                                onChange={(e) => {
                                  f.onChange(e);
                                  const matched = products.find((p) => p.name === e.target.value);
                                  if (matched) handleProductSelect(idx, matched);
                                }}
                              />
                              <datalist id={`product-list-${idx}`}>
                                {products.map((p) => <option key={p.id} value={p.name}>{p.code}</option>)}
                              </datalist>
                            </>
                          )}
                        />
                      </TableCell>
                      <TableCell>
                        <TextField {...register(`items.${idx}.productCode`)} size="small" fullWidth placeholder="Mã..." />
                      </TableCell>
                      <TableCell>
                        <TextField {...register(`items.${idx}.unitOfMeasure`)} size="small" fullWidth placeholder="Cái" />
                      </TableCell>
                      <TableCell>
                        <TextField {...register(`items.${idx}.quantityDocument`)} size="small" fullWidth type="number"
                          slotProps={{ htmlInput: { min: 0, step: 'any', style: { textAlign: 'right' } } }} />
                      </TableCell>
                      <TableCell>
                        <TextField {...register(`items.${idx}.quantityActual`)} size="small" fullWidth type="number"
                          slotProps={{ htmlInput: { min: 0, step: 'any', style: { textAlign: 'right' } } }} />
                      </TableCell>
                      <TableCell>
                        <TextField {...register(`items.${idx}.unitPrice`)} size="small" fullWidth type="number"
                          slotProps={{ htmlInput: { min: 0, step: 'any', style: { textAlign: 'right' } } }} />
                      </TableCell>
                      <TableCell>
                        <Box sx={{ px: 1.5, py: 1, bgcolor: '#f8fafc', borderRadius: 1, textAlign: 'right', fontWeight: 500, fontSize: '0.8125rem', border: '1px solid', borderColor: 'divider' }}>
                          {formatCurrency(lineTotal)}
                        </Box>
                      </TableCell>
                      <TableCell>
                        {fields.length > 1 && (
                          <IconButton size="small" color="error" onClick={() => remove(idx)}>
                            <DeleteIcon fontSize="small" />
                          </IconButton>
                        )}
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
              <TableFooter>
                <TableRow sx={{ bgcolor: '#eef2ff' }}>
                  <TableCell colSpan={7} sx={{ textAlign: 'right', fontWeight: 600, fontSize: '0.875rem' }}>Tổng cộng:</TableCell>
                  <TableCell sx={{ fontWeight: 700, color: 'primary.main', textAlign: 'right', fontSize: '0.875rem' }}>{formatCurrency(totalAmount)}</TableCell>
                  <TableCell />
                </TableRow>
              </TableFooter>
            </Table>
          </TableContainer>
        </Card>

        <Card sx={{ bgcolor: '#eef2ff', border: '1px solid', borderColor: 'primary.light' }}>
          <CardContent sx={{ py: 2, '&:last-child': { pb: 2 } }}>
            <Typography variant="body2">
              <Box component="span" sx={{ fontWeight: 600 }}>Số tiền bằng chữ: </Box>
              <Box component="span" sx={{ color: 'primary.main', fontStyle: 'italic' }}>{totalWords || 'Không đồng'}</Box>
            </Typography>
          </CardContent>
        </Card>
      </Box>
    </Box>
  );
}
