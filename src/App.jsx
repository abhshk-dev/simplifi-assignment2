import React, { useEffect, useState } from "react";
import { Row, Col, message, Spin, Alert } from "antd";
import UserCard from "./components/UserCard";
import EditModal from "./components/EditModal";

const App = () => {
  const [userData, setUserData] = useState([]);
  const [editingUser, setEditingUser] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchData = async () => {
    try {
      setLoading(true);
      const res = await fetch("https://jsonplaceholder.typicode.com/users");
      if (!res.ok) {
        throw new Error(`HTTP error status:${res.status}`);
      }
      const data = await res.json();
      setUserData(data);
      setError(null);
    } catch (error) {
      console.log(`error fetching data`, error);
      setError("Failed to  fetch userData");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleLike = (id) => {
    setUserData((prev) =>
      prev.map((user) =>
        user.id === id ? { ...user, liked: !user.liked } : user
      )
    );
  };

  const handleDelete = (id) => {
    setUserData((prev) => prev.filter((user) => user.id !== id));
    message.success("User deleted successfully!");
  };

  const handleEdit = (user) => {
    setEditingUser(user);
  };

  const handleUpdate = (updatedUser) => {
    setUserData((prev) =>
      prev.map((user) => (user.id === updatedUser.id ? updatedUser : user))
    );
    message.success("User updated!");
    setEditingUser(null);
  };

  return (
    <div style={{ padding: 24 }}>
      <Row gutter={[24, 24]}>
        {loading ? (
          <Spin size="loading" tip="loading ..." />
        ) : error ? (
          <Alert message={error} type="error" showIcon />
        ) : (
          userData.map((user) => (
            <Col xs={24} sm={12} md={8} lg={6} key={user.id}>
              <UserCard
                user={user}
                onLike={handleLike}
                onEdit={handleEdit}
                onDelete={handleDelete}
              />
            </Col>
          ))
        )}
      </Row>

      <EditModal
        visible={!!editingUser}
        user={editingUser}
        onCancel={() => setEditingUser(null)}
        onSave={handleUpdate}
      />
    </div>
  );
};

export default App;
