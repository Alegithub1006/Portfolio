export const Link = ({ label, href, className }) => {
  return (
    <span className={`${className}`} href={href}>
      {label}
    </span>
  );
};
