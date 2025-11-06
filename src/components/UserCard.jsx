import { Card, Avatar } from "antd";
import {
  HeartOutlined,
  HeartFilled,
  EditOutlined,
  DeleteOutlined,
  MailOutlined,
  PhoneOutlined,
  GlobalOutlined,
} from "@ant-design/icons";

const UserCard = ({ user, onLike, onEdit, onDelete }) => {
  const avatarUrl = `https://api.dicebear.com/8.x/avataaars/svg?seed=${encodeURIComponent(
    user.username
  )}`;

  return (
    <Card
      hoverable
      actions={[
        user.liked ? (
          <HeartFilled
            key="like"
            style={{ color: "red" }}
            onClick={() => onLike(user.id)}
          />
        ) : (
          <HeartOutlined key="like" onClick={() => onLike(user.id)} />
        ),
        <EditOutlined key="edit" onClick={() => onEdit(user)} />,
        <DeleteOutlined key="delete" onClick={() => onDelete(user.id)} />,
      ]}
    >
      <Avatar size={100} src={avatarUrl} style={{ marginBottom: 16 }} />
      <h3>{user.name}</h3>
      <p>
        <MailOutlined /> {user.email}
      </p>
      <p>
        <PhoneOutlined /> {user.phone}
      </p>
      <p>
        <GlobalOutlined /> {user.website}
      </p>
    </Card>
  );
};

export default UserCard;
