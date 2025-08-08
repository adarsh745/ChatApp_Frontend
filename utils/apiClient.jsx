const API_BASE_URL = 'http://localhost:5000';

async function apiClient(path, options) {
  const cleanPath = path.replace(/^\/+|\/+$/g, "");
      const url = `${API_BASE_URL}/${cleanPath}`;


  try {
    const response = await fetch(url, options);
            const responseText = await response.text(); 

    let responseData;
    try {
      responseData = responseText ? JSON.parse(responseText) : null;
    } catch (error) {
      console.log("No response data", responseData);
      responseData = responseText;
    }
         if (!response.ok) {
            const error = new Error(response.statusText || 'API request failed');
            (error).response = {
                status: response.status,
                data: responseData
            };
            throw error;
        }

    return responseData;
  } catch (error) {
    console.log(error, "error in the apiclient ", error);
    throw error;
  }
}
export default apiClient;
