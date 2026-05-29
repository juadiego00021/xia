import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import { formatCurrency } from '@/lib/utils/format';

interface PdfConfig {
  title: string;
  subtitle?: string;
  filename: string;
}

const PRIMARY_COLOR: [number, number, number] = [124, 58, 237];
const DARK_COLOR: [number, number, number] = [17, 24, 39];
const GRAY_COLOR: [number, number, number] = [107, 114, 128];
const LIGHT_BG: [number, number, number] = [245, 243, 255];
const WHITE: [number, number, number] = [255, 255, 255];
const BORDER_COLOR: [number, number, number] = [229, 231, 235];

function addHeader(doc: jsPDF, config: PdfConfig) {
  const pageWidth = doc.internal.pageSize.getWidth();

  doc.setFillColor(...PRIMARY_COLOR);
  doc.rect(0, 0, pageWidth, 38, 'F');

  doc.setFillColor(139, 92, 246);
  doc.rect(0, 38, pageWidth, 4, 'F');

  doc.setTextColor(...WHITE);
  doc.setFontSize(22);
  doc.setFont('helvetica', 'bold');
  doc.text('XIA POS', 20, 20);

  doc.setFontSize(10);
  doc.setFont('helvetica', 'normal');
  doc.text('Sistema de Punto de Venta', 20, 28);

  doc.setTextColor(...WHITE);
  doc.setFontSize(16);
  doc.setFont('helvetica', 'bold');
  doc.text(config.title, pageWidth - 20, 22, { align: 'right' });

  if (config.subtitle) {
    doc.setFontSize(9);
    doc.setFont('helvetica', 'normal');
    doc.text(config.subtitle, pageWidth - 20, 30, { align: 'right' });
  }
}

function addFooter(doc: jsPDF) {
  const pageCount = doc.getNumberOfPages();
  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();

  for (let i = 1; i <= pageCount; i++) {
    doc.setPage(i);

    doc.setFillColor(...WHITE);
    doc.rect(0, pageHeight - 18, pageWidth, 18, 'F');
    doc.setDrawColor(...BORDER_COLOR);
    doc.line(20, pageHeight - 18, pageWidth - 20, pageHeight - 18);

    doc.setTextColor(...GRAY_COLOR);
    doc.setFontSize(8);
    doc.setFont('helvetica', 'normal');
    doc.text(`XIA POS — Reporte generado el ${new Date().toLocaleDateString('es-MX', { year: 'numeric', month: 'long', day: 'numeric', hour: '2-digit', minute: '2-digit' })}`, 20, pageHeight - 8);
    doc.text(`Página ${i} de ${pageCount}`, pageWidth - 20, pageHeight - 8, { align: 'right' });
  }
}

function addKpiSection(doc: jsPDF, kpis: { label: string; value: string; color?: [number, number, number] }[], startY: number) {
  const pageWidth = doc.internal.pageSize.getWidth();
  const kpiWidth = (pageWidth - 40 - (kpis.length - 1) * 8) / kpis.length;
  let x = 20;

  kpis.forEach((kpi) => {
    doc.setFillColor(...(kpi.color || LIGHT_BG));
    doc.roundedRect(x, startY, kpiWidth, 22, 3, 3, 'F');

    doc.setTextColor(...GRAY_COLOR);
    doc.setFontSize(7.5);
    doc.setFont('helvetica', 'normal');
    doc.text(kpi.label, x + 6, startY + 8);

    doc.setTextColor(...DARK_COLOR);
    doc.setFontSize(13);
    doc.setFont('helvetica', 'bold');
    doc.text(kpi.value, x + 6, startY + 18);

    x += kpiWidth + 8;
  });

  return startY + 30;
}

export function generateVentasDiariasPdf(data: { fecha: string; transacciones: number; total: number }[], totalMonto: number, totalTrans: number) {
  const doc = new jsPDF('p', 'mm', 'letter');
  const pageWidth = doc.internal.pageSize.getWidth();

  addHeader(doc, {
    title: 'Reporte de Ventas Diarias',
    subtitle: `Período: ${data.length > 0 ? new Date(data[0].fecha).toLocaleDateString('es-MX') + ' - ' + new Date(data[data.length - 1].fecha).toLocaleDateString('es-MX') : 'Sin datos'}`,
    filename: 'ventas-diarias',
  });

  let y = 50;

  y = addKpiSection(doc, [
    { label: 'TOTAL VENTAS', value: formatCurrency(totalMonto), color: PRIMARY_COLOR as [number, number, number] },
    { label: 'TRANSACCIONES', value: totalTrans.toString(), color: LIGHT_BG },
    { label: 'PROMEDIO', value: totalTrans > 0 ? formatCurrency(totalMonto / totalTrans) : '$0.00', color: LIGHT_BG },
  ], y);

  const tableData = data.map((row) => [
    new Date(row.fecha).toLocaleDateString('es-MX', { day: '2-digit', month: '2-digit', year: 'numeric' }),
    row.transacciones.toString(),
    formatCurrency(row.total),
  ]);

  autoTable(doc, {
    startY: y,
    head: [['Fecha', 'Transacciones', 'Monto Total']],
    body: tableData,
    theme: 'plain',
    headStyles: {
      fillColor: PRIMARY_COLOR,
      textColor: WHITE,
      fontStyle: 'bold',
      fontSize: 9,
      cellPadding: 4,
    },
    bodyStyles: {
      fontSize: 9,
      cellPadding: 3.5,
      textColor: DARK_COLOR,
    },
    alternateRowStyles: {
      fillColor: [249, 250, 251] as [number, number, number],
    },
    columnStyles: {
      0: { cellWidth: 50 },
      1: { halign: 'center', cellWidth: 40 },
      2: { halign: 'right', cellWidth: 50, fontStyle: 'bold' },
    },
    margin: { left: 20, right: 20 },
  });

  addFooter(doc);
  doc.save('ventas-diarias.pdf');
}

export function generateInventarioBajoPdf(data: { producto: string; sku: string; almacen: string; stock_actual: number; stock_minimo: number }[]) {
  const doc = new jsPDF('p', 'mm', 'letter');

  addHeader(doc, {
    title: 'Reporte de Inventario Bajo',
    subtitle: `Productos con stock crítico — ${data.length} productos`,
    filename: 'inventario-bajo',
  });

  let y = 50;

  y = addKpiSection(doc, [
    { label: 'PRODUCTOS CRÍTICOS', value: data.length.toString(), color: [220, 38, 38] as [number, number, number] },
    { label: 'REQUIEREN REABASTECIMIENTO', value: data.length.toString(), color: LIGHT_BG },
  ], y);

  const tableData = data.map((row) => [
    row.producto,
    row.sku,
    row.almacen,
    row.stock_actual.toString(),
    row.stock_minimo.toString(),
  ]);

  autoTable(doc, {
    startY: y,
    head: [['Producto', 'SKU', 'Almacén', 'Stock Actual', 'Stock Mínimo']],
    body: tableData,
    theme: 'plain',
    headStyles: {
      fillColor: PRIMARY_COLOR,
      textColor: WHITE,
      fontStyle: 'bold',
      fontSize: 9,
      cellPadding: 4,
    },
    bodyStyles: {
      fontSize: 9,
      cellPadding: 3.5,
      textColor: DARK_COLOR,
    },
    alternateRowStyles: {
      fillColor: [249, 250, 251] as [number, number, number],
    },
    columnStyles: {
      0: { cellWidth: 50 },
      1: { cellWidth: 25 },
      3: { halign: 'center', cellWidth: 25, textColor: [220, 38, 38] as [number, number, number] },
      4: { halign: 'center', cellWidth: 25 },
    },
    margin: { left: 20, right: 20 },
  });

  addFooter(doc);
  doc.save('inventario-bajo.pdf');
}

export function generateCortesZPdf(data: { almacen: string; fecha: string; total_transacciones: number; subtotal: number; impuestos: number; total_ventas: number }[]) {
  const doc = new jsPDF('p', 'mm', 'letter');

  const totalGeneral = data.reduce((s, c) => s + c.total_ventas, 0);
  const totalTrans = data.reduce((s, c) => s + c.total_transacciones, 0);
  const totalImp = data.reduce((s, c) => s + c.impuestos, 0);

  addHeader(doc, {
    title: 'Reporte de Cortes Z',
    subtitle: `Resumen de cierre de operaciones`,
    filename: 'cortes-z',
  });

  let y = 50;

  y = addKpiSection(doc, [
    { label: 'TOTAL VENTAS', value: formatCurrency(totalGeneral), color: PRIMARY_COLOR as [number, number, number] },
    { label: 'TRANSACCIONES', value: totalTrans.toString(), color: LIGHT_BG },
    { label: 'IMPUESTOS', value: formatCurrency(totalImp), color: LIGHT_BG },
  ], y);

  const tableData = data.map((row) => [
    row.almacen,
    new Date(row.fecha).toLocaleDateString('es-MX', { day: '2-digit', month: '2-digit', year: 'numeric' }),
    row.total_transacciones.toString(),
    formatCurrency(row.subtotal),
    formatCurrency(row.impuestos),
    formatCurrency(row.total_ventas),
  ]);

  autoTable(doc, {
    startY: y,
    head: [['Almacén', 'Fecha', 'Trans.', 'Subtotal', 'Impuestos', 'Total']],
    body: tableData,
    theme: 'plain',
    headStyles: {
      fillColor: PRIMARY_COLOR,
      textColor: WHITE,
      fontStyle: 'bold',
      fontSize: 9,
      cellPadding: 4,
    },
    bodyStyles: {
      fontSize: 9,
      cellPadding: 3.5,
      textColor: DARK_COLOR,
    },
    alternateRowStyles: {
      fillColor: [249, 250, 251] as [number, number, number],
    },
    columnStyles: {
      0: { cellWidth: 35 },
      2: { halign: 'center', cellWidth: 20 },
      3: { halign: 'right', cellWidth: 30 },
      4: { halign: 'right', cellWidth: 30 },
      5: { halign: 'right', cellWidth: 30, fontStyle: 'bold' },
    },
    margin: { left: 20, right: 20 },
  });

  addFooter(doc);
  doc.save('cortes-z.pdf');
}