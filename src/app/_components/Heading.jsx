
import './Heading.scss';

const Heading = ({ text1, text2 }) => {
  return (
    <h1 className="main-heading">
      {text1} <br /> {text2}
    </h1>
  );
};

const Heading2 = ({ heading }) => {
  return (
    <h2 className="secondary-heading">{heading}</h2>
  );
};

export { Heading, Heading2 };
