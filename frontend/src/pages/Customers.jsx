import { useEffect, useState } from "react";
import axios from "axios";

function Customers() {
  const [customers, setCustomers] = useState([]);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
  });

  const [editId, setEditId] = useState(null);

  const API_URL = "http://localhost:5000/api/customers";

  // Get Customers
  const fetchCustomers = async () => {
    try {
      const res = await axios.get(API_URL);
      setCustomers(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    fetchCustomers();
  }, []);

  // Handle Input
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // Add or Update Customer
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (editId) {
        await axios.put(`${API_URL}/${editId}`, formData);
        alert("Customer Updated Successfully");
      } else {
        await axios.post(API_URL, formData);
        alert("Customer Added Successfully");
      }

      setFormData({
        name: "",
        email: "",
        phone: "",
        company: "",
      });

      setEditId(null);
      fetchCustomers();
    } catch (err) {
      console.log(err);
    }
  };

  // Edit Customer
  const handleEdit = (customer) => {
    setEditId(customer._id);

    setFormData({
      name: customer.name,
      email: customer.email,
      phone: customer.phone,
      company: customer.company,
    });
  };

  // Delete Customer
  const handleDelete = async (id) => {
    if (window.confirm("Delete this customer?")) {
      await axios.delete(`${API_URL}/${id}`);
      alert("Customer Deleted");
      fetchCustomers();
    }
  };

  return (
    <div className="container mt-5">

      <h2 className="text-center mb-4">CRM Customer Management</h2>

      <div className="card p-4 shadow">

        <form onSubmit={handleSubmit}>

          <div className="row">

            <div className="col-md-6 mb-3">
              <input
                type="text"
                className="form-control"
                placeholder="Customer Name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>

            <div className="col-md-6 mb-3">
              <input
                type="email"
                className="form-control"
                placeholder="Email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="col-md-6 mb-3">
              <input
                type="text"
                className="form-control"
                placeholder="Phone"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                required
              />
            </div>

            <div className="col-md-6 mb-3">
              <input
                type="text"
                className="form-control"
                placeholder="Company"
                name="company"
                value={formData.company}
                onChange={handleChange}
                required
              />
            </div>

          </div>

          <button className="btn btn-primary">
            {editId ? "Update Customer" : "Add Customer"}
          </button>

        </form>

      </div>

      <table className="table table-bordered table-striped mt-5">

        <thead className="table-dark">
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Phone</th>
            <th>Company</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>

          {customers.map((customer) => (

            <tr key={customer._id}>

              <td>{customer.name}</td>
              <td>{customer.email}</td>
              <td>{customer.phone}</td>
              <td>{customer.company}</td>

              <td>

                <button
                  className="btn btn-warning btn-sm me-2"
                  onClick={() => handleEdit(customer)}
                >
                  Edit
                </button>

                <button
                  className="btn btn-danger btn-sm"
                  onClick={() => handleDelete(customer._id)}
                >
                  Delete
                </button>

              </td>

            </tr>

          ))}

        </tbody>

      </table>

    </div>
  );
}

export default Customers;