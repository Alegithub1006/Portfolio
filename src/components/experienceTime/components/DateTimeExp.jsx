import "../styles/DateTimeExp.css";

export const DateTimeExp = () => {
  return (
    <div className="box-btn">
      <div className="box hover-box">
        <p className="date-exp-text">
          100hrs<span className="span-line">:</span>200min
          <span className="span-line">:</span>0seg
        </p>
      </div>
      <div className="box default-box">
        <sapn className="span-hover"> hover me</sapn>
        <p className="date-exp-text">
          0year<span className="span-line">-</span>8moths
          <span className="span-line">-</span>34weeeks
          <span className="span-line">-</span>244days
        </p>
      </div>
    </div>
  );
};
