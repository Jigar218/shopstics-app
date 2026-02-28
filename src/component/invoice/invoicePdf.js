import jsPDF from "jspdf";
import logo from "../../assets/logo.png";

export const generateInvoice = (order) => {
  const doc = new jsPDF();
  const pageWidth = doc.internal.pageSize.getWidth();
  const rightMargin = pageWidth - 14;

  doc.addImage(logo, "PNG", 14, 5, 60, 30);

  doc.setFont("helvetica", "bold");
  doc.setFontSize(13);
  doc.text("Tax Invoice/Bill of Supply/Cash Memo", rightMargin, 20, {
    align: "right",
  });

  doc.setFontSize(11);
  doc.setFont("helvetica", "normal");
  doc.text("(Original for Recipient)", rightMargin, 26, {
    align: "right",
  });

  let startY = 50;

  doc.setFont("helvetica", "bold");
  doc.text("Sold By :", 14, startY);

  doc.setFont("helvetica", "normal");

  const sellerDetails = [
    "Appario Retail Private Ltd",
    "Building No. 5, BGR Warehousing Complex, Near",
    "Shiv Sagar Hotel, Village Vahuli, Bhiwandi, Thane",
    "BHIWANDI, MAHARASHTRA, 421302",
    "IN",
  ];

  doc.text(sellerDetails, 14, startY + 6);

  const address = order.address;

  const customerDetails = [
    `${address.firstName} ${address.lastName}`,
    address.address,
    `${address.city}, ${address.state} - ${address.zip}`,
  ];

  doc.setFont("helvetica", "bold");
  doc.text("Billing Address :", rightMargin, startY, {
    align: "right",
  });

  doc.setFont("helvetica", "normal");
  doc.text(customerDetails, rightMargin, startY + 6, {
    align: "right",
  });

  doc.setFont("helvetica", "bold");
  doc.text("State/UT Code: 27", rightMargin, startY + 20, {
    align: "right",
  });

  const sellerInfoY = startY + 40;

  const drawLeftLabelValue = (label, value, y) => {
    doc.setFont("helvetica", "bold");
    doc.text(label, 14, y);

    const labelWidth = doc.getTextWidth(label);

    doc.setFont("helvetica", "normal");
    doc.text(value, 14 + labelWidth + 2, y);
  };

  const drawRightLabelValue = (label, value, y) => {
    doc.setFont("helvetica", "bold");
    const labelWidth = doc.getTextWidth(label);

    doc.setFont("helvetica", "normal");
    const valueWidth = doc.getTextWidth(value);

    const totalWidth = labelWidth + valueWidth;
    const startX = rightMargin - totalWidth;

    doc.setFont("helvetica", "bold");
    doc.text(label, startX, y);

    doc.setFont("helvetica", "normal");
    doc.text(value, startX + labelWidth, y);
  };

  drawLeftLabelValue("PAN:", "AALCA0171E", sellerInfoY);

  drawLeftLabelValue(
    "GST Registration No:",
    "27AALCA0171E1ZZ",
    sellerInfoY + 6,
  );
  drawLeftLabelValue("Order Number:", `${order.orderId}`, sellerInfoY + 50);
  drawLeftLabelValue(
    "Order Date:",
    ` ${new Date(order.createdAt).toLocaleDateString("en-GB")}`,
    sellerInfoY + 55,
  );

  doc.setFont("helvetica", "bold");
  doc.text("Shipping Address :", rightMargin, sellerInfoY, {
    align: "right",
  });

  doc.setFont("helvetica", "normal");

  doc.text(customerDetails, rightMargin, sellerInfoY + 6, {
    align: "right",
  });

  doc.setFont("helvetica", "bold");
  doc.text("State/UT Code: 27", rightMargin, sellerInfoY + 20, {
    align: "right",
  });

  drawRightLabelValue("Place of supply:", " MAHARASHTRA", sellerInfoY + 38);

  drawRightLabelValue("Place of delivery:", " MAHARASHTRA", sellerInfoY + 44);

  drawRightLabelValue("Invoice Number:", ` ${order.orderId}`, sellerInfoY + 50);

  drawRightLabelValue(
    "Invoice Details:",
    " MH-BOM7-1034-2223",
    sellerInfoY + 56,
  );

  drawRightLabelValue(
    "Invoice Date:",
    ` ${new Date().toLocaleDateString("en-GB")}`,
    sellerInfoY + 62,
  );

  let tableStartY = sellerInfoY + 70;
  let rowY = tableStartY;

  const margin = 14;
  const tableWidth = pageWidth - margin * 2;
  const lineHeight = 6;

  const colWidths = {
    sr: 12,
    product: 90,
    price: 30,
    qty: 20,
    total: 30,
  };

  const colX = {
    sr: margin,
    product: margin + colWidths.sr,
    price: margin + colWidths.sr + colWidths.product,
    qty: margin + colWidths.sr + colWidths.product + colWidths.price,
    total:
      margin +
      colWidths.sr +
      colWidths.product +
      colWidths.price +
      colWidths.qty,
  };

  doc.setFont("helvetica", "bold");
  const headerHeight = 10;

  doc.rect(margin, rowY, tableWidth, headerHeight);

  doc.line(colX.product, rowY, colX.product, rowY + headerHeight);
  doc.line(colX.price, rowY, colX.price, rowY + headerHeight);
  doc.line(colX.qty, rowY, colX.qty, rowY + headerHeight);
  doc.line(colX.total, rowY, colX.total, rowY + headerHeight);

  doc.text("Sr", colX.sr + 3, rowY + 7);
  doc.text("Description", colX.product + 3, rowY + 7);
  doc.text("Unit Price", colX.price + 3, rowY + 7);
  doc.text("Qty", colX.qty + 3, rowY + 7);
  doc.text("Total", colX.total + 3, rowY + 7);

  rowY += headerHeight;

  doc.setFont("helvetica", "normal");

  order.products.forEach((item, index) => {
    const itemTotal = item.price * item.quantity;

    const descriptionLines = doc.splitTextToSize(
      item.description || "",
      colWidths.product - 6,
    );

    const dynamicHeight = Math.max(
      descriptionLines.length * lineHeight + 4,
      10,
    );

    if (rowY + dynamicHeight > 280) {
      doc.addPage();
      rowY = 20;
    }

    doc.rect(margin, rowY, tableWidth, dynamicHeight);

    doc.line(colX.product, rowY, colX.product, rowY + dynamicHeight);
    doc.line(colX.price, rowY, colX.price, rowY + dynamicHeight);
    doc.line(colX.qty, rowY, colX.qty, rowY + dynamicHeight);
    doc.line(colX.total, rowY, colX.total, rowY + dynamicHeight);

    doc.text(String(index + 1), colX.sr + 3, rowY + 7);

    doc.text(descriptionLines, colX.product + 3, rowY + 7);

    const centerY = rowY + dynamicHeight / 2 + 2;
    doc.text(`$${item.price}`, colX.price + 3, centerY);
    doc.text(String(item.quantity), colX.qty + 3, centerY);
    doc.text(`$${itemTotal}`, colX.total + 3, centerY);

    rowY += dynamicHeight;
  });

  rowY += 10;
  doc.setFont("helvetica", "normal");

  doc.text(`Subtotal: $${order.subtotal.toFixed(2)}`, rightMargin, rowY, {
    align: "right",
  });
  rowY += 6;
  doc.text(`Discount: $${order.discount.toFixed(2)}`, rightMargin, rowY, {
    align: "right",
  });
  rowY += 6;
  doc.text(`Shipping: $${order.shipping}`, rightMargin, rowY, {
    align: "right",
  });
  rowY += 6;
  doc.text(`Platform Fee: $${order.handlingCharge}`, rightMargin, rowY, {
    align: "right",
  });

  rowY += 8;
  doc.setFont("helvetica", "bold");
  doc.setFontSize(12);
  doc.text(`Grand Total: $${order.total.toFixed(2)}`, rightMargin, rowY, {
    align: "right",
  });

  rowY += 30;

  const sigWidth = 50;
  doc.line(pageWidth - 14 - sigWidth, rowY, pageWidth - 14, rowY);

  doc.setFont("helvetica", "normal");
  doc.setFontSize(10);
  doc.text("Authorized Signatory", pageWidth - 14 - sigWidth / 2, rowY + 6, {
    align: "center",
  });

  rowY += 25;

  doc.setFont("helvetica", "italic");
  doc.setFontSize(10);
  doc.text(
    "Thank you for your purchase! We hope to serve you again.",
    pageWidth / 2,
    rowY,
    { align: "center" },
  );

  doc.save(`Invoice-${order.orderId}.pdf`);
};
