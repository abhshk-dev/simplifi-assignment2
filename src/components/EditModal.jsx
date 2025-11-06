import { Modal, Form, Input } from "antd";
import { useEffect } from "react";

const EditModal = ({ visible, user, onCancel, onSave }) => {
  const [form] = Form.useForm();

  useEffect(() => {
    if (user) form.setFieldsValue(user);
  }, [user]);

  const handleOk = () => {
    form.validateFields().then((values) => {
      onSave({ ...user, ...values });
      form.resetFields();
    });
  };

  return (
    <Modal open={visible} title="Edit User" onCancel={onCancel} onOk={handleOk}>
      <Form form={form} layout="vertical">
        <Form.Item name="name" label="Name" rules={[{ required: true }]}>
          <Input />
        </Form.Item>
        <Form.Item name="email" label="Email" rules={[{ required: true }]}>
          <Input />
        </Form.Item>
        <Form.Item name="phone" label="Phone" rules={[{ required: true }]}>
          <Input />
        </Form.Item>
      </Form>
    </Modal>
  );
};

export default EditModal;
