import React from "react";

function FormLayout({ title, children, actions }) {
  return (
    <div className="container mt-4">
      <div className="card shadow-sm">
        <div className="card-body">
          <h4 className="text-center mb-4">{title}</h4>

          <form>{children}</form>

          {actions && (
            <div className="d-flex gap-2 mt-4">{actions}</div>
          )}
        </div>
      </div>
    </div>
  );
}
export default FormLayout;