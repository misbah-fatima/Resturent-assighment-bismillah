import React from 'react';

const Social = () => {
  return (
    <section id="social" className="py-5 bg-dark text-light">
      <div className="container text-center">
        <h2 className="display-5 fw-bold font-serif mb-5 text-warning">
          Find Us On Social Media
        </h2>

        <div className="row g-4 justify-content-center">

          {/* Facebook Removed */}
          <div className="col-lg-5">
            <div className="bg-black p-4 rounded-3 shadow-lg border border-warning border-opacity-25">
              <h3 className="fs-4 fw-semibold text-white mb-4">Facebook</h3>
              <div
                className="w-100 bg-dark d-flex align-items-center justify-content-center text-light rounded"
                style={{ minHeight: '200px' }}
              >
                <p className="text-light-50">Facebook embed removed</p>
              </div>
            </div>
          </div>

          {/* Instagram Removed */}
          <div className="col-lg-4">
            <div className="bg-black p-4 rounded-3 shadow-lg border border-warning border-opacity-25">
              <h3 className="fs-4 fw-semibold text-white mb-4">Instagram</h3>
              <div className="d-flex justify-content-center bg-dark p-4 rounded" style={{ minHeight: '200px' }}>
                <p className="text-light-50">Instagram embed removed</p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Social;
