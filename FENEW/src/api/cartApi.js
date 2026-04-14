import axiosInstance from './axiosInstance';

export const getCart = async () => {
  const response = await axiosInstance.get('/cart');
  return response.data;
};

export const addToCart = async (payload) => {
  const response = await axiosInstance.post('/cart/add', payload);
  return response.data;
};

export const removeFromCart = async (productId) => {
  const response = await axiosInstance.delete('/cart/remove', { data: { productId } });
  return response.data;
};
