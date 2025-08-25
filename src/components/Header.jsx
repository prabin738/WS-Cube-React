import React from "react";

const Header = ({ headerInfo, cname, children }) => {
  console.log(headerInfo, cname);
  return (
    <div>
      {children}
      <h1>
        <h3>Header Part</h3>
        Hello My email is {cname} and my email is {headerInfo.email}{" "}
      </h1>
    </div>
  );
};

export default Header;
