import axios from "axios";
import { SERVICES, ServiceItem } from "../../data/services";

interface ServiceApiItem {
  id: string;
  title: string;
  description: string;
  price: string;
}

interface ServicesResponse {
  data: {
    services: ServiceApiItem[];
  };
}

const SERVICE_ENDPOINT = "https://example.com/api/list-services";
const DEFAULT_IMAGE = SERVICES[0].image;

const mergeServiceImages = (services: ServiceApiItem[]): ServiceItem[] => {
  return services.map((service) => {
    const matched = SERVICES.find((item) => item.id === service.id);
    return {
      id: service.id,
      title: service.title,
      description: service.description,
      price: service.price,
      image: matched?.image ?? DEFAULT_IMAGE,
    };
  });
};

export const fetchServices = async (): Promise<ServiceItem[]> => {
  try {
    const response = await axios.get<ServicesResponse>(SERVICE_ENDPOINT);
    const apiServices = response.data.data.services;
    if (apiServices.length > 0) {
      return mergeServiceImages(apiServices);
    }
  } catch {
    return SERVICES;
  }

  return SERVICES;
};
