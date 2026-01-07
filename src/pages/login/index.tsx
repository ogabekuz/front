import { useQueryHandler } from "../../hooks/useQuery";
import { useLogin } from "../../hooks/useQuery/useQueryAction";

const Login = () => {
  const { data, isLoading, isError } = useQueryHandler({
    pathname: "login",
    url: "users",
  });
  //   const { mutate, isPending } = useLogin();

  console.log(data);
  return <div>Login</div>;
};

export default Login;
