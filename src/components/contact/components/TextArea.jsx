import "../styles/Contact.css";

export const TextArea = () => {
  return (
    <label for="text-area-contact">
      <textarea
        id="text-area-contact"
        className="text-area-contact"
        rows={10}
        cols={20}>
        Send me a message....
      </textarea>
    </label>
  );
};
