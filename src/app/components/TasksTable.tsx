"use client";
import { Table, Button, Popconfirm, Tag, Space, Card, Input, Select, Typography, Tooltip, App, Divider, Alert, Modal, Form, message } from "antd";
import { 
  useGetTasksQuery, 
  useDeleteTaskMutation, 
  useUpdateTaskMutation,
  useAddTaskMutation 
} from "../slice/api";
import { 
  DeleteOutlined, 
  CheckOutlined, 
  CloseOutlined, 
  SearchOutlined, 
  FilterOutlined,
  PlusOutlined,
  ReloadOutlined,
  EditOutlined
} from "@ant-design/icons";
import { useState } from "react";
import { useRouter } from "next/navigation";

const { Title, Text } = Typography;
const { Search } = Input;
const { Option } = Select;


interface Task {
  id: string;
  title: string;
  description: string;
  status: string;
  created_at: string;
  updated_at: string;
  userId: string;
}

export default function TasksTable() {
  const { data: response, isLoading, isError, error, refetch } = useGetTasksQuery();
  const [deleteTask] = useDeleteTaskMutation();
  const [updateTask] = useUpdateTaskMutation();
  const [addTask] = useAddTaskMutation();
  const { message: messageApi } = App.useApp();
  
  const [searchText, setSearchText] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [isAddModalVisible, setIsAddModalVisible] = useState(false);
  const [isEditModalVisible, setIsEditModalVisible] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [form] = Form.useForm();
  const [editForm] = Form.useForm();
  const router = useRouter();
  const tasks = response?.tasks || response || [];
  
  const normalizedTasks = Array.isArray(tasks) ? tasks.map(task => ({
    ...task,
    status: task.status ? task.status.toLowerCase() : 'pending'
  })) : [];

  const handleDelete = async (id: string) => {
    try {
      await deleteTask(id).unwrap();
      messageApi.success("Task deleted successfully");
      refetch();
    } catch (error) {
      messageApi.error("Failed to delete task");
    }
  };


  const showAddModal = () => {
    setIsAddModalVisible(true);
  };

  const showEditModal = (task: any) => {
    setEditingTask(task);
    editForm.setFieldsValue({
      title: task.title,
      description: task.description,
      status: task.status
    });
    setIsEditModalVisible(true);
  };

  const handleCancelAddModal = () => {
    setIsAddModalVisible(false);
    form.resetFields();
  };

  const handleCancelEditModal = () => {
    setIsEditModalVisible(false);
    setEditingTask(null);
    editForm.resetFields();
  };

  const handleAddTask = async (values: any) => {
    try {
      const taskData = {
        ...values,
        status: values.status.toUpperCase()
      };
      await addTask(taskData).unwrap();
      messageApi.success("Task added successfully");
      setIsAddModalVisible(false);
      form.resetFields();
      refetch();
    } catch (error: any) {
      messageApi.error(error.data?.message || "Failed to add task");
    }
  };

  const handleEditTask = async (values: any) => {
    if (!editingTask) return;
    
    try {
      const updateData = {
        title: values.title,
        description: values.description,
        status: values.status.toUpperCase()
      };
      
      await updateTask({ 
        id: editingTask.id, 
        task: updateData 
      }).unwrap();
      
      messageApi.success("Task updated successfully");
      setIsEditModalVisible(false);
      setEditingTask(null);
      editForm.resetFields();
      refetch();
    } catch (error: any) {
      console.error("Update error:", error);
      messageApi.error(error.data?.message || "Failed to update task");
    }
  };

  const filteredTasks = normalizedTasks.filter(task => {
    const matchesSearch = task.title?.toLowerCase().includes(searchText.toLowerCase()) || 
                          task.description?.toLowerCase().includes(searchText.toLowerCase());
    const matchesStatus = statusFilter === "all" || task.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const columns = [
    {
      title: "Title",
      dataIndex: "title",
      key: "title",
      render: (text: string) => <Text strong>{text}</Text>,
      sorter: (a: any, b: any) => a.title.localeCompare(b.title),
    },
    {
      title: "Description",
      dataIndex: "description",
      key: "description",
      ellipsis: true,
      render: (text: string) => text || "—",
    },
    {
      title: "Status",
      dataIndex: "status",
      key: "status",
      render: (status: string) =>
        status === "completed" ? (
          <Tag color="green" icon={<CheckOutlined />}>
            Completed
          </Tag>
        ) : (
          <Tag color="blue" icon={<CloseOutlined />}>
            Pending
          </Tag>
        ),
      filters: [
        { text: "Completed", value: "completed" },
        { text: "Pending", value: "pending" },
      ],
      onFilter: (value: any, record: any) => record.status === value,
    },
    {
      title: "Created",
      dataIndex: "created_at",
      key: "created_at",
      render: (date: string) => date ? new Date(date).toLocaleDateString() : "—",
      sorter: (a: any, b: any) => {
        const dateA = a.created_at ? new Date(a.created_at).getTime() : 0;
        const dateB = b.created_at ? new Date(b.created_at).getTime() : 0;
        return dateA - dateB;
      },
    },
    {
      title: "Actions",
      key: "actions",
      render: (_: any, record: any) => (
        <Space size="middle">
          
          <Tooltip title="Edit task">
            <Button 
              icon={<EditOutlined />} 
              size="small"
              onClick={() => showEditModal(record)}
            >
              Edit
            </Button>
          </Tooltip>
          
          <Popconfirm 
            title="Are you sure to delete this task?" 
            onConfirm={() => handleDelete(record.id)}
            okText="Yes" 
            cancelText="No"
          >
            <Tooltip title="Delete task">
              <Button danger icon={<DeleteOutlined />} size="small" />
            </Tooltip>
          </Popconfirm>
        </Space>
      ),
    },
  ];

  if (isError) {
    router.push('/login');
  
  }

  return (
    <>
      <Card 
        style={{ 
          borderRadius: 8,
          boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
          margin: "24px 0",
        }}
      >
        <div style={{ padding: 24 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
            <Title level={3} style={{ margin: 0 }}>Tasks Management</Title>
            <Button type="primary" icon={<PlusOutlined />} onClick={showAddModal}>
              Add New Task
            </Button>
          </div>
          
          <Text type="secondary">
            {`Manage your ${normalizedTasks.length} tasks efficiently. Mark them as completed, update status, or remove tasks you no longer need.`}
          </Text>
        </div>
        
        <Divider style={{ margin: 0 }} />
        
        <div style={{ padding: "16px 24px", background: "#fafafa" }}>
          <Space size="middle">
            <Search
              placeholder="Search tasks..."
              allowClear
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
              style={{ width: 250 }}
              prefix={<SearchOutlined />}
            />
            
            <Select
              value={statusFilter}
              onChange={setStatusFilter}
              style={{ width: 120 }}
              suffixIcon={<FilterOutlined />}
            >
              <Option value="all">All Status</Option>
              <Option value="pending">Pending</Option>
              <Option value="completed">Completed</Option>
            </Select>
            
            <Button onClick={refetch} loading={isLoading} icon={<ReloadOutlined />}>
              Refresh
            </Button>
          </Space>
        </div>
        
        <Table
          rowKey="id"
          columns={columns}
          dataSource={filteredTasks}
          loading={isLoading}
          pagination={{ 
            pageSize: 8, 
            showSizeChanger: false,
            showTotal: (total, range) => 
              `${range[0]}-${range[1]} of ${total} tasks`,
          }}
          style={{ padding: "0 24px" }}
          locale={{
            emptyText: (
              <div style={{ padding: 40, textAlign: "center" }}>
                <Title level={4} style={{ color: "#bfbfbf" }}>
                  {searchText || statusFilter !== "all" 
                    ? "No matching tasks found" 
                    : "No tasks available"}
                </Title>
                <Text type="secondary">
                  {searchText || statusFilter !== "all" 
                    ? "Try adjusting your search or filter criteria" 
                    : "Get started by creating your first task"}
                </Text>
              </div>
            )
          }}
        />
      </Card>

      {/* Add Task Modal */}
      <Modal
        title="Add New Task"
        open={isAddModalVisible}
        onCancel={handleCancelAddModal}
        footer={null}
      >
        <Form
          form={form}
          layout="vertical"
          onFinish={handleAddTask}
        >
          <Form.Item
            name="title"
            label="Task Title"
            rules={[{ required: true, message: 'Please enter a task title' }]}
          >
            <Input placeholder="Enter task title" />
          </Form.Item>

          <Form.Item
            name="description"
            label="Description"
          >
            <Input.TextArea 
              placeholder="Enter task description (optional)" 
              rows={4}
            />
          </Form.Item>

          <Form.Item
            name="status"
            label="Status"
            initialValue="pending"
          >
            <Select>
              <Option value="pending">Pending</Option>
              <Option value="completed">Completed</Option>
            </Select>
          </Form.Item>

          <Form.Item style={{ marginBottom: 0, textAlign: 'right' }}>
            <Space>
              <Button onClick={handleCancelAddModal}>
                Cancel
              </Button>
              <Button type="primary" htmlType="submit">
                Add Task
              </Button>
            </Space>
          </Form.Item>
        </Form>
      </Modal>

      {/* Edit Task Modal */}
      <Modal
        title="Edit Task"
        open={isEditModalVisible}
        onCancel={handleCancelEditModal}
        footer={null}
      >
        <Form
          form={editForm}
          layout="vertical"
          onFinish={handleEditTask}
        >
          <Form.Item
            name="title"
            label="Task Title"
            rules={[{ required: true, message: 'Please enter a task title' }]}
          >
            <Input placeholder="Enter task title" />
          </Form.Item>

          <Form.Item
            name="description"
            label="Description"
          >
            <Input.TextArea 
              placeholder="Enter task description" 
              rows={4}
            />
          </Form.Item>

          <Form.Item
            name="status"
            label="Status"
          >
            <Select>
              <Option value="pending">Pending</Option>
              <Option value="completed">Completed</Option>
            </Select>
          </Form.Item>

          <Form.Item style={{ marginBottom: 0, textAlign: 'right' }}>
            <Space>
              <Button onClick={handleCancelEditModal}>
                Cancel
              </Button>
              <Button type="primary" htmlType="submit">
                Update Task
              </Button>
            </Space>
          </Form.Item>
        </Form>
      </Modal>
    </>
  );
}