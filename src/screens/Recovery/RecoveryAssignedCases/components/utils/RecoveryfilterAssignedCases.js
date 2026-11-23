export const filterAssignedCases = (
  cases = [],
  search = "",
  filters = {},
) => {
  const query = String(search || "").trim().toLowerCase();

  return cases.filter(item => {
    // =================================================
    // CASE DATA
    // =================================================

    const customerName = String(
      item?.customerName ||
      item?.name ||
      "",
    ).toLowerCase();

    const loanId = String(
      item?.loanId ||
      item?.loanNumber ||
      "",
    ).toLowerCase();

    const phone = String(
      item?.customerPhone ||
      item?.phone ||
      "",
    );

    const status = String(
      item?.status ||
      item?.caseStatus ||
      "",
    );

    const loanType = String(
      item?.loanType ||
      item?.loanCategory ||
      "",
    );

    const overdueDays = Number(
      item?.overdueDays || 0,
    );

    // =================================================
    // SEARCH
    // =================================================

    const matchesSearch =
      !query ||
      customerName.includes(query) ||
      loanId.includes(query) ||
      phone.includes(query);

    // =================================================
    // STATUS FILTER
    // =================================================

    const matchesStatus =
      !filters.statuses?.length ||
      filters.statuses.includes(status);

    // =================================================
    // LOAN TYPE FILTER
    // =================================================

    const matchesLoanType =
      !filters.loanTypes?.length ||
      filters.loanTypes.includes(loanType);

    // =================================================
    // OVERDUE FILTER
    // =================================================

    const matchesOverdue =
      !filters.overdueRanges?.length ||
      filters.overdueRanges.some(range => {
          switch (range) {
            case "0-30":
              return (
                overdueDays >= 0 &&
                overdueDays <= 30
              );

            case "31-60":
              return (
                overdueDays >= 31 &&
                overdueDays <= 60
              );

            case "61-90":
              return (
                overdueDays >= 61 &&
                overdueDays <= 90
              );

            case "90+":
              return overdueDays > 90;

            default:
              return false;
          }
        });

    // =================================================
    // FINAL RESULT
    // =================================================

    return (
      matchesSearch &&
      matchesStatus &&
      matchesLoanType &&
      matchesOverdue
    );
  });
};