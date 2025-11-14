import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Card, Badge, Button, Image } from 'react-bootstrap';
import Layout from '../../components/layout/Layout';
import Loading from '../../components/common/Loading';
import ErrorMessage from '../../components/common/ErrorMessage';
import userService from '../../services/userService';
import { ROUTES } from '../../utils/constants';
import { User, Mail, Shield } from 'lucide-react';

const UserDetailPage = () => {
  const { id } = useParams();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const data = await userService.getUserById(id);
        setUser(data);
      } catch (err) {
        setError('Không thể tải thông tin người dùng.');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchUser();
  }, [id]);

  if (loading) return <Layout><Loading /></Layout>;
  if (error) return <Layout><ErrorMessage message={error} /></Layout>;
  if (!user) return <Layout><ErrorMessage message="Không tìm thấy người dùng." /></Layout>;

  return (
    <Layout>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h4 className="fw-bold mb-0 text-primary">👤 Chi tiết người dùng</h4>
        <Button as={Link} to={ROUTES.USERS} variant="outline-primary" size="sm">
          ← Quay lại danh sách
        </Button>
      </div>

      <Card className="border-0 shadow-sm rounded-4 overflow-hidden">
        <div className="bg-gradient p-4 text-white d-flex align-items-center" 
             style={{ background: 'linear-gradient(90deg, #007bff, #6610f2)' }}>
          <Image
            src={user.avatar || "https://ui-avatars.com/api/?name=" + user.username}
            roundedCircle
            width={80}
            height={80}
            className="me-3 border border-light shadow-sm"
          />
          <div>
            <h5 className="mb-1">{user.username}</h5>
            <Badge bg={user.role === 'ROLE_ADMIN' ? 'danger' : 'info'}>
              {user.role === 'ROLE_ADMIN' ? 'Admin' : 'User'}
            </Badge>
          </div>
        </div>

        <Card.Body className="p-4">
          <div className="d-flex flex-column gap-3">
            <div className="d-flex align-items-center">
              <User size={18} className="text-secondary me-2" />
              <strong>ID:</strong>&nbsp;{user.id}
            </div>
            <div className="d-flex align-items-center">
              <Mail size={18} className="text-secondary me-2" />
              <strong>Email:</strong>&nbsp;{user.email}
            </div>
            <div className="d-flex align-items-center">
              <Shield size={18} className="text-secondary me-2" />
              <strong>Vai trò:</strong>&nbsp;
              <span className={user.role === 'ROLE_ADMIN' ? 'text-danger fw-semibold' : 'text-primary fw-semibold'}>
                {user.role === 'ROLE_ADMIN' ? 'Quản trị viên' : 'Người dùng'}
              </span>
            </div>
          </div>

          <div className="mt-4 text-end">
            <Button variant="primary" size="sm" className="me-2">
              Chỉnh sửa
            </Button>
            <Button variant="outline-danger" size="sm">
              Xóa người dùng
            </Button>
          </div>
        </Card.Body>
      </Card>
    </Layout>
  );
};

export default UserDetailPage;
