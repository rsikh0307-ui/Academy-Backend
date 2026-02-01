exports.getMonthDates = () => {
  const now = new Date();

  const firstDay = new Date(now.getFullYear(), now.getMonth(), 1);
  const lastDay = new Date(now.getFullYear(), now.getMonth() + 1, 0);

  return {
    monthName: firstDay.toLocaleString("default", { month: "long" }),
    firstDay,
    lastDay
  };
};
