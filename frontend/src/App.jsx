import { useDispatch } from "react-redux";
import { router } from "./routes/AppRoutes";
import { RouterProvider } from "react-router";
import { useGetUserProfileQuery } from "./features/auth/authApi";
import { useEffect } from "react";
import { setUser } from "./features/auth/authSlice";

function App() {
  const dispatch = useDispatch();
  const { data } = useGetUserProfileQuery();

  useEffect(() => {
    if (data) {
      dispatch(setUser(data));
    }
  }, [data, dispatch]);

  return <RouterProvider router={router} />;
}

export default App;
