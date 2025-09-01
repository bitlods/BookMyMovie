export const serverUrlAPI = "http://localhost:8080/api/";
export const serverUrl = "http://localhost:8080/";


export const getErrorMessage = (error) => {

  // eslint-disable-next-line no-unsafe-optional-chaining
  const {status} = error?.response;
  if(status === 401)
  {
    return "Unauthorized";
  }

  return error?.response?.data
    ? error?.response?.data?.message
    : "Something Went Wrong!";
};
