exports.sendReceiptEmail = async (to, voucherNo, amount, month, dueDate) => {
  await transporter.sendMail({
    from: `"Al Mustafa Academy" <${process.env.EMAIL_USER}>`,
    to,
    subject: `Fee Voucher - ${month}`,
    html: `
      <h3>Monthly Fee Voucher</h3>
      <p><b>Voucher No:</b> ${voucherNo}</p>
      <p><b>Month:</b> ${month}</p>
      <p><b>Amount:</b> Rs ${amount}</p>
      <p><b>Due Date:</b> ${new Date(dueDate).toDateString()}</p>
      <p>Please pay before due date.</p>
    `
  });
};
