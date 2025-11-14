import React, { useEffect, useState } from 'react';
import { Button, Table, Modal, Form } from 'react-bootstrap';
import userService from '../../services/userService';
import { toast } from 'react-toastify';

const AdminUsersPage = () => {
  const [users, setUsers] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [newUser, setNewUser] = useState({ username: '', email: '', password: '', role: 'ROLE_USER' });

  // Lấy danh sách user
  const fetchUsers = async () => {
    try {
      const data = await userService.getAllUsers();
      setUsers(data);
    } catch {
      toast.error('Không thể tải danh sách người dùng');
    }
  };

  useEffect(() => { fetchUsers(); }, []);

  // Xem chi tiết user
  const handleView = async (id) => {
    try {
      const user = await userService.getUserById(id);
      toast.info(`Tên: ${user.username} | Email: ${user.email} | Quyền: ${user.role}`);
    } catch {
      toast.error('Không thể xem chi tiết người dùng');
    }
  };

  // Thêm user
  const handleAddUser = async () => {
    try {
      await userService.createUser(newUser);
      toast.success('Thêm user thành công!');
      setShowModal(false);
      fetchUsers();
    } catch {
      toast.error('Không thể thêm user');
    }
  };

  // Xóa user
  const handleDelete = async (id) => {
    if (window.confirm('Bạn có chắc muốn xóa user này không?')) {
      try {
        await userService.deleteUser(id);
        toast.success('Đã xóa user!');
        fetchUsers();
      } catch {
        toast.error('Không thể xóa user');
      }
    }
  };

  return (
    <div className="p-4">
      <h2>Quản lý người dùng</h2>
      <Button onClick={() => setShowModal(true)}>+ Thêm User</Button>

      <Table striped bordered hover className="mt-3">
        <thead>
          <tr>
            <th>ID</th><th>Tên</th><th>Email</th><th>Quyền</th><th>Hành động</th>
          </tr>
        </thead>
        <tbody>
          {users.map(u => (
            <tr key={u.id}>
              <td>{u.id}</td>
              <td>{u.username}</td>
              <td>{u.email}</td>
              <td>{u.role}</td>
              <td>
                <Button size="sm" variant="info" onClick={() => handleView(u.id)}>Chi tiết</Button>{' '}
                <Button size="sm" variant="danger" onClick={() => handleDelete(u.id)}>Xóa</Button>
              </td>
            </tr>
          ))}
        </tbody>
      </Table>

      {/* Modal thêm user */}
      <Modal show={showModal} onHide={() => setShowModal(false)}>
        <Modal.Header closeButton><Modal.Title>Thêm người dùng mới</Modal.Title></Modal.Header>
        <Modal.Body>
          <Form>
            <Form.Group><Form.Label>Tên đăng nhập</Form.Label>
              <Form.Control value={newUser.username} onChange={e => setNewUser({ ...newUser, username: e.target.value })} />
            </Form.Group>
            <Form.Group><Form.Label>Email</Form.Label>
              <Form.Control value={newUser.email} onChange={e => setNewUser({ ...newUser, email: e.target.value })} />
            </Form.Group>
            <Form.Group><Form.Label>Mật khẩu</Form.Label>
              <Form.Control type="password" value={newUser.password} onChange={e => setNewUser({ ...newUser, password: e.target.value })} />
            </Form.Group>
            <Form.Group><Form.Label>Role</Form.Label>
              <Form.Select value={newUser.role} onChange={e => setNewUser({ ...newUser, role: e.target.value })}>
                <option value="ROLE_USER">User</option>
                <option value="ROLE_ADMIN">Admin</option>
              </Form.Select>
            </Form.Group>
          </Form>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowModal(false)}>Đóng</Button>
          <Button variant="primary" onClick={handleAddUser}>Lưu</Button>
        </Modal.Footer>
      </Modal>
    </div>
  );
};

export default AdminUsersPage;
