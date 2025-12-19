  // const validationErrors = validateServiceForm(formData.info);
  
    // if (Object.keys(validationErrors).length > 0) {
    //   // show first error
    //   const firstErrorKey = Object.keys(validationErrors)[0];
    //   showError(validationErrors[firstErrorKey]);
    //   return;
    // }
    try {
         let formData = new FormData();
          // if (allData.info.serviceImage) {
          //   formData.append('service_image', {
          //     uri: allData.info.serviceImage.uri,
          //     type: allData.info.serviceImage.type,
          //     name: allData.info.serviceImage.fileName || 'serviceImage.jpg',
          //   });
          // }
          formData.append('alldata', allData);
        const response = await post('service/services',formData)
      console.log("✅ Form valid:",response.data);
    } catch (error: any) {
      console.error("❌ Error:", error.response?.data || error.message);
    }
    // try {
    //   const response = await post('service/services',formData)
    //   console.log("✅ Server Response:", response.data);
    // } catch (error: any) {
    //   console.error("❌ Error:", error.response?.data || error.message);
    // }