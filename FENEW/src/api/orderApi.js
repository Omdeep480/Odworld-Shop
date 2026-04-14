import axiosInstance from './axiosInstance';

export const createOrder = async (payload) => {
  const response = await axiosInstance.post('/orders', payload);
  return response.data;
};

export const getOrdersByUser = async (userId) => {
  const response = await axiosInstance.get(`/orders/user/${userId}`);
  return response.data;
};

export const getAllOrders = async () => {
  const response = await axiosInstance.get('/orders');
  return response.data;
};
