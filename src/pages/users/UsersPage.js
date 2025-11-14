import React, { useState, useEffect } from 'react';
import { Container, Button, Card } from 'react-bootstrap';
import Layout from '../../components/layout/Layout';
import Loading from '../../components/common/Loading';
import ErrorMessage from '../../components/common/ErrorMessage';
import UserList from '../../components/users/UserList';
import UserFormModal from '../../components/users/UserFormModal';
import userService from '../../services/userService';
import { ROUTES } from '../../utils/constants';
import { FaUserPlus, FaUserShield } from 'react-icons/fa';

const UsersPage = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [editingUser, setEditingUser] = useState(null);

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        setLoading(true);
        const data = await userService.getAllUsers();
        setUsers(data);
      } catch (err) {
        setError('Không thể tải danh sách người dùng. Vui lòng thử lại.');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchUsers();
  }, []);

  const handleUserDeleted = (id) => {
    setUsers(prev => prev.filter(u => u.id !== id));
  };

  const handleUserUpdated = (updatedUser) => {
    setUsers(prev => prev.map(u => u.id === updatedUser.id ? updatedUser : u));
  };

  const handleEditUser = (user) => {
    setEditingUser(user);
    setShowModal(true);
  };

  if (loading) return <Layout><Loading /></Layout>;
  if (error) return <Layout><ErrorMessage message={error} /></Layout>;

  return (
    <Layout>
      <Container className="my-4">
        <Card className="shadow-lg border-0 rounded-4 mb-4">
          <Card.Body className="d-flex flex-wrap justify-content-between align-items-center">
            <div>
              <h3 className="fw-bold text-primary mb-1">👥 Quản lý người dùng</h3>
              <p className="text-muted mb-0">Quản lý danh sách người dùng và admin trong hệ thống.</p>
            </div>
            <div className="d-flex flex-wrap gap-2 mt-3 mt-md-0">
              <Button as="a" href={ROUTES.REGISTER} variant="outline-primary" className="rounded-pill d-flex align-items-center">
                <FaUserPlus className="me-2"/> Thêm User
              </Button>
              <Button as="a" href={ROUTES.REGISTER_ADMIN} variant="outline-danger" className="rounded-pill d-flex align-items-center">
                <FaUserShield className="me-2"/> Thêm Admin
              </Button>
            </div>
          </Card.Body>
        </Card>

        <Card className="shadow-sm border-0 rounded-4">
          <Card.Body>
            <UserList
              users={users}
              onEditUser={handleEditUser}
              onUserDeleted={handleUserDeleted}
            />
          </Card.Body>
        </Card>

        <UserFormModal
          show={showModal}
          handleClose={() => setShowModal(false)}
          user={editingUser}
          onUserUpdated={handleUserUpdated}
        />
      </Container>
    </Layout>
  );
};

export default UsersPage;
