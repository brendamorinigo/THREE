import React from "react";
import { NavLink } from "react-router-dom";
import PropTypes from "prop-types";

function NewCategory({ name, link }) {
  return (
    <NavLink
      to={link}
      end
      className={({ isActive }) =>
        "nav-link" + (isActive ? " active fw-semibold" : "")
      }
    >
      {name}
    </NavLink>
  );
}

NewCategory.propTypes = {
  name: PropTypes.string.isRequired,
  link: PropTypes.string.isRequired,
};

export default React.memo(NewCategory);