import React from 'react';

const AlertMessage = ({ type = 'danger', message, onClose, errors }) => {
  if (!message && (!errors || errors.length === 0)) return null;

  return (
    <div className={`alert alert-${type} alert-dismissible fade show rounded-3 shadow-sm`} role="alert">
      <div className="d-flex align-items-start gap-2">
        <i className={`bi ${type === 'danger' ? 'bi-exclamation-triangle-fill' : 'bi-check-circle-fill'} fs-5`}></i>
        <div>
          {message && <div className="fw-semibold">{message}</div>}
          {errors && errors.length > 0 && (
            <ul className="mb-0 ps-3 mt-1 small">
              {errors.map((err, idx) => (
                <li key={idx}>{err}</li>
              ))}
            </ul>
          )}
        </div>
      </div>
      {onClose && (
        <button
          type="button"
          className="btn-close"
          aria-label="Close"
          onClick={onClose}
        ></button>
      )}
    </div>
  );
};

export default AlertMessage;
