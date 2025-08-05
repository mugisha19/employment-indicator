import api from "./api";

const dataService = {
  // Upload and process a dataset
  uploadDataset: async (file) => {
    const formData = new FormData();
    formData.append("file", file);

    const response = await api.post("/data/upload", formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });
    return response.data;
  },

  // Get all available datasets
  getDatasets: async () => {
    const response = await api.get("/data/datasets");
    return response.data;
  },

  // Get detailed information about a specific dataset
  getDatasetInfo: async (filename) => {
    const response = await api.get(`/data/dataset/${filename}`);
    return response.data;
  },
};

export default dataService;
