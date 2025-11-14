import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { useVerifyQuery } from "../Api/autheApi";
import { setLoading, setUser } from "../Store/authSlice";

export default function AppLoader({ children }: { children: React.ReactNode }) {
  const dispatch = useDispatch();
  const { data, isLoading, isError } = useVerifyQuery();

  useEffect(() => {
    dispatch(setLoading());

    if (!isLoading && data) {
      dispatch(setUser(data.data));
    }

    if (!isLoading && isError) {
      dispatch(setUser(undefined));
    }
  }, [isLoading, isError, data, dispatch]);

  if (isLoading) {
    return (
      <div
        style={{
          width: "100vw",
          height: "100vh",
          display: "grid",
          placeItems: "center",
        }}
      >
        Loading…
      </div>
    );
  }

  return <>{children}</>;
}
