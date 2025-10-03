import React, { useState, useEffect, type ChangeEvent, type FormEvent } from "react";
import { Modal, Button, Form, Card, Row, Col } from "react-bootstrap";
import { FaTrash, FaEdit, FaHome, FaBook, FaPlus } from "react-icons/fa";
import "bootstrap/dist/css/bootstrap.min.css";

type Subject = {
  id: string;
  name: string;
};

type SubjectForm = {
  name: string;
};

const SUBJECT_API = "https://68dfa3c9898434f4135864e0.mockapi.io/developer/subject";

function SubjectSection() {
  const [subjects, setSubjects] = useState<Subject[]>([]);
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState<SubjectForm>({ name: "" });
  const [editId, setEditId] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<"home" | "subjects">("home");

  // Fetch subjects
  const fetchSubjects = async () => {
    try {
      const res = await fetch(SUBJECT_API);
      const data = await res.json();
      setSubjects(data || []);
    } catch (err) {
      console.error("Failed to fetch subjects:", err);
    }
  };

  useEffect(() => {
    fetchSubjects();
  }, []);

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!form.name.trim()) return;

    try {
      if (editId) {
        await fetch(`${SUBJECT_API}/${editId}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(form),
        });
      } else {
        await fetch(SUBJECT_API, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(form),
        });
      }
      setForm({ name: "" });
      setEditId(null);
      setShowModal(false);
      fetchSubjects();
    } catch (err) {
      console.error("Failed to save subject:", err);
    }
  };

  const handleEdit = (subject: Subject) => {
    setForm({ name: subject.name });
    setEditId(subject.id);
    setShowModal(true);
  };

  const handleDelete = async (id: string) => {
    try {
      await fetch(`${SUBJECT_API}/${id}`, { method: "DELETE" });
      fetchSubjects();
    } catch (err) {
      console.error("Failed to delete subject:", err);
    }
  };

  // Premium Styles
  const sidebarStyle: React.CSSProperties = {
    width: "250px",
    minHeight: "100vh",
    background: "linear-gradient(180deg, #4e54c8, #8f94fb)",
    padding: "20px",
    color: "#fff",
    boxShadow: "2px 0 15px rgba(0,0,0,0.3)",
  };

  const buttonStyle = (tab: "home" | "subjects") => ({
    backgroundColor: activeTab === tab ? "#fff" : "transparent",
    color: activeTab === tab ? "#4e54c8" : "#fff",
    border: "none",
    marginBottom: "15px",
    display: "flex",
    alignItems: "center",
    gap: "10px",
    width: "100%",
    padding: "10px 15px",
    borderRadius: "8px",
    fontWeight: "500",
    transition: "all 0.3s",
  });

  const buttonHoverStyle: React.CSSProperties = {
    backgroundColor: "#fff",
    color: "#4e54c8",
    cursor: "pointer",
  };

  return (
    <div className="d-flex" style={{ minHeight: "100vh" }}>
      {/* Sidebar */}
      <div style={sidebarStyle}>
        <h2 className="text-center mb-4">Dashboard</h2>
        <div
          style={buttonStyle("home")}
          onClick={() => setActiveTab("home")}
          onMouseOver={(e) => (e.currentTarget.style.backgroundColor = "#fff")}
          onMouseOut={(e) =>
            (e.currentTarget.style.backgroundColor = activeTab === "home" ? "#fff" : "transparent")
          }
        >
          <FaHome /> Home
        </div>
        <div
          style={buttonStyle("subjects")}
          onClick={() => setActiveTab("subjects")}
          onMouseOver={(e) => (e.currentTarget.style.backgroundColor = "#fff")}
          onMouseOut={(e) =>
            (e.currentTarget.style.backgroundColor = activeTab === "subjects" ? "#fff" : "transparent")
          }
        >
          <FaBook /> Subjects
        </div>
        <div
          style={{
            ...buttonStyle("add"),
            backgroundColor: "transparent",
            color: "#fff",
          }}
          onClick={() => {
            setForm({ name: "" });
            setEditId(null);
            setShowModal(true);
          }}
          onMouseOver={(e) => (e.currentTarget.style.backgroundColor = "#fff")}
          onMouseOut={(e) => (e.currentTarget.style.backgroundColor = "transparent")}
        >
          <FaPlus /> Add Subject
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-grow-1 p-4 bg-light">
        {activeTab === "home" && (
          <div>
            <h2>Welcome to Your Dashboard</h2>
            <p>Manage subjects and view statistics from here.</p>
            <Row className="mt-4">
              <Col md={4} sm={6} xs={12}>
                <Card className="shadow-sm rounded-4 p-3 text-center" style={{ background: "#fff", transition: "0.3s", cursor: "pointer" }}>
                  <h3>Total Subjects</h3>
                  <p style={{ fontSize: "1.5rem", fontWeight: "700" }}>{subjects.length}</p>
                </Card>
              </Col>
              <Col md={4} sm={6} xs={12}>
                <Card className="shadow-sm rounded-4 p-3 text-center" style={{ background: "#fff", transition: "0.3s", cursor: "pointer" }}>
                  <h3>Add New</h3>
                  <Button variant="primary" onClick={() => setShowModal(true)}>Add Subject</Button>
                </Card>
              </Col>
              <Col md={4} sm={6} xs={12}>
                <Card className="shadow-sm rounded-4 p-3 text-center" style={{ background: "#fff", transition: "0.3s", cursor: "pointer" }}>
                  <h3>Quick Action</h3>
                  <p>Manage your subjects easily!</p>
                </Card>
              </Col>
            </Row>
          </div>
        )}

        {activeTab === "subjects" && (
          <div>
            <h2 className="mb-4">Subject Management</h2>
            <Row>
              {subjects.length === 0 ? (
                <p className="text-center">No Subjects Found</p>
              ) : (
                subjects.map((subject) => (
                  <Col md={4} sm={6} xs={12} key={subject.id} className="mb-3">
                    <Card className="shadow-lg rounded-4 border-0" style={{ transition: "transform 0.3s" }}
                      onMouseOver={(e) => (e.currentTarget.style.transform = "scale(1.03)")}
                      onMouseOut={(e) => (e.currentTarget.style.transform = "scale(1)")}
                    >
                      <Card.Body>
                        <Card.Title className="fw-bold">{subject.name}</Card.Title>
                        <div className="d-flex justify-content-end mt-3">
                          <Button
                            variant="warning"
                            size="sm"
                            className="me-2"
                            onClick={() => handleEdit(subject)}
                          >
                            <FaEdit />
                          </Button>
                          <Button
                            variant="danger"
                            size="sm"
                            onClick={() => handleDelete(subject.id)}
                          >
                            <FaTrash />
                          </Button>
                        </div>
                      </Card.Body>
                    </Card>
                  </Col>
                ))
              )}
            </Row>
          </div>
        )}
      </div>

      {/* Modal */}
      <Modal show={showModal} onHide={() => setShowModal(false)} centered>
        <Modal.Header closeButton>
          <Modal.Title>{editId ? "Edit" : "Add"} Subject</Modal.Title>
        </Modal.Header>
        <Form onSubmit={handleSubmit}>
          <Modal.Body>
            <Form.Group className="mb-3">
              <Form.Label>Subject Name</Form.Label>
              <Form.Control
                type="text"
                name="name"
                value={form.name}
                onChange={handleChange}
                required
              />
            </Form.Group>
          </Modal.Body>
          <Modal.Footer>
            <Button variant="secondary" onClick={() => setShowModal(false)}>
              Close
            </Button>
            <Button variant="success" type="submit">
              {editId ? "Update" : "Add"}
            </Button>
          </Modal.Footer>
        </Form>
      </Modal>
    </div>
  );
}

export default SubjectSection;
