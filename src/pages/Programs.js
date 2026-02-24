function Programs() {
  return (
    <div className="container mt-5">
      <h2 className="text-center text-primary">
        Wellness Programs
      </h2>

      <div className="row mt-4">

        {/* Yoga Program */}
        <div className="col-md-4">
          <div className="card text-center p-3">
            <h5>Yoga Program</h5>
            <p>Improve flexibility and reduce stress</p>
            <button className="btn btn-success">
              Join Program
            </button>
          </div>
        </div>

        {/* Gym Training */}
        <div className="col-md-4">
          <div className="card text-center p-3">
            <h5>Gym Training</h5>
            <p>Strength and fitness workouts</p>
            <button className="btn btn-primary">
              Join Program
            </button>
          </div>
        </div>

        {/* Meditation */}
        <div className="col-md-4">
          <div className="card text-center p-3">
            <h5>Meditation Course</h5>
            <p>Relax mind and improve focus</p>
            <button className="btn btn-warning">
              Join Program
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}

export default Programs;