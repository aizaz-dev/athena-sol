import React from "react";
import "./Heading.scss";
const Heading = ({
  title,
  title2,
  title3,
  counter,
  Technology,
  Parsionalize,
  OurTeam,
  ourWork,
  blog,
  faq,
  capabilities,
  ExceptionalTeam,
  ai_experince,
  HiringModel,
  deve,
  sliderCompmy,
  brand,
  company,
  xseven,
  myteam,
}) => {
  return (
    <h1 className="heading_primary">
      {title}
      {title2}
      {title3}
      {counter}
      {Technology}
      {Parsionalize}
      {OurTeam}
      {ourWork}
      {blog}
      {faq}
      {capabilities}
      {ExceptionalTeam}
      {ai_experince}
      {HiringModel}
      {deve}
      {xseven}
      {sliderCompmy}
      {brand}
      {company}
      {myteam}
    </h1>
  );
};

export default Heading;
