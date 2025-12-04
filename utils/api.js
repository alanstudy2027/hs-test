import axios from 'axios';

const API_URL = 'http://localhost:8000';

export const processImages = async (files) => {
  const formData = new FormData();
  for (let i = 0; i < files.length; i++) {
    formData.append('files', files[i]);
  }
  const response = await axios.post(`${API_URL}/process/`, formData, {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
  });
  return response.data;
};

export const getObjects = async () => {
  const response = await axios.get(`${API_URL}/feedback/objects`);
  return response.data;
};

export const submitFeedback = async (imageId, username, detectedObjects, undetectedObjects) => {
  const response = await axios.post(`${API_URL}/feedback/`, {
    image_id: imageId,
    username: username,
    detected_objects: detectedObjects,
    undetected_objects: undetectedObjects,
  });
  return response.data;
};

export const exportData = async () => {
  const response = await axios.get(`${API_URL}/export/`, {
    responseType: 'blob',
  });
  return response.data;
};

export const getImageUrl = (path) => {
    // path is like "static/processed/processed_image.jpg"
    // we need to make it absolute url
    return `${API_URL}/${path}`;
}

export const getAdminData = async (params) => {
  const response = await axios.get(`${API_URL}/admin/data`, { params });
  return response.data;
};