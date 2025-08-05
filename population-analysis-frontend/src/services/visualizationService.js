import api from "./api";

const visualizationService = {
  // Generate visualizations for a dataset
  generateVisualizations: async (params) => {
    const response = await api.post("/visualization/generate", params);
    return response.data;
  },

  // Upload Power BI file
  uploadPowerBI: async (file) => {
    const formData = new FormData();
    formData.append("file", file);

    const response = await api.post("/visualization/upload-powerbi", formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });
    return response.data;
  },

  // Download a visualization or Power BI file
  getDownloadUrl: (filename) => {
    return `${api.defaults.baseURL}/visualization/download/${filename}`;
  },
};

export default visualizationService;
