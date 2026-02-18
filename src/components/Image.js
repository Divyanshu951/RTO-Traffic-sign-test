function Image({ question }) {
  return (
    <img
      className="image"
      src={`/img/${question.imageID}.png`}
      alt={question.question}
    />
  );
}

export default Image;
