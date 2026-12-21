import jsPDF from 'jspdf';
import React, { useEffect, useState, useContext } from 'react';
import autoTable from 'jspdf-autotable';
import { AuthContext } from '../Provider/AuthProvider';
import { Download } from 'lucide-react';
import logo from '../assets/logo.png';
const MyOrders = () => {
    const { user } = useContext(AuthContext);
    const [myOrders, setMyOrders] = useState([]);
    useEffect(() => {
        fetch(`https://pawmart-beige.vercel.app/orders?email=${user.email}`)
            .then(res => res.json())
            .then(data => {
                setMyOrders(data);
            })
            .catch(err => {
                console.log(err)

            });

    }, [user?.email]);

    const downloadReport = () => {
        const pdf = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });
        const pageWidth = pdf.internal.pageSize.getWidth();
        const pageHeight = pdf.internal.pageSize.getHeight();
        const margin = 14;

        const now = new Date();
        const formattedDate = now.toLocaleDateString('en-GB', {
            day: '2-digit',
            month: 'short',
            year: 'numeric',
        });
        const formattedTime = now.toLocaleTimeString('en-US', {
            hour: '2-digit',
            minute: '2-digit',
        });
        const receiptNo = `PM-${now.getFullYear()}${String(now.getMonth() + 1).padStart(2, '0')}${String(now.getDate()).padStart(2, '0')}-${String(myOrders.length).padStart(3, '0')}`;

        const totalQty = myOrders.reduce((sum, o) => sum + (parseInt(o.orderQuantity, 10) || 0), 0);
        const grandTotal = myOrders.reduce(
            (sum, o) => sum + (parseFloat(o.price) || 0) * (parseInt(o.orderQuantity, 10) || 0),
            0
        );

        // Top Dark Brand Header Band
        pdf.setFillColor(11, 19, 36); // #0b1324
        pdf.rect(0, 0, pageWidth, 40, 'F');

        // Subtle Brand Accent Strip below header
        pdf.setFillColor(37, 99, 235); // blue-600
        pdf.rect(0, 40, pageWidth / 2, 1.5, 'F');
        pdf.setFillColor(8, 145, 178); // cyan-600
        pdf.rect(pageWidth / 2, 40, pageWidth / 2, 1.5, 'F');

        // Brand Logo + Name (Left)
        try {
            pdf.addImage(logo, 'PNG', margin, 10, 14, 14);
        } catch {
            // Skip image if unavailable
        }
        pdf.setTextColor(255, 255, 255);
        pdf.setFont('helvetica', 'bold');
        pdf.setFontSize(20);
        pdf.text('PawMart', margin + 17, 18);

        pdf.setTextColor(103, 232, 249); // cyan-300
        pdf.setFont('helvetica', 'normal');
        pdf.setFontSize(8.5);
        pdf.text('Pet Adoption & Care Marketplace', margin + 17, 23.5);

        pdf.setTextColor(203, 213, 225); // slate-300
        pdf.setFontSize(7.5);
        pdf.text('info@pawmart.com  |  +880 1234-567890  |  Sylhet, Bangladesh', margin, 34);

        // Receipt Meta (Right)
        pdf.setTextColor(255, 255, 255);
        pdf.setFont('helvetica', 'bold');
        pdf.setFontSize(14);
        pdf.text('ORDER RECEIPT', pageWidth - margin, 16, { align: 'right' });

        pdf.setTextColor(203, 213, 225);
        pdf.setFont('helvetica', 'normal');
        pdf.setFontSize(8.5);
        pdf.text(`Receipt No: ${receiptNo}`, pageWidth - margin, 23, { align: 'right' });
        pdf.text(`Date: ${formattedDate}, ${formattedTime}`, pageWidth - margin, 28.5, { align: 'right' });
        pdf.text('Status: Online Printed Copy', pageWidth - margin, 34, { align: 'right' });

        // Customer Details & Summary Strip
        const boxY = 50;
        pdf.setFillColor(248, 250, 252); // slate-50
        pdf.setDrawColor(226, 232, 240); // slate-200
        pdf.roundedRect(margin, boxY, pageWidth - margin * 2, 24, 3, 3, 'FD');

        pdf.setTextColor(100, 116, 139); // slate-500
        pdf.setFont('helvetica', 'bold');
        pdf.setFontSize(7.5);
        pdf.text('CUSTOMER DETAILS', margin + 5, boxY + 7);
        pdf.text('SUMMARY', pageWidth - margin - 55, boxY + 7);

        pdf.setTextColor(15, 23, 42); // slate-900
        pdf.setFont('helvetica', 'bold');
        pdf.setFontSize(10.5);
        pdf.text(user?.displayName || 'Valued Customer', margin + 5, boxY + 13.5);
        pdf.setFont('helvetica', 'normal');
        pdf.setFontSize(8.5);
        pdf.setTextColor(71, 85, 105);
        pdf.text(user?.email || '-', margin + 5, boxY + 19);

        pdf.setTextColor(15, 23, 42);
        pdf.setFontSize(8.5);
        pdf.text(`Total Orders: ${myOrders.length}`, pageWidth - margin - 55, boxY + 13);
        pdf.text(`Total Quantity: ${totalQty}`, pageWidth - margin - 55, boxY + 18.5);

        // Orders Table
        const tableColData = ['#', 'Product / Listing', 'Date', 'Phone', 'Address', 'Price (BDT)', 'Qty', 'Subtotal (BDT)'];
        const tableRowData = myOrders.map((order, index) => {
            const unitPrice = parseFloat(order.price) || 0;
            const qty = parseInt(order.orderQuantity, 10) || 0;
            const subtotal = unitPrice * qty;
            return [
                index + 1,
                order.productName || '-',
                order.date || '-',
                order.phone || '-',
                order.address || '-',
                unitPrice.toLocaleString('en-US'),
                qty,
                subtotal.toLocaleString('en-US'),
            ];
        });

        autoTable(pdf, {
            head: [tableColData],
            body: tableRowData,
            startY: boxY + 32,
            margin: { left: margin, right: margin },
            theme: 'striped',
            headStyles: {
                fillColor: [37, 99, 235], // blue-600
                textColor: 255,
                fontStyle: 'bold',
                fontSize: 8,
                halign: 'left',
            },
            bodyStyles: {
                fontSize: 8,
                textColor: [30, 41, 59],
                cellPadding: 3,
            },
            alternateRowStyles: {
                fillColor: [241, 245, 249],
            },
            columnStyles: {
                0: { cellWidth: 8, halign: 'center' },
                5: { halign: 'right', cellWidth: 22 },
                6: { halign: 'center', cellWidth: 10 },
                7: { halign: 'right', cellWidth: 24, fontStyle: 'bold' },
            },
        });

        // Totals Summary Box
        let finalY = (pdf.lastAutoTable?.finalY || 120) + 8;
        if (finalY > pageHeight - 50) {
            pdf.addPage();
            finalY = 20;
        }

        const totalBoxW = 72;
        const totalBoxX = pageWidth - margin - totalBoxW;

        pdf.setFillColor(248, 250, 252);
        pdf.setDrawColor(203, 213, 225);
        pdf.roundedRect(totalBoxX, finalY, totalBoxW, 24, 2.5, 2.5, 'FD');

        pdf.setFontSize(8.5);
        pdf.setFont('helvetica', 'normal');
        pdf.setTextColor(71, 85, 105);
        pdf.text('Total Items', totalBoxX + 5, finalY + 7);
        pdf.text(String(totalQty), totalBoxX + totalBoxW - 5, finalY + 7, { align: 'right' });

        pdf.setDrawColor(226, 232, 240);
        pdf.line(totalBoxX + 5, finalY + 11, totalBoxX + totalBoxW - 5, finalY + 11);

        pdf.setFont('helvetica', 'bold');
        pdf.setFontSize(10.5);
        pdf.setTextColor(37, 99, 235);
        pdf.text('Grand Total', totalBoxX + 5, finalY + 18.5);
        pdf.text(`BDT ${grandTotal.toLocaleString('en-US')}`, totalBoxX + totalBoxW - 5, finalY + 18.5, { align: 'right' });

        // Thank You Note
        pdf.setFont('helvetica', 'bold');
        pdf.setFontSize(9.5);
        pdf.setTextColor(15, 23, 42);
        pdf.text('Thank you for choosing PawMart!', margin, finalY + 9);
        pdf.setFont('helvetica', 'normal');
        pdf.setFontSize(8);
        pdf.setTextColor(100, 116, 139);
        pdf.text('For any queries regarding your orders, reach us at info@pawmart.com.', margin, finalY + 15);

        // Footer on every page: Online Printed / No Signature Needed
        const totalPages = pdf.internal.getNumberOfPages();
        for (let i = 1; i <= totalPages; i++) {
            pdf.setPage(i);
            const footerY = pageHeight - 16;
            pdf.setDrawColor(226, 232, 240);
            pdf.line(margin, footerY - 4, pageWidth - margin, footerY - 4);

            pdf.setFont('helvetica', 'italic');
            pdf.setFontSize(8);
            pdf.setTextColor(100, 116, 139);
            pdf.text(
                'This is an online computer-generated receipt. No authorized signature is required.',
                pageWidth / 2,
                footerY + 1,
                { align: 'center' }
            );

            pdf.setFont('helvetica', 'normal');
            pdf.setFontSize(7.5);
            pdf.setTextColor(148, 163, 184);
            pdf.text(`Printed on ${formattedDate} at ${formattedTime}`, margin, footerY + 7);
            pdf.text(`Page ${i} of ${totalPages}`, pageWidth - margin, footerY + 7, { align: 'right' });
        }

        pdf.save(`PawMart_Receipt_${receiptNo}.pdf`);
    };



    return (
        <div className='p-2 sm:p-4 lg:p-6'>
            <title>My Orders</title>
            {myOrders && myOrders.length > 0 ? (
                <div>
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
                        <div>
                            <h1 className='font-bold text-2xl sm:text-3xl text-base-content'>My Orders</h1>
                            <p className="text-sm text-base-content/60">Track your orders and export a PDF summary.</p>
                        </div>
                        <button
                            onClick={downloadReport}
                            className="btn btn-sm sm:btn-md bg-linear-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white border-none shadow-none rounded-xl font-semibold self-start sm:self-auto"
                        >
                            <Download className="w-4 h-4" />
                            Download Report
                        </button>
                    </div>

                    <div className="bg-base-100 rounded-2xl border border-base-content/10 shadow-sm overflow-x-auto">
                        <table className="table">
                            <thead className="bg-base-200/60">
                                <tr>
                                    <th>#</th>
                                    <th>Product / Listing</th>
                                    <th>Buyer</th>
                                    <th>Price</th>
                                    <th>Qty</th>
                                    <th>Address</th>
                                    <th>Date</th>
                                    <th>Phone</th>
                                </tr>
                            </thead>
                            <tbody>
                                {
                                    myOrders.map((order, index) =>
                                        <tr key={index} className="hover:bg-base-200/40 transition-colors">
                                            <th className="text-base-content/60">{index + 1}</th>
                                            <td className="font-semibold">{order?.productName}</td>
                                            <td>{order?.buyerName}</td>
                                            <td className="font-semibold whitespace-nowrap">{order?.price} ৳</td>
                                            <td>{order?.orderQuantity}</td>
                                            <td className="max-w-xs truncate">{order?.address}</td>
                                            <td className="whitespace-nowrap">{order?.date}</td>
                                            <td className="whitespace-nowrap">{order?.phone}</td>
                                        </tr>
                                    )
                                }
                            </tbody>
                        </table>
                    </div>
                </div>
            ) : (
                <div className="flex flex-col justify-center items-center min-h-[50vh] bg-base-100 rounded-2xl border border-base-content/10 p-8 text-center">
                    <h2 className="text-xl font-bold text-base-content mb-1">No Orders Found</h2>
                    <p className="text-sm text-base-content/60">Orders you place will appear here.</p>
                </div>
            )}
        </div>
    );
};

export default MyOrders;




