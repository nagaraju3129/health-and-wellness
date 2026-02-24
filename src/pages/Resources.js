function Resources() {
  return (
    <div className="container mt-5">
      <h2 className="text-center text-primary">
        Health & Wellness Resources
      </h2>

      <div className="row mt-4">

        {/* Mental Health */}
        <div className="col-md-4">
          <div className="card p-3 text-center">
            <h5>Mental Health</h5>
            <p>Stress management, meditation, anxiety support</p>
            <button className="btn btn-success">
              View Tips
            </button>
          </div>
        </div>

        {/* Fitness */}
        <div className="col-md-4">
          <div className="card p-3 text-center">
            <h5>Fitness</h5>
            <p>Workout plans, yoga, physical activity guides</p>
            <button className="btn btn-primary">
              View Programs
            </button>
          </div>
        </div>

        {/* Nutrition */}
        <div className="col-md-4">
          <div className="card p-3 text-center">
            <h5>Nutrition</h5>
            <p>Healthy diet plans and eating habits</p>
            <button className="btn btn-warning">
              View Advice
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}

export default Resources;