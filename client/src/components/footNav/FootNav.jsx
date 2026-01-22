import "./FootNav.css";

const FootNav = ({ price, startDate, endDate, subText, onReserve }) => {
  const formatShortDate = (d) => {
    if (!d) return "";
    return `${d.getDate()} ${d.toLocaleString(undefined, { month: "short" })}`;
  };

  const nightsBetween = (a, b) => {
    if (!a || !b) return 0;
    const ms = Math.abs(b.getTime() - a.getTime());
    return Math.floor(ms / (24 * 60 * 60 * 1000));
  };

  const nights = nightsBetween(startDate, endDate);
  const builtSub =
    subText ??
    (startDate && endDate
      ? `For ${nights} night${nights > 1 ? "s" : ""} · ${formatShortDate(
          startDate
        )} - ${formatShortDate(endDate)}`
      : "Choose dates");

  return (
    <div className="footnav">
      <div className="footnav-left">
        <div className="footnav-price">₹{price}</div>
        <div className="footnav-sub">{builtSub}</div>

        <div className="footnav-tag">
          <span className="tick">✓</span> Free cancellation
        </div>
      </div>

      <button
        className="footnav-reserve"
        type="button"
        onClick={() => {
          if (typeof onReserve === "function") onReserve();
        }}
      >
        Reserve
      </button>
    </div>
  );
};

export default FootNav;
