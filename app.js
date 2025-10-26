const { useState, useEffect } = React;
const { BrowserRouter, Routes, Route, Link, useLocation } = window.ReactRouterDOM;

// Navbar Component
const Navbar = () => {
  const location = useLocation();

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-brand">Employee Dashboard</Link>
        <ul className="navbar-links">
          <li>
            <Link 
              to="/" 
              className={`navbar-link ${location.pathname === '/' ? 'active' : ''}`}
            >
              Home
            </Link>
          </li>
          <li>
            <Link 
              to="/employee-form" 
              className={`navbar-link ${location.pathname === '/employee-form' ? 'active' : ''}`}
            >
              Employee Form
            </Link>
          </li>
        </ul>
      </div>
    </nav>
  );
};

// Home/Dashboard Component
const Home = () => {
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [viewMode, setViewMode] = useState('table'); // 'table', 'card', 'list'

  // Fetch employee data from API
  useEffect(() => {
    const fetchEmployees = async () => {
      try {
        setLoading(true);
        const response = await fetch('https://jsonplaceholder.typicode.com/users');
        if (!response.ok) {
          throw new Error('Failed to fetch employee data');
        }
        const data = await response.json();
        setEmployees(data);
        setError(null);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchEmployees();
  }, []);

  // Render Table View
  const renderTableView = () => (
    <div className="table-container">
      <table className="employee-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Email</th>
          </tr>
        </thead>
        <tbody>
          {employees.map((employee) => (
            <tr key={employee.id}>
              <td>{employee.id}</td>
              <td>{employee.name}</td>
              <td>{employee.email}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );

  // Render Card View
  const renderCardView = () => (
    <div className="card-grid">
      {employees.map((employee) => (
        <div key={employee.id} className="employee-card">
          <span className="employee-card-id">ID: {employee.id}</span>
          <h3 className="employee-card-name">{employee.name}</h3>
          <p className="employee-card-email">{employee.email}</p>
        </div>
      ))}
    </div>
  );

  // Render List View
  const renderListView = () => (
    <ul className="employee-list">
      {employees.map((employee) => (
        <li key={employee.id} className="employee-list-item">
          <div className="employee-list-header">
            <span className="employee-list-id">ID: {employee.id}</span>
            <span className="employee-list-name">{employee.name}</span>
          </div>
          <div className="employee-list-email">{employee.email}</div>
        </li>
      ))}
    </ul>
  );

  // Render appropriate view based on viewMode
  const renderView = () => {
    switch (viewMode) {
      case 'table':
        return renderTableView();
      case 'card':
        return renderCardView();
      case 'list':
        return renderListView();
      default:
        return renderTableView();
    }
  };

  return (
    <div className="container">
      <h1 className="page-title">Employee Dashboard</h1>
      
      {/* View Toggle Buttons */}
      <div className="view-toggle">
        <button
          className={`view-button ${viewMode === 'table' ? 'active' : ''}`}
          onClick={() => setViewMode('table')}
        >
          Table View
        </button>
        <button
          className={`view-button ${viewMode === 'card' ? 'active' : ''}`}
          onClick={() => setViewMode('card')}
        >
          Card View
        </button>
        <button
          className={`view-button ${viewMode === 'list' ? 'active' : ''}`}
          onClick={() => setViewMode('list')}
        >
          List View
        </button>
      </div>

      {/* Loading State */}
      {loading && <div className="loading">Loading employee data...</div>}

      {/* Error State */}
      {error && <div className="error">Error: {error}</div>}

      {/* Employee Data Display */}
      {!loading && !error && employees.length > 0 && renderView()}

      {/* No Data State */}
      {!loading && !error && employees.length === 0 && (
        <div className="loading">No employee data available.</div>
      )}
    </div>
  );
};

// Employee Form Component
const EmployeeForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    designation: '',
    location: '',
    salary: ''
  });
  const [submitted, setSubmitted] = useState(false);
  const [submittedData, setSubmittedData] = useState(null);

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Validate all fields are filled
    if (!formData.name || !formData.designation || !formData.location || !formData.salary) {
      alert('Please fill in all fields');
      return;
    }

    // Set submitted data and show success message
    setSubmittedData({ ...formData });
    setSubmitted(true);

    // Reset form
    setFormData({
      name: '',
      designation: '',
      location: '',
      salary: ''
    });

    // Hide success message after 5 seconds
    setTimeout(() => {
      setSubmitted(false);
    }, 5000);
  };

  return (
    <div className="container">
      <h1 className="page-title">Employee Form</h1>
      
      {/* Success Message */}
      {submitted && submittedData && (
        <div className="success-message">
          <h3>✓ Employee Added Successfully!</h3>
          <p><strong>Name:</strong> {submittedData.name}</p>
          <p><strong>Designation:</strong> {submittedData.designation}</p>
          <p><strong>Location:</strong> {submittedData.location}</p>
          <p><strong>Salary:</strong> ${submittedData.salary}</p>
        </div>
      )}

      {/* Employee Form */}
      <div className="form-container">
        <form onSubmit={handleSubmit}>
          {/* Name Field */}
          <div className="form-group">
            <label htmlFor="name" className="form-label">Name *</label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              className="form-input"
              placeholder="Enter employee name"
              required
            />
          </div>

          {/* Designation Field */}
          <div className="form-group">
            <label htmlFor="designation" className="form-label">Designation *</label>
            <input
              type="text"
              id="designation"
              name="designation"
              value={formData.designation}
              onChange={handleChange}
              className="form-input"
              placeholder="Enter designation"
              required
            />
          </div>

          {/* Location Field */}
          <div className="form-group">
            <label htmlFor="location" className="form-label">Location *</label>
            <input
              type="text"
              id="location"
              name="location"
              value={formData.location}
              onChange={handleChange}
              className="form-input"
              placeholder="Enter location"
              required
            />
          </div>

          {/* Salary Field */}
          <div className="form-group">
            <label htmlFor="salary" className="form-label">Salary *</label>
            <input
              type="number"
              id="salary"
              name="salary"
              value={formData.salary}
              onChange={handleChange}
              className="form-input"
              placeholder="Enter salary"
              required
              min="0"
            />
          </div>

          {/* Submit Button */}
          <button type="submit" className="form-button">
            Submit
          </button>
        </form>
      </div>
    </div>
  );
};

// Main App Component with Routing
const App = () => {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/home" element={<Home />} />
        <Route path="/employee-form" element={<EmployeeForm />} />
      </Routes>
    </BrowserRouter>
  );
};

// Render the App
const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);