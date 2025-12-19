// src/screens/Service/validators/serviceValidators.ts

interface InfoType {
    service_type_id?: string;
    serviceName?: string;
    serviceImage?: string;
    marketPrice?: string;
    actualPrice?: string;
    serviceDuration?: string;
    status?: string;
  }
  
  export const validateServiceForm = (info: InfoType) => {
    const errors: Record<string, string> = {};
  
    // category
    if (!info.service_type_id) {
      errors.service_category_id = "Service category is required";
    }
  
    // name
    if (!info.serviceName || info.serviceName.trim() === "") {
      errors.serviceName = "Service name is required";
    }
  
    // image
    if (!info.serviceImage || !(info.serviceImage as any).uri) {
      errors.serviceImage = "Service image is required";
    }
  
    // market price
    if (!info.marketPrice || info.marketPrice.trim() === "") {
      errors.marketPrice = "Market price is required";
    } else if (isNaN(Number(info.marketPrice))) {
      errors.marketPrice = "Market price must be a number";
    }
  
    // actual price
    if (!info.actualPrice || info.actualPrice.trim() === "") {
      errors.actualPrice = "Actual price is required";
    } else if (isNaN(Number(info.actualPrice))) {
      errors.actualPrice = "Actual price must be a number";
    }
  
    // duration
    if (!info.serviceDuration || info.serviceDuration.trim() === "") {
      errors.serviceDuration = "Service duration is required";
    } else if (isNaN(Number(info.serviceDuration))) {
      errors.serviceDuration = "Service duration must be numeric (minutes)";
    }
  
    return errors;
  };
  
  