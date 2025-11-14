import React from 'react';
import { Table, Badge, Button } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { toast } from 'react-toastify';
import userService from '../../services/userService';

const UserList = ({ users, onUserDeleted, onEditUser }) => {
  const handleDelete = async (id) => {
    if (window.confirm('Bạn có chắc chắn muốn xóa user này?')) {
      try {
        await userService.deleteUser(id);
        toast.success('Xóa người dùng thành công!');
        if (onUserDeleted) onUserDeleted(id);
      } catch (error) {
        toast.error(error.message || 'Không thể xóa người dùng');
        console.error(error);
      }
    }
  };

  return (
    <div className="table-responsive">
      <Table striped bordered hover>
        <thead>
          <tr>
            <th>ID</th><th>Username</th><th>Email</th><th>Role</th><th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {users.map(user => (
            <tr key={user.id}>
              <td>{user.id}</td>
              <td>{user.username}</td>
              <td>{user.email}</td>
              <td>
                <Badge bg={user.role === 'ROLE_ADMIN' ? 'danger' : 'primary'}>
                  {user.role === 'ROLE_ADMIN' ? 'Admin' : 'User'}
                </Badge>
              </td>
              <td>
                <Button as={Link} to={`/users/${user.id}`} size="sm" variant="info" className="me-2">Chi tiết</Button>
                <Button size="sm" variant="warning" className="me-2" onClick={() => onEditUser(user)}>Sửa</Button>
                <Button size="sm" variant="danger" onClick={() => handleDelete(user.id)}>Xóa</Button>
              </td>
            </tr>
          ))}
        </tbody>
      </Table>
    </div>
  );
};

export default UserList;
