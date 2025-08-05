import api from "./api";

const modelService = {
  // Train a new model
  trainModel: async (params) => {
    const response = await api.post("/model/train", params);
    return response.data;
  },

  // Make prediction using a trained model
  makePrediction: async (params) => {
    const response = await api.post("/model/predict", params);
    return response.data;
  },

  // Get all available models
  getModels: async () => {
    const response = await api.get("/model/models");
    return response.data;
  },
};

export default modelService;
