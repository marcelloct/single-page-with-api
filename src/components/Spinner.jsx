import { ClipLoader } from "react-spinners";

const override = {
  display: "block",
  margin: "100px auto",
};

const Spinner = () => {
  return <ClipLoader color="#4338ca" cssOverride={override} size={50} />;
};

export default Spinner;
